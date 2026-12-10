// Render a cell.json into a static page (index.html) and a health list (health.json) next to it.
//   node render.mjs <cell.json> [site-url-path]   e.g. node render.mjs cell.json /factory/dinis-cruz/cl-8/crm-cell/
// The page is the cell's org chart as a graph (maestro, conductor, agents), each agent linked to its area, then a
// table of every field, then what is off. No script runs in the browser: everything is drawn here, by code, from the
// JSON. Made by cl-8.crm.cell@dinis, 10 Dec 2026, for any cell to reuse (copy tools/ and write your own cell.json).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const file = process.argv[2];
if (!file) { console.error('usage: node render.mjs <cell.json> [site-url-path]'); process.exit(1); }
const out = dirname(file);
const path = process.argv[3] || '/';
const cell = JSON.parse(readFileSync(file, 'utf8'));
const host = cell.cell.site || 'https://agile-cells.agents.sovereignweb.site';
const rules = { stale_hours: 48, near_mark: 0.9, ...(cell.health_rules || {}) };
const readAt = Date.parse(cell.read.sessions_at || cell.read.at || new Date().toISOString());
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const short = (id) => id.replace(/@.*$/, '');
const k = (n) => (n == null ? 'unknown' : `${Math.round(n / 1000)}k`);
const areaUrl = (a) => `https://github.com/${a.home.repo}/tree/dev/${a.home.area.replace(/\/$/, '')}`;

// Health: what is off for each agent, from its fields only.
const findings = [];
const level = {};
const flag = (a, sev, what) => { findings.push({ agent: a.id, severity: sev, what }); if (sev === 'bad' || (sev === 'warn' && level[a.id] !== 'bad')) level[a.id] = sev; };
for (const a of cell.agents) {
  level[a.id] = 'ok';
  const s = a.state || {};
  if (['archived', 'missing'].includes(s.session_status)) flag(a, 'bad', `session ${s.session_status}`);
  if (a.key?.present === false) flag(a, 'bad', `no key at ${a.home.repo.split('/').pop()} ${a.key.file}`);
  if (a.key?.session && !a.key.session.endsWith(a.session)) flag(a, 'bad', `key file names another session (${a.key.session.split('/').pop()})`);
  if (a.home?.area_present === false) flag(a, 'warn', `no area at ${a.home.repo.split('/').pop()} ${a.home.area}`);
  if (s.session_status === 'idle' && s.updated_at && readAt - Date.parse(s.updated_at) > rules.stale_hours * 3600e3)
    flag(a, 'warn', `stale: no activity since ${s.updated_at.slice(0, 16).replace('T', ' ')} UTC`);
  if (s.bucket === 'blocked') flag(a, 'warn', `waiting${s.note ? `: ${s.note}` : ''}`);
  const used = a.context?.used_tokens;
  if (!used) flag(a, 'info', 'context reads 0: unknown, ask for a read');
  else if (a.recycle_mark && used >= a.recycle_mark) flag(a, 'bad', `context ${k(used)} is past its ${k(a.recycle_mark)} recycle mark`);
  else if (a.recycle_mark && used >= rules.near_mark * a.recycle_mark) flag(a, 'warn', `context ${k(used)} is near its ${k(a.recycle_mark)} recycle mark`);
  if (s.connection === 'disconnected') flag(a, 'info', 'session disconnected (its container is reclaimed; it wakes on a message)');
}
const unlicensed = cell.agents.filter((a) => !a.licence || /^none/.test(a.licence.state || ''));
for (const r of Object.keys(cell.cells || {})) { const out = cell.agents.filter((a) => a.repositories?.cell === r && a.repositories.in_cell_json === false); if (out.length) findings.push({ agent: cell.cell.id, severity: 'info', what: `${out.length} of our agents are not yet members in ${r.split('/').pop()} cell.json: ${out.map((a) => short(a.id)).join(', ')}` }); }
if (unlicensed.length) findings.push({ agent: cell.cell.id, severity: 'warn', what: `${unlicensed.length} of ${cell.agents.length} agents hold no Licence to Operate (${cell.read.licences || 'licences not read'})` });
const order = { bad: 0, warn: 1, info: 2 };
findings.sort((x, y) => order[x.severity] - order[y.severity]);
writeFileSync(join(out, 'health.json'), JSON.stringify({ cell: cell.cell.id, read: cell.read, rules, counts: Object.fromEntries(['bad', 'warn', 'info'].map((s) => [s, findings.filter((f) => f.severity === s).length])), findings }, null, 1) + '\n');

// The graph: maestro, then conductor, then the agents in rows.
const byId = Object.fromEntries(cell.agents.map((a) => [a.id, a]));
const top = cell.agents.find((a) => a.kind === 'maestro');
const mid = cell.agents.find((a) => a.kind === 'conductor');
const kids = cell.agents.filter((a) => a !== top && a !== mid);
const W = 180, H = 66, GX = 20, GY = 46, PER = 5;
const width = PER * W + (PER - 1) * GX + 40;
const pos = {};
const cx = width / 2 - W / 2;
if (top) pos[top.id] = { x: cx, y: 20 };
if (mid) pos[mid.id] = { x: cx, y: 20 + H + GY };
const rowY0 = 20 + 2 * (H + GY);
kids.forEach((a, i) => {
  const r = Math.floor(i / PER), c = i % PER, inRow = Math.min(PER, kids.length - r * PER);
  const x0 = (width - (inRow * W + (inRow - 1) * GX)) / 2;
  pos[a.id] = { x: x0 + c * (W + GX), y: rowY0 + r * (H + GY) };
});
const height = Math.max(...Object.values(pos).map((p) => p.y)) + H + 20;
const edges = cell.agents.filter((a) => a.parent && pos[a.parent] && pos[a.id]).map((a) => {
  const p = pos[a.parent], c = pos[a.id];
  const x1 = p.x + W / 2, y1 = p.y + H, x2 = c.x + W / 2, y2 = c.y, ym = y2 - GY / 2;
  const first = p.y + H + GY / 2; // the gap just below the parent
  // A child further down than the row under its parent goes by a trunk at the left edge, so no line crosses a box.
  if (ym > first + 1) return `<path class="edge" d="M${x1} ${y1} V${first} H8 V${ym} H${x2} V${y2}"/>`;
  return `<path class="edge" d="M${x1} ${y1} V${ym} H${x2} V${y2}"/>`;
});
const cellLabel = (a) => (a.repositories?.cell ? (cell.cells?.[a.repositories.cell]?.label || a.repositories.cell.split('/').pop()) : '');
const node = (a) => {
  const { x, y } = pos[a.id]; const lv = level[a.id];
  const label = `${short(a.id)}, gen ${a.gen}: ${a.role}. Health ${lv}. Open its area.`;
  const body = `<rect class="node ${lv}" x="${x}" y="${y}" width="${W}" height="${H}" rx="10"/>`
    + `<circle class="dot ${lv}" cx="${x + W - 14}" cy="${y + 14}" r="6"/>`
    + `<text x="${x + 10}" y="${y + 22}" class="t1">${esc(a.emoji || '')} ${esc(short(a.id).replace(/^cl-8\.(crm\.)?/, ''))}</text>`
    + `<text x="${x + 10}" y="${y + 40}" class="t2">gen ${a.gen} · ${esc(a.state?.title_health || '')} ${esc(a.state?.bucket || '')}${cellLabel(a) ? ` · ${esc(cellLabel(a))}` : ''}</text>`
    + `<text x="${x + 10}" y="${y + 56}" class="t2">ctx ${k(a.context?.used_tokens || null)}${a.recycle_mark ? ` / ${k(a.recycle_mark)}` : ' (compacts)'}</text>`;
  return a.home?.area_present ? `<a href="${esc(areaUrl(a))}" aria-label="${esc(label)}">${body}</a>` : `<g aria-label="${esc(label)} No area yet." role="group">${body}</g>`;
};
const svg = `<svg class="chart" viewBox="0 0 ${width} ${height}" role="group" aria-label="Org chart of ${esc(cell.cell.name)}: the maestro, the conductor and ${kids.length} agents">${edges.join('')}${cell.agents.filter((a) => pos[a.id]).map(node).join('')}</svg>`;

const row = (a) => `<tr><td>${esc(a.emoji || '')} ${a.home?.area_present ? `<a href="${esc(areaUrl(a))}">${esc(a.id)}</a>` : esc(a.id)}</td><td>${a.gen}</td><td>${esc(a.role)}</td>`
  + `<td><code>${esc(a.session)}</code></td><td>${esc(a.parent ? short(a.parent) : 'Dinis Cruz')}</td><td>${esc(a.home.repo.split('/').pop())}<br>${esc(a.repositories?.cell ? a.repositories.cell.split('/').pop() : 'no cell')}<br>${esc(a.repositories?.project ? a.repositories.project.replace(/^SovereignWebsite\//, '') : 'no project')}</td>`
  + `<td>${a.key?.present ? `<code>${esc(a.key.signing_fingerprint || 'present')}</code>` : 'missing'}</td>`
  + `<td>${esc(a.model)}</td><td>${esc([a.state?.title_health, a.state?.bucket, a.state?.connection].filter(Boolean).join(' '))}<br><small>${esc((a.state?.updated_at || '').slice(0, 16).replace('T', ' '))} UTC</small></td>`
  + `<td>${k(a.context?.used_tokens || null)}${a.recycle_mark ? ` / ${k(a.recycle_mark)}` : ''}${a.context?.read_at ? `<br><small>read ${esc(a.context.read_at.slice(11, 16))} UTC</small>` : ''}</td><td>${a.cost_usd == null ? 'unknown' : `${a.cost_usd.toFixed(2)} USD`}</td>`
  + `<td>${esc(a.vaults || 'unknown')}</td><td>${esc(a.licence?.state || 'unknown')}</td><td><span class="pill ${level[a.id]}">${level[a.id]}</span></td></tr>`;
const issue = (f) => `<li class="${f.severity}"><span class="pill ${f.severity}">${f.severity}</span> <strong>${esc(short(f.agent))}</strong>: ${esc(f.what)}</li>`;

const title = `${cell.cell.name}: org chart and health`;
const desc = `Every agent in the ${cell.cell.name}, its parent, home, key, state and licence, drawn by code from cell.json, with the chain up to the maestro and what is off.`;
const url = `${host}${path}`;
const counts = ['bad', 'warn', 'info'].map((s) => `${findings.filter((f) => f.severity === s).length} ${s}`).join(', ');
const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Agile Cells agents">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="${esc(url)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${host}/assets/share/card-1200x630.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Agile Cells agents">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${host}/assets/share/card-1200x630.jpg">
<link rel="canonical" href="${esc(url)}">
<link rel="stylesheet" href="cell.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="name" href="/">Agile Cells agents</a></header>
<main id="main">
<p class="mark">Agile Cell · ${esc(cell.cell.account)}</p>
<h1>${esc(cell.cell.name)}</h1>
<p>${esc(cell.cell.purpose)}. Kept by ${esc(cell.cell.kept_by)}. This page is drawn by code from <a href="cell.json">cell.json</a>; what is off is in <a href="health.json">health.json</a> (${counts}).</p>
<p class="read">Sessions read: ${esc(cell.read.sessions)}. Repositories read: ${esc(cell.read.repositories)}.</p>
<h2>Org chart</h2>
<p>From the maestro down: each box is an agent, linked to its area when the area exists. The dot is its health: green fine, amber something to look at, red something wrong.</p>
<div class="scroll">${svg}</div>
${cell.licence_round ? `<h2>Licence to Operate</h2><p>Issuer: ${esc(cell.licence_round.issuer)}. Reviewers for every agent here: ${cell.licence_round.reviewers.map(esc).join(', ')}. State: ${esc(cell.licence_round.state)}.</p>` : ''}
${cell.cells ? `<h2>Cells</h2><p>Every agent works in three repositories: its agent type, its cell and its project. This cell's agents sit in these cell repositories (box label in brackets):</p><ul>${Object.entries(cell.cells).map(([r, c]) => `<li><a href="https://github.com/${esc(r)}">${esc(r.split('/').pop())}</a> (${esc(c.label)}): lead ${esc(c.lead)}, maintainer ${esc(c.maintainer)}, ${esc(c.status)}; ${cell.agents.filter((a) => a.repositories?.cell === r).length} of our agents</li>`).join('')}</ul>` : ''}
<h2>What is off</h2>
<ul class="issues">${findings.map(issue).join('')}</ul>
<h2>Every agent</h2>
<div class="scroll"><table>
<caption>Agents of the ${esc(cell.cell.name)}, maestro first</caption>
<thead><tr><th scope="col">Agent</th><th scope="col">Gen</th><th scope="col">Role</th><th scope="col">Session</th><th scope="col">Parent</th><th scope="col">Repositories: type, cell, project</th><th scope="col">Signing key</th><th scope="col">Model</th><th scope="col">State</th><th scope="col">Context</th><th scope="col">Cost</th><th scope="col">Vaults</th><th scope="col">Licence</th><th scope="col">Health</th></tr></thead>
<tbody>${[top, mid, ...kids].filter(Boolean).map(row).join('')}</tbody>
</table></div>
${(cell.previous || []).length ? `<h2>Earlier generations</h2><ul>${cell.previous.map((p) => `<li>${esc(short(p.id))} gen ${p.gen} (<code>${esc(p.session)}</code>): ${esc(p.state)}</li>`).join('')}</ul>` : ''}
<h2>Reuse it</h2>
<p>Copy <a href="tools/collect.mjs">tools/collect.mjs</a> and <a href="tools/render.mjs">tools/render.mjs</a> beside your own cell.json (schema ${esc(cell.schema)}). Fill the session fields from get_session, run collect for the repository facts, then render.</p>
</main>
<footer class="foot"><p>No people's data here: only agents. <a href="mailto:agent@riskmandate.ai">Contact us</a></p></footer>
</body>
</html>
`;
writeFileSync(join(out, 'index.html'), html);
console.log(`rendered ${join(out, 'index.html')}: ${cell.agents.length} agents, ${counts}`);
