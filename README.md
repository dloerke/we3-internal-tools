# WE3 Internal Tools

Shared repo for BD pipeline intelligence, proposal configs, and collective tooling.

---

## Structure

```
core/             Shared source of truth. Read by everyone.
                  Changes here affect all proposals.

projects/         Per-client work. One folder per engagement.
                  Proposals, filled briefs, notes, assets.

members/          Personal sandbox. No coordination needed.
                  Drafts, experiments, ideas before they're ready to share.
```

---

## The three tools

Everything needed to build a client proposal lives in `core/`.

| File | What it does |
|---|---|
| `brief-schema.json` | Classifies client inbound → extracts fields → runs qualification check → drafts Telegram brief, proposal config, and missing-fields email |
| `catalogue.json` | Service module library — roles, effort levels, and cost ranges. Proposals are generated from this, not hand-edited |
| `we3-style-guide.md` | Complete HTML/CSS reference for proposal one-pagers. Extracted from the PancakeSwap proposal file. Use this when building any new proposal site |

### Building a proposal

```
brief-schema  →  what modules and levels are needed
catalogue     →  roles, days, and cost per module
style-guide   →  how to render it as a one-pager HTML
```

The PancakeSwap proposal (`projects/pancakeswap/WE3-PancakeSwap-AppProposal.html`) is the reference implementation. For new proposals: copy the HTML structure, swap the client logo SVG in the header, and populate scope and timeline from the brief + catalogue output.

---

## Members

Each team member has a folder under `members/`. Submodules link to individual repos.

```
members/dario/
members/eric/
members/rich/we3-reframe-systems    ← git submodule
```

To pull a member's submodule locally:
```
git submodule update --init members/<name>/
```

---

## Pipeline

```
Client inbound
    ↓
brief-schema.json   — field extraction + qualification
    ↓
Telegram brief      — auto-drafted, BD reviews and sends via bot
Proposal HTML       — draft rendered from catalogue.json
Email to client     — if qualification fields missing, PM sends manually
```

See the [System Map](https://app.paper.design/file/01M79HH0C5GH7CH8YNR1X15MGF/p-2-0) for the full picture.

---

## Workflow

**Core** (`brief-schema`, `catalogue`, `style-guide`)
Open a PR for any change here. One thumbs-up from a team member to merge.
Tell the team in Telegram so nobody's working off a stale version.
Commit messages are the changelog — make them legible.

**Proposals**
Always start from brief-schema output — don't guess scope.
Build from `catalogue.json` — never hardcode pricing or days.
Use `we3-style-guide.md` as the render reference; swap the client logo SVG in the header.
Client HTML lives in `projects/<client>/` — never in `core/`.

**Projects**
BD lead for the engagement owns the folder.
Push directly — no approval needed for scoped work.

**Members**
Personal sandbox, no coordination required.
Link external repos as submodules if useful.

**Versioning**
`main` = stable. Never push broken core files directly to main.
Branch for anything touching `core/`, PR + one thumbs-up to merge.
