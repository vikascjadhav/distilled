import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {catalog, parseDoc} from './catalog.mjs';

const args = process.argv.slice(2);
const baseAt = args.indexOf('--base');
const base = baseAt >= 0 ? args[baseAt + 1] : undefined;
if (!base) throw Error('Usage: npm run stamp -- --base <git-ref>');
const today = new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Kolkata'}).format(new Date());
let changed = 0;
for (const doc of catalog().docs) {
  let previous;
  try {
    previous = execFileSync('git', ['show', `${base}:${doc.path}`], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']});
  } catch {
    continue;
  }
  if (parseDoc(previous, doc.path).revision === doc.revision) continue;
  const current = fs.readFileSync(doc.path, 'utf8');
  const updated = current.replace(/^(updated:\s*)\d{4}-\d{2}-\d{2}$/m, `$1${today}`);
  if (updated !== current) {
    fs.writeFileSync(doc.path, updated);
    changed++;
  }
}
console.log(`Stamped ${changed} changed document${changed === 1 ? '' : 's'} (${today}).`);
