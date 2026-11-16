# WE3 Internal Tools

Shared repo for BD pipeline intelligence, proposal configs, and collective tooling.

## Structure

```
/core/            Shared source of truth — catalogue, schemas, templates.
                  Read by everyone. Changes here affect all proposals.

/projects/        Per-client work. Each engagement gets its own folder.
                  Proposals, filled briefs, notes, assets.

/members/         Personal sandbox. No coordination needed.
                  Drafts, experiments, ideas before they're ready to share.
```

## Core files

| File | Purpose |
|---|---|
| `core/catalogue.json` | Service module library — roles, effort, cost per level |
| `core/brief-schema.json` | Inbound classifier — maps client contact to proposal config |

## How it works

Client inbound → `brief-schema.json` extracts fields → qualification check →
draft proposal rendered from `catalogue.json` → Telegram to team.

See the [System Map](https://app.paper.design/file/01M79HH0C5GH7CH8YNR1X15MGF/p-2-0) for the full pipeline.
