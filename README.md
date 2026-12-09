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
| `we3-style-guide.md` | Design token and component reference extracted from the original PancakeSwap proposal |
| `proposal-guide.md` | **Full build guide for proposal one-pagers.** Components, tokens, Gantt maths, JS patterns, mobile behaviour, and a new-proposal checklist |

### Building a proposal

**Step 1 — copy the template**

```
cp projects/hello-trade/WE3-HelloTrade-BrandEvolution-v0.2.html \
   projects/<client>/WE3-<Client>-<Topic>-v0.1.html
```

**Step 2 — follow the guide**

`core/proposal-guide.md` covers every component, the full CSS token set, how to calculate Gantt bar positions, the equity-visibility pattern, responsive behaviour, and a checklist of every string to swap for a new client.

The HelloTrade v0.2 file is the canonical reference implementation — multi-package tabs, Gantt timeline that switches with the tabs, sticky pricebar with live price and description, dark mode, mobile-responsive.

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
