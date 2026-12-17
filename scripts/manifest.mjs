import fs from 'node:fs';
import {forceSimulation,forceLink,forceManyBody,forceCollide} from 'd3-force';
import {catalog,validate} from './catalog.mjs';
const {docs,domains}=catalog();
validate({docs,domains});
fs.mkdirSync('generated/graph',{recursive:true});
function save(name,value){fs.writeFileSync('generated/'+name+'.json',JSON.stringify(value,null,2)+'\n')}
save('manifest',docs);
save('search-lookup',docs.map(({id,title,summary,aliases,cluster,segments,level,route})=>({id,title,summary,aliases,cluster,segments,level,route})));
save('stats',{documents:docs.length,concepts:docs.filter(d=>d.type==='concept').length});
save('structure',domains.map(c=>({...c,count:docs.filter(d=>d.cluster===c.id).length,segments:(c.segments??[]).map(s=>({...s,count:docs.filter(d=>d.segments.includes(c.id+'/'+s.id)).length}))})));
const edges=docs.flatMap(d=>[['prerequisite',d.prerequisites],['link',d.links]].flatMap(([type,ids])=>ids.map(target=>({source:d.id,target,type}))));
// Topic links are editorial declarations in the synthesis, so broad terms never become accidental edges.
const topics=[
 {id:'design',label:'Requirements and design',concepts:['openspec','formal-verification','tla-plus']},
 {id:'testing',label:'Implementation testing',concepts:['invariant-testing','property-based-testing','fuzz-testing','mutation-testing']},
 {id:'assurance',label:'Independent assurance',concepts:['verifiers','independent-holdout-testing','agent-evaluation']},
 {id:'release',label:'Production verification',concepts:['canary-verification']}
].map(topic=>({...topic,concepts:topic.concepts.filter(id=>docs.some(d=>d.id===id))}));
const topicEdges=[['design','testing','specification guides test design'],['testing','assurance','independent checks challenge implementation tests'],['assurance','release','release evidence informs rollout']].map(([source,target,label])=>({source,target,label}));
save('graph/topics',{nodes:topics,edges:topicEdges});
for(const d of docs){
 const hops=new Map([[d.id,0]]);
 for(const hop of [1,2]){
  const frontier=new Set([...hops].filter(([,h])=>h===hop-1).map(([id])=>id));
  for(const edge of edges.filter(e=>frontier.has(e.source)||frontier.has(e.target)).sort((a,b)=>b.type.localeCompare(a.type)||a.target.localeCompare(b.target))){
   for(const id of [edge.source,edge.target]) if(!hops.has(id)&&hops.size<(hop===1?26:41)) hops.set(id,hop);
  }
 }
 const nodes=[...hops].map(([id,hop])=>({id,hop,...(hop===0?{fx:0,fy:0}:{})}));
 const links=edges.filter(e=>hops.has(e.source)&&hops.has(e.target)).map(e=>({...e}));
 forceSimulation(nodes).force('link',forceLink(links).id(n=>n.id).distance(80)).force('charge',forceManyBody().strength(-160)).force('collision',forceCollide(20)).stop().tick(120);
 save('graph/'+d.id,{nodes:nodes.map(({id,hop,x,y})=>({id,hop,x:Math.round(x),y:Math.round(y)})),edges:links.map(({source,target,type})=>({source:source.id,target:target.id,type}))});
}
console.log('Generated '+docs.length+' documents and graphs.');
