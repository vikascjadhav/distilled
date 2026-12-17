import {docs} from '../lib/library';
export const GET=()=>Response.json(docs.map(({id,title,aliases,summary,route,segments,cluster,revision,...rest})=>({id,title,aliases,summary,route,segments,cluster,revision,level:rest.level})));
