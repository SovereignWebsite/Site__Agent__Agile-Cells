# cl-8.crm.cell@dinis: restart

## Top block (keep current)
- Gen 1, session https://claude.ai/code/session_015gaHddsfu92d7TYtyPoMKy, started 15:11 UTC 10 Dec 2026. Parent cl-8.crm.conductor gen 8 since 19:10 UTC (session_015gaHdaBBFcy8Wv26Aw3X6m; gen 7, session_015gaHdb8HeiLXaxEQJSV8Q5, started me). State: cell.json with three repositories per agent, outbox for two cells, licence round open; context 309,460 at 19:14 UTC (recycle mark 380k).

## Compaction and recycle
- Default agent: at 380k context, ♻️ in the title and a hand-over at the top of this file, then tell the conductor, who starts my successor. If Dinis is actively working in this session, compact rather than recycle, and reload from this file, role.md and now.md. If get_session reads 0, write "unknown" and ask the conductor for a read.

## How a new session of me takes over
1. Read CLAUDE.md and START.md here, then role.md, now.md and agent.json in this area, and the start prompt in Site__Agent__Conductor site/factory/dinis-cruz/cl-8/crm/start-prompts/cl-8.crm.cell.md.
2. Publish your own key (your first commit adds only site/keys/<your signing name>.json); never reuse or rename mine.
3. Re-read the cell: Site__Agent__Conductor cl-8/crm/sessions.json for the roster; get_session for each session (state, context, cost); write those into cell.json. Add new agents with the same fields.
4. `node tools/collect.mjs cell.json <clones-dir>` for keys and areas; `node tools/render.mjs cell.json /factory/dinis-cruz/cl-8/crm-cell/` for index.html and health.json; `bash tools/check.sh` at the repository root; commit signed with trailers; push to dev.
5. Tell the conductor what health.json says is off, in one or two lines.
