# Traveler

Traveler is a tour travel request app for **Glide Records Music**, an independent record label. Artists
and crew submit travel requests for tour dates, festivals, promo appearances and recording sessions.
Tour coordinators review the requests and approve or reject them.

It's a ServiceNow scoped application (`x_2344505_traveler`), built in source with the
[ServiceNow SDK](https://docs.servicenow.com/csh?topicname=servicenow-sdk-landing.html) and its
TypeScript-based Fluent language.

> **Status:**
> - **Feature 001** (tour travel requests): complete, deployed to the dev instance, ATF suite passing 31 of 31.
> - **Feature 002** (coordinator dashboard and Employee Center item): implemented, built and deployed to the dev
>   instance, but its tests have **not been run** and several behaviors are unproved. See
>   `specs/002-coordinator-dashboard-catalog-item/decisions.md` and the verification register in its `research.md`.

## What it does

- **Travel requests:** one request per traveler per trip. It records:
  - trip basics: act, purpose, destination, dates, and the tour name and show date for tour travel
  - transportation (flight, car rental or personal vehicle) and its details
  - international travel details
  - a business justification and estimated cost
- **Smart form:** only the fields that apply to the chosen purpose, transportation and
  international setting are shown.
- **Server-side validation:** date order, show date within the trip, and a passport valid through
  the return date. The same rules apply however the data is entered.
- **Lifecycle:** Draft → Submitted → Approved or Rejected. Rejected requests can be fixed and
  resubmitted.
- **Privacy-first access:**
  - Requesters see only their own requests.
  - Coordinators see all requests.
  - App admins manage everything.
  - Everything runs on app-scoped roles; nothing depends on the platform administrator role.
- **Demo data:** twelve sample requests for fictional acts, with matching demo users, across every state.
- **Coordinator dashboard (feature 002):** a Platform Analytics dashboard for coordinators and admins with counts by
  state, the requests awaiting a decision, trips departing in the next 90 days and open international trips. It is
  read-only and opens from the Tour Travel menu.
- **Employee Center item (feature 002):** "Request Tour Travel" lets employees with the Traveler user role order a
  request from the catalog; it ends up Submitted. It follows every rule the request form follows.

The full requirements are in [`PRD.md`](PRD.md). The detailed specifications are in
[`specs/001-tour-travel-requests/spec.md`](specs/001-tour-travel-requests/spec.md) and
[`specs/002-coordinator-dashboard-catalog-item/spec.md`](specs/002-coordinator-dashboard-catalog-item/spec.md).

## Prerequisites

- Node.js 20 or later, with npm
- A ServiceNow instance (a personal developer instance works) with admin or developer access

## Getting started

```bash
npm install

# Store credentials for your instance (kept per user, outside the repo)
npx now-sdk auth --add <instance-url> --type basic   # or --type oauth
npx now-sdk auth --list

# Fetch type definitions for platform APIs and tables
npm run types
```

## Development

| Command | What it does |
|---|---|
| `npm run build` | Compile and validate the Fluent sources into an installable package |
| `npm run deploy` | Install the last successful build on the authenticated instance |
| `npm run transform` | Pull changes made directly on the instance back into source. **Commit first**, because it overwrites local edits |
| `npm run types` | Refresh type definitions from the instance |

Always make sure `npm run build` passes before deploying. A failed build leaves older artifacts in
place, and deploying would push them.

SDK documentation for the installed version is available from the CLI:

```bash
npx @servicenow/sdk explain --list --format=raw
npx @servicenow/sdk explain <topic> --format=raw
```

## How work is organized

Features are built with [Spec Kit](https://github.com/github/spec-kit), using this sequence of
commands in Claude Code:

```
/speckit-specify → /speckit-clarify → /speckit-plan → /speckit-tasks → /speckit-implement
```

| Path | Contents |
|---|---|
| [`.specify/memory/constitution.md`](.specify/memory/constitution.md) | Project principles. These are binding, and every plan is checked against them |
| [`PRD.md`](PRD.md) | Product requirements |
| `specs/NNN-feature-name/` | Spec, plan and tasks for each feature |
| [`CLAUDE.md`](CLAUDE.md) | Guidance for Claude Code working in this repo |
| `src/fluent/`, `src/server/` | Application source: Fluent metadata (`.now.ts`) and TypeScript server modules |

## Contributing

`main` is protected. All changes go through pull requests from a branch, and every review thread
must be resolved before merging. Branches are deleted automatically after merge.

This repository is public. Never commit instance URLs, credentials or real traveler data. Demo data
uses fictitious people only.
