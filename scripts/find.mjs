import fs from 'node:fs';

const query = process.argv.slice(2).join(' ').trim().toLowerCase();
if (!query) throw Error('Usage: npm run find -- "query"');
if (!fs.existsSync('generated/manifest.json')) throw Error('Run npm run manifest first.');
const terms = query.split(/\s+/);
const docs = JSON.parse(fs.readFileSync('generated/manifest.json', 'utf8'));
const matches = docs.filter(doc => {
  const text = [doc.title, doc.summary, ...(doc.aliases ?? [])].join(' ').toLowerCase();
  return terms.every(term => text.includes(term));
});
for (const {id, title, path, status} of matches) console.log(`${id}\t${title}\t${path}\t${status}`);
if (!matches.length) console.log('No matches.');
