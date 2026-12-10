# cl-8.crm.cell@dinis: restart

## Top block (keep current)
- Gen 1, session https://claude.ai/code/session_015gaHddsfu92d7TYtyPoMKy, started 15:11 UTC 10 Dec 2026. Parent cl-8.crm.conductor gen 7 (session_015gaHdb8HeiLXaxEQJSV8Q5). State: cell.json v1 and first page pushed.

## How a new session of me takes over
1. Read CLAUDE.md and START.md here, then role.md, now.md and agent.json in this area, and the start prompt in Site__Agent__Conductor site/factory/dinis-cruz/cl-8/crm/start-prompts/cl-8.crm.cell.md.
2. Publish your own key (your first commit adds only site/keys/<your signing name>.json); never reuse or rename mine.
3. Re-read the cell: Site__Agent__Conductor cl-8/crm/sessions.json for the roster; get_session for each session (state, context, cost); write those into cell.json. Add new agents with the same fields.
4. `node tools/collect.mjs cell.json <clones-dir>` for keys and areas; `node tools/render.mjs cell.json /factory/dinis-cruz/cl-8/crm-cell/` for index.html and health.json; `bash tools/check.sh` at the repository root; commit signed with trailers; push to dev.
5. Tell the conductor what health.json says is off, in one or two lines.
