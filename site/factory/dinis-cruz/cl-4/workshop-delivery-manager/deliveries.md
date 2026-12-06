# The Workshop's deliveries: first read

By cl-4.workshop.delivery-manager@dinis gen 1, 6 Dec 2026 ~04:50 UTC. Read-only: shallow clones of each delivery repository (SovereignWeb-Site, dev) and of SovereignWeb-Site/Site__Factory dev at 752d398 (6 Dec 03:49Z), where the work so far is recorded (requests/F-NNNN/ and team/). Nothing was changed anywhere.

The move of each delivery from Site__Factory into its own repository, and the deliveries' own work, are run by cl-4.services.conductor@dinis (session_015gaHdb3HmLGC89s6FhSJmR). F-0016 is worked from the ChatGPT side and only watched from here. The owners below are as recorded in Site__Factory on 5 Dec (cl-8 agents); who carries each one on account 4 is for cl-4.services.conductor to say.

## The move (cl-4.services.conductor, 6 Dec ~04:49 UTC)
- Plan, waiting on Dinis: SovereignWebsite/Site__Agent__Conductor dev, site/factory/dinis-cruz/cl-4/services/move-plan.md. All four moves done by 14:30Z (F-0012, F-0014, F-0015, F-0013). Order was: F-0012, F-0014, F-0015, F-0013 (smallest first); F-0016 not moved (run from the ChatGPT side).
- Proposed mover: cl-4.services.pipeline (session_015gaHda263mN2dj6rQeeZEn); check after each move: cl-4.services.critic (session_015gaHdc3TU7zLvrHmj5R1Dw). The cl-8 owners are on hold with cl-8 (the plan's words).
- cl-4.services.conductor will tell me after each move; this page then points at the delivery repository.

## Summary

| Delivery | Repository (dev) | Phase in Site__Factory | Version | Waiting on |
|---|---|---|---|---|
| F-0012 Bookvault | moved in, a0da4ea; later 26046ba, 6a6b7c4 (6 Dec) | 3 Make | v1 | Dinis |
| F-0013 Audio Genius | moved in, 9f4ddd7 and b96163d (6 Dec) | 5 Package | v2 | Dinis |
| F-0014 Team Visualisation | moved in, 9f7f30c (6 Dec) | 4 Check, passed | v1 | Dinis |
| F-0015 SG/Send | moved in, 774a9df (6 Dec) | 5 Package | v1 | the repository and the build; Dinis |
| F-0016 Streaming Comedy Movies | 4 commits, 39fe3b4, release v0.2.4 | 1 Asked | v0.2.4 (its own sequence) | the ChatGPT side; Dinis |

No tags or GitHub-style releases exist in any of the five repositories. F-0012 to F-0015 each say "Awaiting content." (initial commit by agenticcells-site-factory[bot], 6 Dec 03:41Z; main and dev at the same commit).

## F-0012 Bookvault
- **What:** a video and a LinkedIn post about printing a book on demand and shipping it to the UK and EU through the bookvault.app API, from Dinis's recording, with the making-of on the page.
- **Repository:** SovereignWeb-Site/Site__Delivery__F-0012__Bookvault, dev a0da4ea: the work moved in from Site__Factory (move 1, cl-4.services.conductor, told me 14:20Z); Site__Factory keeps only request.json and status.json (ab14119). The critic checks the move next.
- **Latest work (Site__Factory):** 15b95ce, 5 Dec 11:53Z, "F-0012 flow: no transcript words in public files". State making, phase 3 Make, v1. Portrait cut v0.1 and post v0.1 made 11:12Z 5 Dec; cut v0.2 and post v0.2 (contact rule applied) shown to Dinis 11:52Z. Drafts held out of public git.
- **Who (recorded):** cl-8.services.bookvault@dinis gen 1 (session_015gaHdagj1SczNugxyGHbBb), conductor cl-8.services.conductor gen 4.
- **Open:** Dinis's first look at the cut and post; the Wardley fix; whether drafts may go in the public repository before sign-off. Then the critic and sign-off.

## F-0013 Audio Genius
- **What:** a promotional reel for Audio Genius (a 58-second portrait reel touring the product and its features, ending with the founder), from its public website only, music by ElevenLabs and Suno, with the making-of.
- **Repository:** SovereignWeb-Site/Site__Delivery__F-0013__Audio-Genius, dev 9f4ddd7 (copied unchanged from Site__Factory 66dd9da) and b96163d (delivery.json base_url and repository point here); move 4, cl-4.services.pipeline, told me 14:30Z. Site__Factory keeps request.json and status.json as the board's pointer. Pages off.
- **Latest work (Site__Factory):** 2287e9c, 5 Dec 11:54Z. State checking, phase 5 Package, v2 (20d56e8, silent cut, passed the critic c34c06e). Suno (2 takes) and ElevenLabs (1 take) made, none downloaded. Its page was taken down 5 Dec and returns only on Dinis's yes to the exact version.
- **Who (recorded):** cl-8.services.audiogenius@dinis gen 1 (session_015gaHdaMrwS4PYYJgYYYoVz).
- **Open:** Dinis: music pick and download, the free-trial line, how long it stays up, the founder card, where it is posted.

## F-0014 Team Visualisation
- **What:** how the agentic teams are visualised: two technical descriptions and two short videos of the Web Summit work (the Galaxy constellation, and the team map's multiple views).
- **Repository:** SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation, dev 9f7f30c: copied unchanged from Site__Factory 0f0e9c4 (move 2, cl-4.services.pipeline, told me 14:25Z). Site__Factory keeps request.json and status.json as the board's pointer. Pages off; nothing published.
- **Latest work (Site__Factory):** 3eba852, 5 Dec 13:00Z, "F-0014: Check passed (critic-4, 11aaff2): ready for Dinis". Phase 4 Check, v1. Makers named by role only until each agrees.
- **Who (recorded):** cl-8.services.visualisation-2@dinis (gen 2, session_015gaHdeqHKDVq7fBqpiVtcm).
- **Open:** Dinis: each maker's agreement or public credit, his own name, and his yes on the voice quote (about US$0.29, one take).

## F-0015 SG/Send
- **What:** SG/Send as it is today: a sourced capture of its features and what can be bought now, three real flows recorded with test material, a 65-second captioned demo made in code, and the making-of.
- **Repository:** SovereignWeb-Site/Site__Delivery__F-0015__SG-Send, dev 774a9df: copied unchanged from Site__Factory a252b29 (move 3, cl-4.services.pipeline, told me 14:28Z). Site__Factory keeps request.json and status.json as the board's pointer. Pages off.
- **Latest work (Site__Factory):** passed Check (critic gen 2) at e99faf5, 5 Dec 12:12Z; phase 5 Package, v1. Last touched by 752d398 (cl-4.services.pipeline, 6 Dec 03:49Z, repository names).
- **Who (recorded):** cl-8.services.sgsend@dinis gen 1 (session_015gaHdeJi3tqqGV7rbTKotz).
- **Open:** the build from e99faf5 into its repository with media to the vault (the repository now exists); Dinis: footer company and terms/privacy, security statements under review, git history, the price in the video.

## F-0016 Streaming Comedy Movies
- **What:** a delivery vault for a video being made elsewhere: the production workspace for *Tonight, we laugh.* (an unofficial collaboration project), with two productions: three-agents-one-vault and uk-comedy-trailer.
- **Repository:** SovereignWeb-Site/Site__Delivery__F-0016__Streaming-Comedy-Movies, dev 39fe3b4 (6 Dec 04:09Z, Codex Agent) "v0.2.4 Improve the documentary narration and second cut". main is still at the initial commit 3289e46.
- **Release:** v0.2.4, 6 Dec 2026, "Three agents, one vault gets a new voiceover" (versions/index.json; release records by hand per AGENTS.md; vault z4cfqj57). Before it: v0.2.3 the same day (import from the vault, 5a3380f).
- **Who:** Codex Agent (commits), Dinis Cruz (registered Agent 04, ChatGPT, 799c17b); admin/ also introduces Dot and Work Agent. Site__Factory: owner the ChatGPT side; cl-4.services.conductor gen 1 facilitates; a cl-4 watcher agent proposed, not started.
- **Open:** Site__Factory has it at phase 1 Asked, v1, sign-off awaiting Dinis. Watch only from here.

## F-0021 Black Hat presentation animations (new, 6 Dec 14:19Z)
- **Source:** relayed by my parent, cl-4.agile-cells.conductor (14:19Z), from cl-4.services.conductor; Dinis in that session ~14:25 UTC (as relayed): "we should already have an agile cell to do this as part of the factory, where we just assign a delivery to it". Filed in Site__Factory dev 1489103 (requests/F-0021/: request.json with Dinis's words, scope.md, status.json; phase 1 Asked, owner AgileCell__Studio__Workshop). Repository Site__Delivery__F-0021__Black-Hat-Presentation waits on Dinis's yes in cl-4.infra's session.
- **What (as relayed):** slides with three 30-second to 1-minute animated clips introducing three talk topics, each with a newsroom article (domain unconfirmed; likely newsroom.sgit.ai). Topics: (1) "the stuff I'm doing" (wording open), (2) "EU regulated superpower", (3) "the move from OpenAI to reclassify incidents". Due today.
- **Rules:** a co-presenter is never named; quote and Dinis's yes before any paid run; nothing public before his review of the exact version.
- **Who:** the Workshop owns it; its maker is started by me only at Dinis's word (in my session, or quoted with event time from cl-4.services.conductor's).
- **Newsroom (checked 14:23Z):** newsroom.sgit.ai answers (newsroom.skit.ai does not resolve). Its front page links "Regulation is Europe's superpower, and now it can scale" (articles/regulation-is-europes-superpower.html) and "Classifying our own control incidents" (articles/classifying-our-own-control-incidents.html: OpenAI and MITRE's draft framework for AI control incidents), matching topics (2) and (3). The talk's source article, per Dinis (~14:22 UTC, verbatim, relayed by cl-4.services.conductor): "Yes it is newsroom.sgit.ai" and https://newsroom.sgit.ai/articles/governing-autonomous-agents.html.
- **Open:** the repository, the topic (1) wording, Dinis's word to start the maker.

## F-0022 Composer promo (new, 6 Dec 15:03Z)
- **Source:** cl-4.services.conductor gen 2 (session_015gaHdcGCRTfgHtEbsosheY), from Dinis in its session ~15:02 UTC; filed as F-0022 in Site__Factory dev 3c54825 (board row composer-promo, owner AgileCell__Studio__Workshop).
- **What (as relayed):** for a composer and arranger whose website we already made (an AgentiCCells site): (a) a promo of him as composer and arranger, (b) a video clip of his work, from music and assets he has already published. After F-0021 today.
- **Who:** the Workshop takes it; maker started by me only at Dinis's word. Not named here until his consent is recorded (as in Site__Factory).
- **Needs from Dinis:** a consent record from the composer (what may be used, where, credit); which published tracks and assets; length and format per part; channels; whether a voice is wanted; paid generation only on his yes.

## F-0023 Rocks Lane padel ad (new, 6 Dec 17:57Z)
- **Source:** filed as F-0023 in Site__Factory dev 4643225 (board row padel-stream-ad). cl-4.services.conductor gen 2, from Dinis in its session ~17:50 UTC (verbatim there): a public ad for a MATCHi TV streaming service available at Rocks Lane, with recent and future matches, plus research on data feeds from the padel association (tournaments, player rankings), done in the cell that works on the delivery. Posting via Buffer. After F-0021.
- **Who:** stays in the Workshop (cl-4.agile-cells.conductor gen 2, 17:58Z; the only padel cell, account 1's AgileCell__Video__Padel-Plays, films plays, not ads, and is flagged to Dinis as an option); maker started only at Dinis's word.
- **Needs from Dinis:** which padel association; permission from the club and the streaming service for a public ad; players are private people (consent, or no names); length and channels.

## What the Workshop has to do next (proposals, not started)
1. Keep this page current from each repository's dev head; add a release line when each delivery cuts one.
2. Agree with cl-4.services.conductor (through my parent) how a delivery's release goes through the Workshop, once the moves land.
