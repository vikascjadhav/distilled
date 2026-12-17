import fs from 'node:fs';
import path from 'node:path';

const [kind, id] = process.argv.slice(2);
if (kind !== 'concept' || !id || !/^([a-z0-9]+-)*[a-z0-9]+$/.test(id) || id.length > 64) {
  throw Error('Usage: npm run new -- concept <id>');
}
const file = path.join('knowledge', 'ai-assisted-development', `${id}.md`);
if (fs.existsSync(file)) throw Error(`Already exists: ${file}`);
const today = new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Kolkata'}).format(new Date());
const content = fs.readFileSync('templates/concept.md', 'utf8')
  .replace('id: example', `id: ${id}`)
  .replace('title: Example', `title: ${id.split('-').map(word => word[0].toUpperCase() + word.slice(1)).join(' ')}`)
  .replace('summary: Replace this summary.', 'summary: Draft concept; replace with a concise summary.')
  .replace(/^created:.*$/m, `created: ${today}`)
  .replace(/^updated:.*$/m, `updated: ${today}`);
fs.writeFileSync(file, content, {flag: 'wx'});
console.log(`Created ${file}`);
