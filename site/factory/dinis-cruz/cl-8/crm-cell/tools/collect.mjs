// Fill the repository facts in a cell.json: for each agent, is its key file in its home repository, with which
// fingerprints, and is its area there. Reads only: shallow clones of each home repository's dev branch.
//   node collect.mjs <cell.json> [clones-dir]
// Session facts (state, context, cost) come from get_session and are written into cell.json by the keeper of the
// cell; this script never invents them. Made by cl-8.crm.cell@dinis, 10 Dec 2026, for any cell to reuse.
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';

const file = process.argv[2];
if (!file) { console.error('usage: node collect.mjs <cell.json> [clones-dir]'); process.exit(1); }
const dir = process.argv[3] || mkdtempSync(join(tmpdir(), 'cell-'));
const cell = JSON.parse(readFileSync(file, 'utf8'));
const heads = {};

const clone = (repo) => {
  const to = join(dir, repo.split('/').pop());
  if (!existsSync(to)) execFileSync('git', ['clone', '-q', '--depth', '1', '-b', 'dev', `https://github.com/${repo}`, to], { stdio: 'ignore' });
  heads[repo] ??= execFileSync('git', ['-C', to, 'log', '-1', '--format=%h'], { encoding: 'utf8' }).trim();
  return to;
};

for (const a of cell.agents) {
  let root;
  try { root = clone(a.home.repo); } catch { a.home.area_present = null; a.key.present = null; a.home.note = 'home repository could not be cloned'; continue; }
  const area = join(root, a.home.area);
  a.home.area_present = existsSync(area);
  a.home.area_files = a.home.area_present ? readdirSync(area).filter((f) => !f.startsWith('.')).sort() : [];
  const k = join(root, a.key.file);
  a.key.present = existsSync(k);
  if (a.key.present) {
    try {
      const j = JSON.parse(readFileSync(k, 'utf8'));
      a.key.fingerprint = j.fingerprint ?? null;
      a.key.signing_fingerprint = j.signing_fingerprint ?? null;
      a.key.status = j.status ?? null;
      a.key.session = j.session ?? null;
    } catch { a.key.note = 'key file is not valid JSON'; }
  }
  a.home.read_at = heads[a.home.repo];
}
cell.read.repositories = `dev, shallow clones, ${new Date().toISOString().slice(0, 16)}Z (${Object.entries(heads).map(([r, h]) => `${r.split('/').pop()} ${h}`).join(', ')})`;
writeFileSync(file, JSON.stringify(cell, null, 1) + '\n');
console.log(`collected ${cell.agents.length} agents from ${Object.keys(heads).length} repositories`);
