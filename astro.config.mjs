import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';
import {catalog} from './scripts/catalog.mjs';
const base=(process.env.DISTILLED_BASE||'/').replace(/\/$/,'');
function wikilinks(){
 const docs=new Map(catalog().docs.map(d=>[d.id,d]));
 return tree=>{
  function visit(node){
   if(!node.children||node.type==='link') return;
   node.children=node.children.flatMap(child=>{
    if(child.type!=='text'){visit(child);return [child]}
    const parts=[], text=child.value;
    let start=0;
    for(const m of text.matchAll(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g)){
     const doc=docs.get(m[1]);if(!doc) continue;
     parts.push({type:'text',value:text.slice(start,m.index)},{type:'link',url:base+'/'+doc.route,children:[{type:'text',value:m[2]||doc.title}]});start=m.index+m[0].length;
    }
    return [...parts,{type:'text',value:text.slice(start)}];
   })
  }visit(tree)
 }
}
export default defineConfig({base:base||'/',vite:{plugins:[tailwind()]},markdown:{remarkPlugins:[wikilinks]}});
