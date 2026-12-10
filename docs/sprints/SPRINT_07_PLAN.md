# SPRINT_PLAN — Sprint 07

## Metadata
- Sprint: 07
- Status: Active (plan approved on merge of PR #149, CMP-137; owner's go-ahead 2026-12-10, Entry
  Gate 4: "merged 149, go ahead with Sprint 07")
- Start: 2026-12-10 (Thursday), the day of the go-ahead
- End: 2026-12-18 (Friday), the seventh business day counting the start day (the standard
  cadence; Saturdays and Sundays excluded)
- Final human reviewer: Raul Casanas
- Plan from the kit's `SPRINT_PLAN_TEMPLATE.md` at the kit ref in
  [`PROJECT_CONTEXT.md`](../../PROJECT_CONTEXT.md); agent prompts in
  [`SPRINT_07_AGENT_PROMPTS.md`](SPRINT_07_AGENT_PROMPTS.md)

## Entry Gates
Run [`SPRINT_READINESS_CHECKLIST.md`](../checklists/SPRINT_READINESS_CHECKLIST.md) first
(detail below).

| # | Gate | Status |
|---|---|---|
| 1 | [`PROJECT_CONTEXT.md`](../../PROJECT_CONTEXT.md) paths resolve | Pass: docs link check on this PR's head |
| 2 | Readiness checklist has no open blocking items | Pass |
| 3 | Integration contracts locked | Pass: [`EVENTS_API_CONTRACT.md`](../specs/EVENTS_API_CONTRACT.md) v1.13, unchanged by this sprint |
| 4 | Final go-ahead from the human owner | Pass: "merged 149, go ahead with Sprint 07" (owner, 2026-12-10) |

### Readiness checklist result (2026-12-10)
| Item | Result |
|---|---|
| 1. Paths, `AGENTS.md`/`CLAUDE.md`, project key, branch names **(blocking)** | Pass (unchanged; branches in Selected tickets) |
| 2. Docs agree on scope, names, behavior **(blocking)** | Pass: US-003 AC1 names the new photos (this PR); no spec or contract change |
| 3. Testable acceptance criteria **(blocking)** | Pass: US-003 AC1/AC2 and the ticket checks below |
| 4. Locked contracts for shared interfaces **(blocking)** | Pass (gate 3) |
| 4. Credentials rule | Pass: unchanged (TECH_STACK §11, ADR-009, ADR-010) |
| 5. Personal data **(blocking)** | Pass: nothing new is collected; the photos are Cami's, chosen by her for the public site (owner, 2026-12-10) |
| 5. Security baseline approved | Pass: approved (CMP-056); PTES due by 2026-12-26 (CMP-099), tester still to be confirmed by the owner (Review Notes) |
| 5. Stories touching an OWASP risk have verifying ACs **(blocking)** | Pass: CMP-133 (the cross-spawn critical and high advisories, then the moderates) carries the audit check; v1.2.1 waits for it |
| 5. Secret and dependency scanning | Pass: secret scanning on; dependency checks on every PR (CMP-071) |
| 5. Pen test before a production release | Not yet due: the PTES deadline is 2026-12-26; this sprint releases v1.2.1 (CMP-139) before it |
| 5. Pre-release security agent **(blocking: release sprint)** | Pass: its session stays open; its delta review of the site changes since `7f8518e` (v1.2.0) is planned before CMP-139's tag |
| 5. Written approval per agent scan **(blocking: release sprint)** | Pass: decided before the sprint, owner 2026-12-10: "Same as before: tester (Recommended)": no agent scan, covered by the PTES test (Review Notes) |
| 5.1 User interface | Pass: the visual identity is approved (UX_UI_DIRECTION); CMP-138 changes only the five photos and their image labels |
| 6. Hosting runtime, local development, developer guide | Pass: ADR-002, ADR-008, [`CONTRIBUTING.md`](../../CONTRIBUTING.md) |
| 6. Test, lint and CI checks; required on `main` | Pass, with one known failure: the dependency audit is red on `main` and every PR since 2026-12-07 (cross-spawn in `.github/clasp`), fixed first by CMP-133; build, `apps-script-check` and the docs link check pass |
| 6. Branching ADR and deployment/release runbooks **(deploying sprint)** | Pass: ADR-007, ADR-009, ADR-010, the events-backend runbook, the release checklist (with the environments' required-reviewer check since CMP-134) |
| 6. Previews and tests use their own data | Pass: the gallery is checked on a local build; CMP-133 on the staging deploy |
| 7. Workstreams assigned, ≤ 3 agents **(blocking)** | Pass: one implementation agent (Agent 1) |
| 7. Ownership map, no dependency cycle **(blocking)** | Pass |
| 7.1 Prompts: no merge or approve; reviewer independence; attribution **(blocking)** | Pass ([`SPRINT_07_AGENT_PROMPTS.md`](SPRINT_07_AGENT_PROMPTS.md)) |
| 8. Go-ahead **(blocking)** | Pass (gate 4) |

## Sprint Goal
Cami's real photos replace the gallery's placeholder images (release v1.2.1), and the two small
dependency items are settled.

## Required Deliverable
- Release v1.2.1 live (CMP-139) with the five new gallery photos (CMP-138).
- The deploy tool's moderate advisories settled (CMP-133) and Dependabot #109 merged or closed.
- Evidence in `docs/sprints/SPRINT_07_VERIFICATION.md` (CMP-140).

## Selected tickets
| Ticket | Work | Agent | Waits for | Branch | Status |
|---|---|---|---|---|---|
| CMP-141 | Sprint 07 go-ahead records | Coordinator | — | `cmp-014-sdd-starter-kit-homologation-rqviz9` | done |
| CMP-137 | This plan, the agent prompts, US-003 AC1 | Coordinator | — | `cmp-014-sdd-starter-kit-homologation-rqviz9` (coordinator's assigned branch) | done |
| CMP-138 | Gallery: Cami's five photos replace the current ones, with new image labels (US-003) | Agent 1 | CMP-137 | `CMP-138-gallery-photos` | todo |
| CMP-139 | Release v1.2.1 | Agent 1 + owner | CMP-138; CMP-133's cross-spawn fix (baseline release criterion); the security agent's delta review (scan: decided, Review Notes) | `CMP-139-release-v1-2-1` | todo |
| CMP-133 | Advisories in the deploy tool's tree: cross-spawn (1 critical, 2 high, since 2026-12-07; urgent) and the moderates (glob, minimatch via clasp 3.4.x) | Agent 1 | — | `CMP-133-clasp-moderates` | todo |
| CMP-123 | Production backend deploy of CMP-121 and CMP-130: step 10 only, the first real paid notice confirmed by Cami (carried from Sprint 06) | Owner + coordinator | a real paid sign-up | — | in-progress |
| CMP-140 | Sprint 07 verification | Agent 1 | every ticket above | `CMP-140-sprint-07-verification` | todo |

Dependabot PR #109 (GitHub Actions versions) keeps Dependabot's title and has no ticket
(pr-workflow §2): the review-only agent reviews it, then the owner merges it.

### Ticket checks (acceptance criteria)
- **CMP-137:** the plan, prompts and US-003 AC1 agree; the owner's answers quoted (Review Notes).
- **CMP-138:** US-003 AC1/AC2 and UX_UI_DIRECTION §7:
  - the photos from the handoff branch `handoff/cmp-138-gallery-photos` (the coordinator deletes
    it after the merge) go to the slots the owner marked: 1 (tall, left) Cami standing at the
    networking event; 2 (top middle) the TV interview; 3 (top right) Cami speaking in the pink
    jacket; 4 (bottom middle) Cami talking with an attendee; 5 (bottom right) the podcast;
  - each resized to at most 1200 px on its longest side, JPEG plus WebP widths as the current
    slots have, metadata stripped, the old placeholder files removed when nothing uses them;
  - the TV interview is a screen capture: crop off the grey chat-bubble icon at its right edge,
    keep the rest; no other retouching;
  - image labels (`alt`), owner 2026-12-10: 1 "Cami at a networking event" / "Cami en un evento
    de networking"; 2 "Cami in a TV interview" / "Cami en una entrevista de televisión"; 3 "Cami
    speaking at an event" / "Cami hablando en un evento"; 4 "Cami talking with an attendee" /
    "Cami conversando con una asistente"; 5 "Cami on a podcast" / "Cami en un pódcast";
  - faces framed in every tile at 1280/900/375 px (choose `object-position` per slot if the
    default crop cuts a face); no other visible change; no console errors;
  - local Lighthouse mobile 90+, desktop 95+, CLS ≤ 0.1.
- **CMP-139:** release v1.2.1 as for v1.2.0: version bump PR; the environments' required reviewer
  checked (release checklist §4.1 step 0); the security agent's delta review to the tagged
  commit; the owner's statement (no agent scan, owner 2026-12-10); tag and Release; dry run, real
  upload; the release checklist's live checks; PageSpeed three mobile runs.
- **CMP-133:** first, the cross-spawn advisories (GHSA-ghv9-86vm-4v8m critical, GHSA-m6qr-m48x-3xhh
  and GHSA-w3gc-668g-rf8f high; Windows-only injection; the dependency audit red on `main` since
  2026-12-07): a lockfile-only `npm audit fix` (cross-spawn 7.0.6 → 7.1.x, inside clasp's range),
  proven by the staging deploy on merge; baseline §4 gives a critical advisory 7 days and a high one 30 (first reported 2026-12-07: the critical one is due by 2026-12-14; if it cannot be fixed by then, the owner's written acceptance through an allowlist entry within §4). Then
  `.github/clasp`'s moderate advisories cleared by an npm override (as CMP-122 did for
  zod) if clasp still works with it, proven by the staging deploy on merge; otherwise the
  owner's written acceptance with a review date, within baseline §4's 90 days (from 2026-11-03).
  The SECURITY_BASELINE line is the security agent's (with the owner's OK).
- **CMP-123:** step 10 only, recorded by the coordinator when Cami confirms.
- **CMP-140:** `docs/sprints/SPRINT_07_VERIFICATION.md` with the evidence of every ticket.

## Parallel Workstreams
### Agent 1 — Site and deploy tool (fresh session)
- CMP-133 first (the dependency audit is red on every PR), then CMP-138; CMP-139 after CMP-138; CMP-140 last.

### Pre-release security agent (its existing session)
- Reviews the release commit before CMP-139's tag; the CMP-133 change if it merges first;
  reports to the coordinator only.

Maximum implementation agents in parallel: 1.

## Foundation (before parallel work)
CMP-137 (this PR).

## File Ownership Map
Agents edit only files they own; changes elsewhere are requested from the owner of the file.

| Path | Owner |
|---|---|
| `src/**`, `public/**`, `index.html`, `package.json` and `package-lock.json`, `vite.config.*`, `.github/clasp/**` (except Dependabot's own pull requests), `docs/sprints/SPRINT_07_VERIFICATION.md`, `docs/sprints/evidence/sprint-07/**` | Agent 1 |
| [`TICKETS.md`](../../TICKETS.md) | Shared: each agent updates only its own rows; the coordinator adds rows |
| `docs/specs/**`, `docs/ux/**`, `docs/sprints/SPRINT_07_*.md` except the verification, the process docs, [`AGENTS.md`](../../AGENTS.md), [`PROJECT_CONTEXT.md`](../../PROJECT_CONTEXT.md), [`TECH_STACK.md`](../../TECH_STACK.md), `docs/decisions/**` | Coordinator (docs PRs) |
| `docs/security/**` | Pre-release security agent (only with the owner's OK per PR) |

## Integration Contracts
[`EVENTS_API_CONTRACT.md`](../specs/EVENTS_API_CONTRACT.md) v1.13, unchanged: no call changes.

## Merge / Integration Order
Each line names what the PR waits for.

1. CMP-137 (this plan) — nothing.
2. CMP-138 (gallery photos) — CMP-137. CMP-133 (deploy-tool advisories) — nothing. Dependabot
   #109 — the reviewer's verdict.
3. CMP-139 (release v1.2.1) — CMP-138; CMP-133's cross-spawn fix; the security agent's delta
   review.
4. CMP-140 (verification) — every PR above.

Cycle check: every arrow points to a PR earlier in this list.

## Conflict Resolution
- Merge conflicts are resolved when found, by the human owner together with the agent that owns
  the conflicting file. `TICKETS.md` conflicts are resolved by the author of the PR merged
  second, keeping every row.
- An agent must not rewrite another agent's files to resolve a conflict.

## Review-only Agent
A fresh review-only session (Opus) reviews each PR when its author asks after a push, or when
the owner or the coordinator asks ([`AGENTS.md`](../../AGENTS.md) → Review flow). Codex reviews
every PR automatically.

## Human Review
The human reviewer is the final approver.

## Verification
- Each PR: `npm run build`, its checks above, evidence in the PR body.
- CMP-133 deploys staging on merge (ADR-009): its check is that deploy's result.
- CMP-140 collects the evidence.

## Risks
- The TV interview photo is a capture of a broadcast (with the channel's logo). Cami chose it for
  the site; its use is her call (owner, 2026-12-10).
- New photos can shift the layout or slow the page: mitigated by the resize, fixed grid rows
  (UX_UI_DIRECTION), and Lighthouse before the release; v1.2.0's kept build is the way back.
- The dependency audit is red on `main` and every PR since 2026-12-07 (cross-spawn in the deploy
  tool's tree, CMP-133); until CMP-133 merges, a red audit on a PR is not that PR's.
- The PTES test is due 2026-12-26 and no tester is confirmed yet (Review Notes); v1.2.1 is
  reviewed by the pre-release security agent first.

## Sprint Definition of Done
- Every selected ticket `done`, or moved to the next sprint by the owner.
- The Required Deliverable demonstrated and its evidence approved: merging CMP-140.
- [`TICKETS.md`](../../TICKETS.md) and [`PROJECT_CONTEXT.md`](../../PROJECT_CONTEXT.md)
  updated.

## Sprint Review Notes
- Owner, 2026-12-10: Cami sent real photos to replace the gallery's current images ("we got new
  images to substitute the ones we created using IA"), with the slot for each marked on a
  screenshot, and the original files. Questions as asked and answers:
  - "Swapping the 5 gallery photos needs a small sprint and a site release (v1.2.1). What should
    Sprint 07 include?" Owner: **"Photos + 2 small fixes (Recommended)"** (the other option:
    photos only). The small fixes: CMP-133 and Dependabot #109.
  - "Each photo needs a short description (read by screen readers and search engines). These are
    my drafts; the current ones say 'On Stage', 'Workshop', etc., which no longer fit. OK?"
    Owner: **"Use the drafts (Recommended)"** (the other option: send their own). The texts are
    in CMP-138's check and US-003 AC1.
  - "Release v1.2.1 (new photos) changes production. Our checklist needs the security-scan
    decision before the sprint starts. As in Sprints 05 and 06, the security agent can't run a
    scan from its session. How should we handle it?" Owner: **"Same as before: tester
    (Recommended)"** (the other option: skip the review too).
- Carried from Sprint 06: CMP-123 step 10 (the first real paid notice confirmed by Cami). Not in
  this sprint: the site-upload rollback rehearsal.
- The PTES tester search: the mid-November check (2026-11-13) asked the owner whether a tester was
  found; no answer recorded yet. The deadline is 2026-12-26.
- Sprint 06 sessions archived at its closing (2026-11-04): Agent 1
  `session_01DVcaZvgjJz7JVS7Uhyjjce`, Agent 3 `session_01DVcaZyRTd2SMJPZ32HXU3j`, review-only agent
  `session_01DVcaZzgzHrLLTRjxSEcRgq`; the pre-release security agent
  `session_01DVcaZw7gF9nG9af7Am5D6U` stays. Sprint 07's review-only agent:
  `session_01DVcaZzkKUPjp2Fx6diVEUV` (Opus, launched 2026-12-10 to review this plan).
- Found 2026-12-10: the dependency audit red since 2026-12-07 (cross-spawn, CMP-133). Asked "The
  deploy tool's new 'critical' warning (cross-spawn, Windows-only, due Dec 14) isn't in what you
  approved for Sprint 07. I added it as the first job, a one-line library update. OK?" Owner:
  **"Yes, fix it first (Recommended)"** (the other option: accept the risk through an allowlist
  entry and fix later).
- Go-ahead, 2026-12-10 (owner, verbatim): "merged 149, go ahead with Sprint 07". Sessions:
  Implementation Agent 1 `session_01DVcaa1Ax46QpUrwFMGiLyH` (Sonnet, launched at the go-ahead);
  review-only agent `session_01DVcaZzkKUPjp2Fx6diVEUV` (Opus); the pre-release security agent keeps
  `session_01DVcaZw7gF9nG9af7Am5D6U`.
