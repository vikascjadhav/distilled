import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { parse } from 'yaml';
export const roots = {knowledge:'concept', syntheses:'synthesis', 'learning-paths':'learning-path'};
export const routes = {concept:'concepts', synthesis:'syntheses', 'learning-path':'paths'};
export function parseDoc(text,file) {
  const match = text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').match(/^---\n([\s\S]*?)\n---(?:\n|$)([\s\S]*)$/);
  if (!match) throw Error(file+' missing front matter');
  const d=parse(match[1]), body=match[2].trimEnd().replace(/[ \t]+$/gm,'').replace(/\n{3,}/g,'\n\n');
  const prose=body.replace(/^\s*(```|~~~).*?^\s*\1\s*$/gms,'').replace(/`[^`\n]*`/g,'');
  const links=[...new Set([...prose.matchAll(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)].map(m=>m[1]))];
  const section=prose.split(/^## Path\s*$/m)[1]?.split(/^#{1,2} /m)[0]??'';
  const steps=[...section.matchAll(/^\s*\d+\.\s+\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/gm)].map(m=>m[1]);
  const {title,summary,aliases=[],prerequisites=[],segments=[],evidence='established'}=d;
  const {example}=d;
  const revision=createHash('sha256').update(JSON.stringify({title,summary,example,aliases:[...aliases].sort(),prerequisites:[...prerequisites].sort(),evidence,body})).digest('hex').slice(0,12);
  const [root,cluster]=file.split('/'), type=roots[root];
  return {...d,type,path:file,route:routes[type]+'/'+d.id+'/',cluster:root==='knowledge'?cluster:null,aliases,prerequisites,segments,evidence,revision,links,steps,backlinks:[]};
}
export function catalog() {
  const docs=[],domains=[];
  for(const root of Object.keys(roots)) {
    if(!fs.existsSync(root)) continue;
    for(const name of fs.readdirSync(root,{recursive:true}).sort()){
      const file=path.join(root,name).replaceAll('\\','/');
      if(file.endsWith('.md')) docs.push(parseDoc(fs.readFileSync(file,'utf8'),file));
      if(root==='knowledge' && fs.statSync(file).isDirectory() && !name.includes(path.sep)){
        domains.push({...parse(fs.readFileSync(file+'/_domain.yaml','utf8')),id:name});
      }
    }
  }
  for(const d of docs) d.backlinks=docs.filter(other=>other.links.includes(d.id)).map(other=>other.id);
  return {docs,domains};
}
export function validate({docs,domains}){
  const ids=new Map(), segments=new Map();
  for(const c of domains) for(const s of c.segments??[]) segments.set(c.id+'/'+s.id,s.follows??[]);
  for(const d of docs){
    if(ids.has(d.id)||!/^([a-z0-9]+-)*[a-z0-9]+$/.test(d.id)||d.id.length>64) throw Error('Duplicate or invalid ID '+d.id);
    ids.set(d.id,d);
    if(!d.title?.trim()||!d.summary?.trim()||d.summary.trim().split(/\s+/).length>30||!['draft','needs-review','verified'].includes(d.status)) throw Error('Invalid metadata '+d.path);
    for(const key of ['created','updated',...(d.last_verified?['last_verified']:[])]) if(!/^\d{4}-\d\d-\d\d$/.test(d[key])||new Date(d[key]).toISOString().slice(0,10)!==d[key]) throw Error('Invalid date '+d.id);
    for(const ref of d.references??[]) if(!ref.title||!['https:','http:'].includes(new URL(ref.url).protocol)) throw Error('Invalid reference '+d.id);
    if(d.status==='verified'&&(!d.last_verified||!d.references?.some(r=>['docs','paper','engineering'].includes(r.type)))) throw Error('Missing verification evidence '+d.id);
    if(d.segments.some(s=>!segments.has(s))||(d.cluster&&d.segments.length&&!d.segments[0].startsWith(d.cluster+'/'))) throw Error('Invalid segment '+d.id);
  }
  function visit(graph){
    const done=new Set(),active=new Set();
    function walk(id){if(active.has(id)) throw Error('Cycle at '+id); if(done.has(id)) return; if(!graph.has(id)) throw Error('Unknown ID '+id); active.add(id); graph.get(id).forEach(walk);active.delete(id);done.add(id)}
    for(const id of graph.keys()) walk(id);
  }
  visit(segments); visit(new Map(docs.map(d=>[d.id,d.prerequisites])));
  for(const d of docs){
    for(const id of d.links) if(!ids.has(id)) throw Error('Unknown link '+id+' in '+d.id);
    d.steps.forEach((id,i)=>{for(const p of ids.get(id).prerequisites) if(d.steps.indexOf(p)>=i) throw Error('Path order '+d.id)});
  }
}
