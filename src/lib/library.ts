import docs from '../../generated/manifest.json';
import domains from '../../generated/structure.json';
export {docs,domains};
export const url=(path='')=>import.meta.env.BASE_URL.replace(/\/$/,'')+'/'+path.replace(/^\//,'');
