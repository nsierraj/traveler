# Glide Records Tour Traveler Constitution

Traveler (`x_2344505_traveler`) is a ServiceNow scoped application, built with the
ServiceNow SDK (Fluent). It lets Glide Records Music crew and artists submit travel
requests for tour dates.

## Core Principles

### I. Fluent Source of Truth (NON-NEGOTIABLE)

- Every application artifact MUST be defined in source. This covers tables, roles, ACLs,
  business rules, flows, UI and data. Metadata goes in Fluent `.now.ts` files under
  `src/fluent/`; server logic goes under `src/server/`. Nothing may exist only on an instance.
- Each artifact MUST use its typed Fluent API (`Table`, `Acl`, `BusinessRule`, and so on)
  when one exists. Use `Record()` only for metadata types that have no dedicated API.
  Use `$override` only for columns that the API does not model.
- If a change is made directly on an instance (Studio, forms), it MUST be pulled back
  into source with `now-sdk transform` before more work touches the same records.
  `transform` overwrites local edits, so commit or stash the working tree first.
- Server-side logic MUST be TypeScript modules in `src/server/`, wherever the target API
  accepts a function. `Now.include()` is used only for:
  - string-only script fields (for example `ScriptInclude`, `ClientScript`)
  - client-side code
  - HTML and CSS

**Rationale**: Fluent treats source as authoritative. Changes made only on the instance
are invisible to review and version control, and a later `install` or `transform` can
lose them silently.

### II. Stable Record Identity & Deliberate Deletion

- Every Fluent record that accepts `$id` MUST set it with
  `Now.ID['descriptive-kebab-key']`. A key MUST NOT be renamed after the record has
  been installed anywhere: renaming creates a new record and orphans the old one.
- No sys_id may be invented or fabricated by a person or by an AI agent. The only
  acceptable raw sys_ids are those returned by `now-sdk query` or `transform` against a
  real instance.
- How to reference other records:
  - **Records in this app**: the exported variable, or its `.$id`.
  - **Platform records**: `Now.ref()`.
  - Never use `Now.ID[...]` inside data fields.
- `src/fluent/generated/keys.ts` MUST be committed. Do not edit it by hand except to
  fix a specific mapping.
- A `Table()`, `BusinessRule()`, `Record()` or other definition MUST NOT be deleted
  until two things are confirmed with the project owner:
  - Where the record has been installed.
  - Whether the deletion should carry through app upgrades.

  The matching `keys.ts` entry MUST then be kept or removed to match that intent.

**Rationale**: Every install and upgrade relies on record identity. A deletion produces
a delete record that ships with the app, so it is never a local-only change.

### III. Traveler Privacy & Least Privilege (NON-NEGOTIABLE)

- Travel requests hold personal data about artists and crew. A feature spec MUST justify
  each personal-data field it collects, such as legal name, date of birth, contact
  details, travel-document or loyalty numbers, and accessibility or dietary needs.
  Fields without a justification MUST NOT be collected.
- Every table the app defines MUST have explicit ACLs for read, write, create and delete,
  backed by roles scoped to this app (`x_2344505_traveler.*`). No feature may depend on
  `admin` or on the absence of an ACL.
- Every table MUST also have field-level (`*`) ACLs for read, write and create that
  mirror its table-level ACLs. A field-specific ACL (for example admin-only write on an
  ownership field) takes precedence for that field. Table-level ACLs alone leave fields
  uneditable or blank.
- By default, a requester MUST be able to read and change only their own requests. Wider
  access, such as tour management or travel coordination, MUST come from named roles
  that a spec defines.
- Personal data MUST NOT appear in:
  - logs (`gs.info`, `gs.error`, and so on)
  - error messages
  - notification subjects
  - demo data

  Demo records MUST use fictitious people.
- Access rules MUST be enforced on the server through ACLs and business rules. A client
  script or UI policy alone does not count as enforcement.
- Any rule a spec says must hold however the data arrives MUST also be enforced in a
  server-side business rule. Data policies guard forms, REST and imports, but they do not
  fire on scripted inserts, so they MUST NOT be the only enforcement for such a rule.
- Credentials and instance URLs MUST NOT be committed. Authentication goes through
  `now-sdk auth` only.

**Rationale**: An artist's itinerary and identity documents are sensitive in terms of
both safety and privacy. Over-collecting data or applying weak ACLs causes harm that
cannot be undone. The first ATF run of feature 001 showed that missing field-level ACLs
break editing and reading, and that data policies miss scripted writes.

### IV. Tour-Anchored Request Integrity

- Every tour-related travel request MUST be tied to the tour date or tour leg it supports.
  A request is tour-related when its Purpose is Tour Leg or Festival, and such a request
  with no tour context is invalid. Requests for other purposes (Promo Appearance,
  Recording Session, Other) are valid without tour context.
- A request's lifecycle MUST be defined as named states with explicit, server-enforced
  transitions. No code path may set an arbitrary state.
- Required-field and business validation MUST run on the server, in a `before` business
  rule or equivalent. Client-side validation MAY be added on top to improve the experience.
- Date/time values MUST be stored as `GlideDateTime` with explicit time-zone handling.
  Tour dates and travel segments cross time zones. `gs.nowDateTime()` MUST NOT be used.
- Changes to submitted requests MUST stay auditable: who changed what and when MUST be
  recoverable on the platform.

**Rationale**: Travel exists to get the right people to the right show on time. Tour
requests detached from tour dates, or with the wrong time zone, turn directly into missed
performances and wasted spend. Promo, recording and other label travel has no show to
anchor to, so requiring a tour link there would only force fake data.

### V. Verified Build Before Deploy

- `npm run build` MUST complete with zero errors before any `npm run deploy`. A failed
  build leaves stale artifacts in place, and deploying would push them.
- Deploy to an instance only when the project owner explicitly asks for it. Do not
  deploy right after scaffolding or as a side effect of other work.
- After a feature's Foundational phase and before its user-story phases, the plan MUST
  include an owner-approved deploy and a smoke test, for example one ATF test per access
  role, so integration problems surface early instead of after all the code is written.
- Behavior taken only from an SDK documentation example MUST be verified by a test before
  it is relied on.
- Every ACL, every business rule that enforces state or validation, and every
  privacy-sensitive path MUST have Automated Test Framework (ATF) coverage. The tests
  MUST check both that allowed access is permitted and that disallowed access is refused.
- Diagnostic suppressions are debt, and each one MUST have a comment explaining why.
  This covers `// @fluent-ignore`, `// @ts-expect-error` and `// @ts-ignore`.
  Suppressions MUST be re-checked on every SDK upgrade. Prefer `@ts-expect-error` over
  `@ts-ignore`.
- CI builds MUST use `--frozenKeys`, so a stale `keys.ts` fails the build instead of
  being regenerated silently.

**Rationale**: The build is the only compile-time check between source and a live
instance. ATF is the only way to show that the privacy and integrity rules in
Principles III and IV actually hold. In feature 001 nothing ran on an instance until all
code was written, so missing field ACLs and an unverified row filter surfaced together at
the end. An early checkpoint finds them while they are cheap to fix.

### VI. Platform-First Simplicity

- Use built-in platform capabilities before custom code, including Flow Designer,
  approvals, notifications, Service Catalog and Service Portal. A plan that chooses
  custom code over an available platform feature MUST justify it in the plan's
  Complexity Tracking table.
- Build only what an accepted spec requires (YAGNI). Do not build speculative
  integrations or extra configuration.
- Only methods declared in the `@servicenow/glide` type definitions may be called. Do
  not assume a Glide method exists because of its name.

**Rationale**: Glide Records is an independent label with limited admin capacity.
Platform-native features are cheaper to maintain, upgrade cleanly, and are familiar to
any ServiceNow administrator who inherits the app.

## Platform & Technology Constraints

- **Application**: scoped app `x_2344505_traveler` (name "Traveler"), as set in
  `now.config.json`. Every table, role and property the app creates MUST use this
  scope prefix.
- **Toolchain**:
  - `@servicenow/sdk` is pinned at 4.14.0 and `@servicenow/glide` at 27.0.5. Their
    versions MUST NOT change unless the project owner explicitly requests an upgrade.
  - New npm dependencies MAY be added, but the versions of existing dependencies
    MUST NOT be changed.
  - Node.js 20 or later.
- **Language**: TypeScript for server modules, unless a spec explicitly requires
  JavaScript.
  - Module files MUST import Glide APIs (`gs`, `GlideRecord`, and so on) from
    `@servicenow/glide`.
  - Script Include class files (`Class.create`) MUST NOT import Glide APIs.
- **Layout**: Fluent definitions live in `src/fluent/`, grouped by artifact type in
  kebab-case folders (for example `tables/`, `acls/`, `business-rules/`). Server modules
  live in `src/server/`. Generated files live in `src/fluent/generated/`.
- **Demo data**: any `Record()` created for sample or demo purposes MUST set
  `$meta: { installMethod: 'demo' }`.
- **SDK reference**: before using an unfamiliar Fluent API or CLI subcommand, look it
  up with `npx @servicenow/sdk explain <topic>` or `<subcommand> --help`. Never guess
  API shapes or flag names.

## Development Workflow & Quality Gates

1. **Spec Kit flow**:
   `/speckit-specify` → `/speckit-clarify` → `/speckit-plan` → `/speckit-tasks` →
   `/speckit-implement`. Running `/speckit-analyze` before implementation is
   RECOMMENDED for any feature that touches ACLs, roles, or personal-data fields.
2. **Constitution Check gate**: every `plan.md` MUST evaluate Principles I–VI in its
   Constitution Check, once before Phase 0 research and again after Phase 1 design.
   Any violation MUST be recorded in Complexity Tracking with a justification and the
   simpler alternative that was rejected.
3. **Spec requirements**: each feature spec MUST state:
   - the roles involved
   - the personal-data fields collected, with a justification for each (Principle III)
   - which purposes count as tour-related, and how those requests are tied to tour dates
     (Principle IV)
   - which rules must hold on every path, including scripted inserts, so the plan can
     enforce them in a business rule (Principle III)
4. **Merge gate**: a change is ready to merge only when all of these hold:
   - `npm run build` passes.
   - `keys.ts` changes are committed and explained.
   - ATF tests exist for any new or changed ACLs and enforcing business rules.
   - No deletion of a Fluent definition is left unconfirmed.
5. **Instance sync**: before starting work, check whether the target instance has
   changed outside source. If it has, commit, then run `transform` (Principle I).

## Governance

- This constitution takes precedence over all other practices in this repository. If a
  spec, plan, task list or implementation conflicts with it, the constitution wins until
  it is amended.
- **Amendments**: propose changes to `.specify/memory/constitution.md` through
  `/speckit-constitution`. Each amendment requires:
  - an updated Sync Impact Report
  - a version bump
  - the project owner's approval before merge

  If an amendment invalidates existing specs or plans, it MUST list them for
  re-validation.
- **Versioning** (semantic):
  - **MAJOR**: a principle is removed or redefined in a backward-incompatible way.
  - **MINOR**: a principle or section is added, or guidance is materially expanded.
  - **PATCH**: clarifications or wording changes that do not change meaning.
- **Compliance review**:
  - The Constitution Check in `/speckit-plan` and the consistency pass in
    `/speckit-analyze` are the formal checkpoints.
  - Reviewers MUST reject changes that violate a NON-NEGOTIABLE principle (I, III),
    whatever justification is given.
  - Other violations MAY proceed only with an entry in Complexity Tracking.
- **Runtime guidance**: for SDK-specific conventions, `npx @servicenow/sdk explain` is
  authoritative for the installed SDK version.

**Version**: 1.2.0 | **Ratified**: 2026-12-11 | **Last Amended**: 2026-12-12
