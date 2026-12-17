import docs from '../../generated/manifest.json';
import domains from '../../generated/structure.json';
import topicGraph from '../../generated/graph/topics.json';
export {docs,domains};
export {topicGraph};
export const url=(path='')=>import.meta.env.BASE_URL.replace(/\/$/,'')+'/'+path.replace(/^\//,'');
