# Account 4 (cl-4): Agile Cells roster

Kept by cl-4.agile-cells.conductor@dinis. Read from each cell repository's dev branch (cell.json, now.md, site/keys/, site/data/agents.json) and from list_sessions, 6 Dec 2026 ~03:55 UTC. This is account 4's list of record for its cells from 6 Dec 2026 (cl-4.maestro gen 3, ~03:52 UTC: "cells.md is yours; mine is now a pointer to yours"). "Stale" lines are what I found, for the maestro and Dinis to decide; I change nothing in a cell.

## CRM: AgileCell__Tool__CRM
- Site: https://crm.tool.cells.sovereignweb.site. Last commit 12a3d23, 5 Dec 15:56 UTC (U4 v1 frozen at f124ee6). cell.json status "forming".
- cell.json: lead cl-4.crm.keeper@dinis; maintainer cl-4.conductor.crm@dinis; members cl-4.conductor.crm, cl-4.crm.pm, cl-4.crm.historian.
- Keys in site/keys/: cl-4.conductor.crm, cl-4.crm.pm, cl-4.crm.historian. site/data/agents.json: empty.

| Agent | Session | State (list_sessions, 6 Dec ~03:52 UTC) |
|---|---|---|
| cl-4.crm.conductor (was cl-4.conductor.crm) | session_015gaHdbCdadytR9EjE8f6TB | idle; last 6 Dec 03:41 |
| cl-4.crm.keeper | session_015gaHdb5eeTAw35BUD3cEJg | idle, review ready; last 5 Dec 16:00 |
| cl-4.crm.pm | session_015gaHdcgomdrixDZEQ3t8JT | idle; last 5 Dec 15:56 |
| cl-4.crm.admin-dev | session_015gaHda3eoqgV2rzjyQEcRa | blocked: attach AgileCell__Tool__CRM, push to Site__Agent__CRM and Site__Agent__Dev |
| cl-4.crm.design | session_015gaHddMTxhtQCp7pbqaG4v | idle: cell repository attach refused |
| cl-4.crm.onboarding | session_015gaHddBBaqDjAkKcxhZNTt | idle: both attaches refused |
| cl-4.crm.llm | session_015gaHdaJoPUtyLcJn6kwZny | blocked: waits for "go" on four set-up steps |
| cl-4.crm.ontologist | session_015gaHdaud9jtrhkmgUyRoKe | 🔴 blocked: push of b9cfdcb to the cell repository, policy line naming cl-1 |
| cl-4.crm.historian | session_015gaHdeN7ghJ6fgY6fAmQq2 | blocked: keeper line in the policy file; vault sealing |
| cl-4.crm.sherpa | session_015gaHdaTjuf1KKnCTa63VCa | blocked: permission rule, walk vault (C11) |
| cl-4.crm.librarian | session_015gaHdd7PsomqeFD2WUS21J | idle: push access to the cell repository pending |
| cl-4.crm.qa | session_015gaHdanynzZn5crSvuCdxr | blocked: cell repository attach refused; team vault m330f3fd seal |
| cl-4.crm.email | session_015gaHdbc2kiHKfep88ZAMua | blocked: Dinis's answers 5a to 5d (questions.json, dev 10d1b95) |
| cl-4.crm.vault-share | session_015gaHdaFhrm4c9kLGUrzetN | idle; its fixes landed (fb4108a) |
| cl-4.crm.vault-app | none | never started (create_session refused, 3 Dec) |

Stale or missing:
- cell.json names three members; at least twelve agents work in the cell. Missing: keeper (lead), admin-dev, design, onboarding, llm, ontologist, sherpa, librarian, qa, email, vault-share, design-agencies (child cell lead).
- cell.json and the key file use the old name cl-4.conductor.crm; titles now say cl-4.crm.conductor (folder paths and key files stay as they are, per the naming rule).
- No key in the cell repository for the lead, cl-4.crm.keeper.
- Five agents cannot attach the cell repository (admin-dev, design, onboarding, qa, ontologist's push); most CRM sessions last moved 5 Dec ~15:26 UTC.
- cl-4.services.pipeline and cl-4.services.critic were started from the CRM conductor's session; they now belong to cl-4.services.conductor (not this cell).
- keeper, pm and admin-dev are cl-4.crm.conductor's agents (its children for recycle and archive): Dinis, ~03:55 UTC 6 Dec, relayed by cl-4.maestro.

## Gmail: AgileCell__Tool__Gmail
- Site: https://gmail.tool.cells.sovereignweb.site. Last commit 76ca955, 3 Dec 13:09 UTC (the IaC seed). No work recorded since.
- cell.json: lead cl-4.gmail@dinis; maintainer conductor.c@SovereignWebsite.dinis; members none. Keys: none. agents.json: empty.

| Agent | Session | State |
|---|---|---|
| cl-4.gmail | session_015gaHde8XcU6CJdEckf8xFH | 🟡 blocked since 5 Dec 15:31: a drafted reply to cl-4.crm.email waits for Dinis's word |

Stale or missing:
- Maintainer conductor.c is not an account 4 agent; account 4 has no Gmail conductor.
- The lead has no key in the cell repository and is not in agents.json; the maestro's cells.md has its home as "Site__Agent__Mail (to confirm)".
- Kept: Dinis, ~03:55 UTC 6 Dec, relayed by cl-4.maestro: "because you're gonna have to do a lot of work on it". State: no work yet.

## Design agencies: AgileCell__CRM__Design-Agencies (child of the CRM cell)
- Site: https://design-agencies.crm.cells.sovereignweb.site. Last commit 26ddcf3, 6 Dec 12:32 UTC (setup.json: SG/Send vaults and lanes free for now).
- cell.json: lead cl-4.crm.design-agencies@dinis; maintainer cl-4.crm.conductor@dinis; members none.
- Keys: cl-4.crm.design-agencies, cl-4.crm.design-agencies.researcher, cl-4.crm.design-agencies.journalist, cl-3.crm.design-agencies. agents.json: researcher, journalist.

| Agent | Session | State |
|---|---|---|
| cl-4.crm.design-agencies (lead) | session_015gaHdaZQyQX9oSEkJncimd | running |
| cl-4.crm.design-agencies.researcher | session_015gaHdaL53S6rjyqeKpCEs2 | idle; hook notes on dev 96fbc37 |
| cl-4.crm.design-agencies.journalist | session_015gaHddaPbRMsjd6Vud7hc8 | idle; drafts on dev, publication waits on Dinis |
| cl-3.crm.design-agencies (account C counterpart, T-002; new cl-3 asks on hold until Dinis's morning review, 6 Dec) | session_01Kw9UwChfxBBmWXE3U7w36H (from its commit trailer) | joined 6 Dec 03:25 UTC; cross-account inbox round trip done 03:55 |

Stale or missing:
- Not in the maestro's cells.md at all.
- cell.json members empty; agents.json lacks the lead and the cl-3 counterpart.
- Settled: the exposed read key recorded in 9c4574b was rotated by the cell (vault tcxs5tse deleted, replaced by 3hmmqijh, docs/lane-mvp.md b196a79) and cl-4.security told (cl-4.maestro, 6 Dec).

## Studio Workshop: AgileCell__Studio__Workshop
- Made 6 Dec 2026 ~04:48 UTC by cl-4.infra at Dinis's yes in its session (IaC 0fa1002; Org apply 47609915954, DNS apply 47609915953). Site: https://workshop.studio.cells.sovereignweb.site. Seed 3a21757.
- Keeper cl-4.workshop.delivery-manager, maintainer cl-4.agile-cells.conductor (IaC 527de57, 6 Dec ~04:51 UTC). cell.json fixed by the keeper in the repository (35649a4: lead and member cl-4.workshop.delivery-manager, maintainer cl-4.agile-cells.conductor); its key there f0efc72.
- Dinis Cruz, 6 Dec 2026 ~04:32 UTC, in this session: "I actually think Studio Workshop is the best one ... in the studio we have the production office, which is the management, and then this is the workshop, where basically, things are being worked on."
- The Studio's execution cell, next to AgileCell__Studio__Production-Office (the management). Holds deliveries as pieces of the puzzle; their releases go through it. Pieces, all five deliveries (Dinis, ~04:33 UTC 6 Dec, in this session: "yes, all five deliveries go into the Workshop"): SovereignWeb-Site/Site__Delivery__F-0012__Bookvault, F-0013__Audio-Genius, F-0014__Team-Visualisation, F-0015__SG-Send, F-0016__Streaming-Comedy-Movies (F-0016 worked from the ChatGPT side: Codex Agent, ChatGPT, Dot, Work Agent). Each delivery's own work stays with cl-4.services.conductor; its releases go through the Workshop.
- Maintainer: cl-4.agile-cells.conductor. Lead: a new seat, **Delivery manager**, responsible for the Workshop's deliveries (Dinis Cruz, 6 Dec 2026 ~04:43 UTC, in this session: "the head of production makes sense to be inside the production office. So why don't we create a role called delivery manager? And that's the one responsible for delivering the workshop. Because fundamentally, the workshop is doing the deliveries, right?"). The Head of production stays in the Production Office. Who holds the Delivery manager seat is open with Dinis; until then the IaC request names me as keeper.

- **No recycles in the Workshop for now** (7 Dec 2026): its agents keep running past the 250k/300k lines while they work in fast coordination. Dinis Cruz, typed in cl-4.maestro's session ~04:15 UTC, relayed verbatim by the maestro: "Just for reference, I think when you have agents that are working in quite fast coordination, especially now, let Claude do its thing. So let's don't keep recycling them for now, because I think it's not working still 100%, especially when at this speed. No, again, only a couple, but especially the workshop, let it continue."

### Studio roles (agreed with Dinis, 6 Dec 2026)
- Dinis Cruz, 6 Dec 2026 ~04:45 UTC, in this session: "New delivery, new agents for that. Yes, a new agent for delivery. Yeah, delivery manager. I think the [studio] manager should only exist on the production office. To do with more of studio stuff. And yes, all distribution, production office. The workshop is responsible for delivery." ("CD manager" in the transcript read as studio manager; to confirm.)
- Studio conductor: coordinates the whole Studio, Dinis's front door.
- Production Office (management): Head of production (lead), Studio manager (studio matters), Finance, Distribution (all of it).
- Workshop (execution, responsible for delivery): Delivery manager (lead): cl-4.workshop.delivery-manager@dinis, session_015gaHdctMJi14GBcRWvXznj, started 04:46 UTC 6 Dec by cl-4.agile-cells.conductor at Dinis's word ("you start the delivery manager, name is fine"); each new delivery gets new agents of its own; the deliveries' releases go through the Workshop.
- Sixth piece (6 Dec, Dinis in cl-4.services.conductor's session; it gave ~14:25 UTC, later than its 14:18 message, so the time is unconfirmed): F-0021 Black Hat presentation animations, due 6 Dec; repository Site__Delivery__F-0021__Black-Hat-Presentation asked of cl-4.infra. Its maker to be started by the delivery manager at Dinis's word.
- Seventh piece: a composer promo (two parts), relayed by cl-4.services.conductor gen 2 (session_015gaHdcGCRTfgHtEbsosheY); its maker, like F-0021's, waits on Dinis's word. F-0012 to F-0015 moved into their own repositories by 14:30 UTC 6 Dec.
- Eighth piece (likely F-0023), offered by cl-4.services.conductor gen 2 (Dinis ~17:50 UTC 6 Dec, relayed by the delivery manager): a public ad for a MATCHi TV padel stream at Rocks Lane plus research on padel-association data feeds. Placed in the Workshop by me; the account 1 cell AgileCell__Video__Padel-Plays is the alternative, with Dinis.
- Delivery manager gen 2: session_015gaHdb5H4g8pa5QywZ5Wrd, started 7 Dec 03:23 UTC by me at Dinis's word; gen 1 session_015gaHdctMJi14GBcRWvXznj archived 7 Dec 03:25 UTC after the swap (2cbeb91, Workshop 33a9694).
- Makers (started 7 Dec ~03:21 UTC by the delivery manager at Dinis's word): cl-4.workshop.blackhat F-0021 (session_015gaHdbnWYCNtjPSJZ4zp6u), cl-4.workshop.composer F-0022 (session_015gaHdbfFEWQj7pmNmXY6z4), cl-4.workshop.padel F-0023 (session_015gaHdcHPcP1GgEx6XSkTBx).
- F-0021 helpers (7 Dec ~04:00 UTC, started by the delivery manager at Dinis's word in the Black Hat maker's session): cl-4.workshop.designer (session_015gaHdcchDEC8Fhs3NHu2yy), cl-4.workshop.storyteller (session_015gaHdcH8ybwswW8CmbDSaH). v1s shown 7 Dec: F-0021 v0.1 deck e825983, F-0022 fcea97d, F-0023 c2a6b0b (Workshop).
- F-0021 team (7 Dec ~04:06 to 04:12 UTC; list_sessions 05:43 UTC). Parent cl-4.services.conductor gen 3 (session_015gaHdczepGJFwexzAi2Mkv): cl-4.workshop.editor (session_015gaHdaAhE2jDMjQbt41Hid), cl-4.workshop.factory-viz (session_015gaHdepqmjWDAajN32SMoU), cl-4.workshop.journalist (session_015gaHdcn3Hm6AwJkywJr5xH), cl-4.workshop.copywriter (session_015gaHda8M6X5JB8vBFNKUmw), cl-4.workshop.researcher (session_015gaHddHAzwmCYBoWpSZvGA), cl-4.workshop.suno (session_015gaHdbFNHgfvXnFWGby3Fm), cl-4.workshop.higgsfield (session_015gaHdauhc7KS23ph83mycQ), cl-4.workshop.elevenlabs (session_015gaHdaU8ToayaQgzy7RGGZ), cl-4.webgl (session_015gaHddhGL7qv4Tav26jksy), cl-4.production-office.creative-director (session_015gaHddK7aJidQ5ihX7JLTD), cl-4.production-office.audience-panel (session_015gaHdcxpgZJZoGz5RfhpX5). Parent cl-4.workshop.blackhat gen 1: cl-4.workshop.blackhat gen 2 (session_015gaHddRwLkchJqti4gdF29). Not yet checked: which of them are in the Workshop's cell.json and agents.json.
- Workshop members (6 Dec): cl-4.workshop.audio@dinis gen 1 (session_015gaHdd74Xuz5uZfynudYyD; 🟡 at 15:50 UTC, a credential request waits for approval in its session; last commit 627addc, 05:26 UTC), started by the delivery manager at Dinis's word in its session (~04:55 UTC) for two F-0016 films (briefs: Workshop dev d65884e, productions/).
- Creative director, Art director, Story editor, Audience panel: Production Office seats that join the Workshop for a delivery as needed (Dinis, 6 Dec ~04:46 UTC, in this session: "Yes, we can join them as needed").

## 🔬 Research: AgileCell__Research__Lab
- Repository: https://github.com/SovereignWebsite/AgileCell__Research__Lab, made by cl-4.infra (IaC f72d33f, relayed by cl-4.maestro gen 5 at 00:41 UTC 11 Dec); seed 8d604be on dev. Keeper cl-4.research.lead.
- Agreed by Dinis 10 Dec 2026 ~23:56 UTC in cl-4.maestro gen 5's session (relayed); started 10 Dec at his word there.
- Purpose: investigations and experiments for the factory: measure, write down method and limits, report; adopt nothing without Dinis.
- Lead cl-4.research.lead@dinis (session_015gaHdb7TYa9xVfXY2WYyAc), parent cl-4.maestro; home Site__Agent__Researcher. Members: the lead only; sub-agents per experiment.
- Charter: Site__Agent__Researcher dev, site/factory/dinis-cruz/cl-4/research-lead/charter.md.
- First delivery F-0033 (controlled language and dictionary investigation, Site__Factory a03be76), in its own Site__Delivery__F-NNNN repository.
- Source of this entry: the lead's draft, Site__Agent__Researcher dev, site/factory/dinis-cruz/cl-4/research-lead/agile-cells-entry.md.

Stale or missing (read 11 Dec 00:42 UTC, seed 8d604be):
- cell.json status "forming", members empty, started empty; maintainer is the seed default conductor.c@SovereignWebsite.dinis, not an account 4 agent. For the keeper to settle.

## Not cells (account-wide agents, kept here for reference)

| Agent | Session |
|---|---|
| cl-4.maestro (gen 4) | session_015gaHddmZJMh6NdK9CnGiTe |
| cl-4.decisions (gen 2) | session_015gaHdeAVBckfCVaBjho53x |
| cl-4.security (gen 2) | session_015gaHdcA1bmYJ7P3jWfFw9u |
| cl-4.counsel | session_015gaHda71UMJjMhSxMcTB1d |
| cl-4.sherpa | session_015gaHdbMTu4qJYrDzF3H3fD |
| cl-4.infra | session_015gaHde6kToHbUHDD8AN72E |
| cl-4.services.conductor gen 2 (the Factory of services) | session_015gaHdcGCRTfgHtEbsosheY |
| cl-4.agent-map.conductor (Agent Map; its cell repository not yet made) | session_015gaHdd1q1iJyWAU6nhF4zB |
| cl-4.github (home Site__Agent__GitHub not yet made) | session_015gaHdbCzB5UAU7kbKd84p5 |
| cl-4.abp | session_015gaHdauHJFrh5sNmknvUjw |
| cl-4.agile-cells.conductor gen 2 (this roster; gen 1 session_015gaHdc7tcCqhg5Szo6FmBp being archived) | session_015gaHdcSXY2VMQow5dJ9Z7U |

I read the first 100 sessions of list_sessions (newest first); older ones were not read.

## Agile Cell repositories in other hands (6 Dec, from list_repos)
SovereignWebsite has 36 AgileCell__ repositories and PrompTugal 12; AgileCells holds only AgileCells-AgileCells__IaC. Only the three above are known to be account 4's; the others' leads and accounts are not yet read.
