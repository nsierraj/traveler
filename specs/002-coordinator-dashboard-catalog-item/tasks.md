---

description: "Task list for 002-coordinator-dashboard-catalog-item"
---

# Tasks: Coordinator Dashboard and Employee Center Request Item

**Input**: Design documents from `/specs/002-coordinator-dashboard-catalog-item/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ (dashboard, catalog-item),
quickstart.md

**Tests**: Included. Constitution Principle V requires ATF coverage for every enforcing rule and privacy
path, and each contract has a "Required tests" table. ATF tests are Fluent metadata that run on the instance;
write each story's tests before its implementation.

**Organization**: Tasks are grouped by user story, in spec priority order: US1 (P1, dashboard) → US2 (P1,
catalog item) → US3 (P2, access) → US4 (P3, demo data).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: The user story the task belongs to (US1–US4)
- **[DEFERRED-TO-OWNER]**: needs a person at the instance (a browser Client Test Runner or hands-on smoke
  check). The owner delegated an unattended run, so these are left unchecked with a note, and every
  judgment call is logged in `decisions.md` for review.

## Conventions for every task

- **Fluent definitions** live in `src/fluent/**`, each record with `$id: Now.ID['static-kebab-key']`.
  - Keys MUST be static strings (a template string resolves to `Symbol(Now.UNRESOLVED)`).
  - Never invent sys_ids. Existing catalog IDs come from `now-sdk query`, and are recorded in `decisions.md`.
  - Import Fluent APIs from `@servicenow/sdk/core`; `Now` and the data helpers are global.
- **`.now.ts` files can't contain helper functions, shorthand properties or dynamic `Now.ID` keys.** Spell values
  out. Escape apostrophes in string literals.
- **Server logic** is TypeScript modules in `src/server/**` with explicit `@servicenow/glide` imports.
- **Before using an unfamiliar API** read it: `npx @servicenow/sdk explain <topic>-api --format=raw`. Never guess
  property names. **Anything taken only from an SDK doc example is unverified** (constitution v1.2.0): it is
  proved by the test named in research.md R11 before dependent work is trusted.
- **Never change** dependency versions or the scope in `now.config.json`. Never delete a Fluent definition.
- **No personal data** in log calls or messages. This feature adds no new personal data (FR-017).
- **ATF tests** create and impersonate their own users with the app roles, never set `enforceSecurity: false`,
  reference records with `Now.ref`, and are not run unattended.
- **Build after each phase**: `npm run build` MUST pass with zero errors. Commit `src/fluent/generated/keys.ts`.
  Prune `keys.ts` entries marked `deleted: true` only for records never installed anywhere.
- **Deploys** go to the development instance (default credential alias) only, and every deploy is logged in
  `decisions.md`. Do not change instance-wide settings (for example ATF properties).

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: baseline, decision log, and the instance facts the Foundational phase needs.

- [X] T001 Confirm the baseline on branch `002-coordinator-dashboard-catalog-item-impl`: `git status` is clean,
  `npm run build` passes, and `@types/servicenow/` exists (run `npm run types` if missing).
- [X] T002 Create the decision log `specs/002-coordinator-dashboard-catalog-item/decisions.md` with columns
  Date | Decision | Why | How to revisit. Seed it with the delegation note: the owner is away, authorised an
  unattended run (merging PR #10 of the plan, deploys to the dev instance, judgment calls), and the
  implementation PR is left open for review.
- [X] T003 Query the instance read-only and record the results in `decisions.md`:
  - `now-sdk query sc_catalog -q 'title=Service Catalog' -f sys_id,title -o json`
  - confirm no category named "Tour Travel" (`sc_category`) and no topic named "Travel" (`topic`) already
    exists
  - confirm the role `x_2344505_traveler.user` and the Employee Center and Platform Analytics apps are active.

---

## Phase 2: Foundational (Blocking Prerequisites) + early checkpoint

**Purpose**: the skeleton of both entry points, enough to prove the riskiest behaviors (research.md R11) before
the full dashboard and full variable set are built (constitution v1.2.0, Principle V; plan R13).

**⚠️ CRITICAL**: no user story work begins until this phase's checkpoint tasks (T014 and T015) are done.

- [X] T004 [P] Create the audience user criteria in `src/fluent/catalog/traveler-user-criteria.now.ts`: a
  `Record()` on `user_criteria` named "Traveler users" with `active: true` set **explicitly** (the Record API
  applies no defaults and an unset flag makes the criteria silently skipped) and `role` set to the existing
  Traveler user role (import it from `src/fluent/roles/roles.now.ts`). Export it. (research.md R6)
- [X] T005 [P] Create the catalog placement in `src/fluent/catalog/catalog-taxonomy.now.ts`: a `Record()` on
  `sc_category` named "Tour Travel" in the "Service Catalog" catalog (use the sys_id recorded in T003), and a
  `Record()` on `topic` named "Travel" (no parent). Export both. If creating either from this scope is refused
  at build or install, fall back to an existing category and topic and log it in `decisions.md`. (R5, V7)
- [X] T006 [P] Implement `prepareOrder(current, producer)` in `src/server/catalog/prepare-order.ts`, the
  pre-insert script: converts the `estimated_cost` text variable into the currency value for
  `Travel Request.estimated_cost` (data-model.md); it MUST NOT call `update()`, `insert()` or
  `setAbortAction()`, and MUST NOT set `state`, `submitted_by` or `state_model`. How a plain amount is written
  to the currency column is unverified (V6): write it the simplest way and test it (T012). (R7, R8)
- [X] T007 [P] Implement `submitCreatedRequest(current)` in `src/server/catalog/submit-created-request.ts`, the
  post-insert script (research.md R8):
  - Do nothing if the record doesn't exist (an aborted insert).
  - Set `Travel Request.state` to `submitted` and update the record as the ordering user; the state model
    decides if the move is allowed.
  - If the update fails or throws, delete the just-created Draft with a plain `GlideRecord` delete, add an
    error message, and log the error text only (no personal data).
  - On success add the message "Travel request submitted."
- [X] T008 Create the skeleton item in `src/fluent/catalog/request-tour-travel.now.ts`
  (`CatalogItemRecordProducer`, read `catalogitemrecordproducer-api` and `service-catalog-variables-guide`
  first): name "Request Tour Travel", target table `x_2344505_traveler_request`, the Service Catalog and the
  new category (T005), `assignedTopics` the new topic, `availableFor` the user criteria (T004) with no `roles`
  property, `redirectUrl: 'generatedRecord'`, `script` = `prepareOrder`, `postInsertScript` =
  `submitCreatedRequest`. Variables for the skeleton, each mapped to its field (data-model.md
  `Travel Request.title`, `.artist`, `.traveler` (reference to User, default the ordering user), `.purpose`,
  `.destination_city`, `.departure_date`, `.return_date`, `.transportation`, `.rental_car_size`,
  `.international`, `.estimated_cost`, `.business_justification`). Use the stored choice values from
  data-model.md. Do NOT map `state`, `submitted_by` or `state_model`. Depends on T004 to T007.
- [X] T009 [P] Create the skeleton dashboard in `src/fluent/dashboards/coordinator-dashboard.now.ts`
  (read `dashboard-api` and `dashboard-guide` first): `Dashboard()` named "Tour Travel Coordinator Dashboard",
  one tab "Overview", a `permissions` entry granting read (only) to the coordinator role, and two widgets:
  W2 (single-score, Submitted count, `showZero: true`) and W7 (list-simple, approved departing within 90 days,
  query per contracts/dashboard.md). Author widths in real 48-column units. Export it. (R2 to R4)
- [X] T010 Add the "Coordinator Dashboard" module to `src/fluent/navigation/application-menu.now.ts` under the
  existing Tour Travel menu, visible to the coordinator role only. How a module opens a Platform Analytics
  dashboard is unverified (V3): try the documented route, and log the choice and result in `decisions.md`.
  Depends on T009.
- [X] T011 [P] Write the checkpoint ATF tests (references the item by its `Now.ID` key, so it only builds after T008), one set per access role, in
  `src/fluent/tests/catalog-item.now.ts` (create it):
  - **Traveler user**: opens the item (`openRecordProducer` / `setVariableValue` / `submitRecordProducer`; try the
    portal-appropriate step family and note which works), orders a valid car-rental request, then a
    `recordValidation` asserts `state=submitted`, the right title, and a non-empty `submitted_by` (V5, V9).
  - **Same user, with a cost**: orders with an estimated cost and the amount is stored (V6).
  - **Rule-breaking order**: Return before Departure creates no request (V4).
  - **User with no app role**: the item is not available and ordering is refused (V8).
- [X] T012 [P] Write the checkpoint dashboard test in `src/fluent/tests/dashboard.now.ts` (create it): a
  coordinator, an app admin, a Traveler user and a no-role user each try to open the dashboard; only the first
  two can (V2). If no ATF step fits a `par_dashboard`, write what is possible (the role's access to the table
  data) and record the limit in `decisions.md`.
- [X] T013 Register the new tests in `src/fluent/tests/suite.now.ts` and run `npm run build`: zero errors.
- [X] T014 **CHECKPOINT deploy**: `npm run deploy` to the dev instance (the owner delegated this; log it in
  `decisions.md`). Then verify read-only with `now-sdk query` and record the results: the dashboard exists with
  a role permission row; the module exists; the record producer, its category, topic and audience criteria
  exist and are active; the two modules and the three new tests are installed. Clears the structural parts of
  V2, V7, V8.
- [ ] T015 **CHECKPOINT decision** [DEFERRED-TO-OWNER for the run itself]: the checkpoint ATF tests and the manual
  smoke (V1 dashboard date window and zero scores; V3 module opens the dashboard; V7 item visible in Employee
  Center) need a browser Client Test Runner and a person. **Unattended variant**: continue into Phase 3 on the
  strength of T014's structural verification, and record in `decisions.md` that V1 to V9 are NOT yet proved and
  which later tasks depend on each. Any failure the owner finds is fixed in a follow-up.
  **Status 2026-12-14:** the checkpoint ATF tests now pass (V4 to V6, V8, V9, and the dashboard role check). Still open
  by hand: V1 (dashboard zero scores and date window), V3 (module opens the dashboard), V7 (item in Employee Center).

**Checkpoint**: skeleton built, deployed and structurally verified. User stories may begin.

---

## Phase 3: User Story 1 - Coordinators see what needs a decision (Priority: P1) 🎯 MVP

**Goal**: a coordinator opens the dashboard and sees the four state scores, the awaiting-decision list, the
upcoming-trips list and the open-international count.

**Independent Test**: as a coordinator with requests in several states, open the dashboard and confirm the
counts and lists match the Travel Requests list, and a listed request opens.

### Tests for User Story 1 ⚠️

- [X] T016 [P] [US1] ATF tests in `src/fluent/tests/dashboard.now.ts` (contracts/dashboard.md "Required tests"):
  - With demo data, as a coordinator, a `recordQuery` for each of the four states returns at least one
    record, and the awaiting-decision query and the 90-day-window query each return at least one record
    (the data behind SC-006, W6 and W7).
  - A coordinator opens a Submitted request from the list's data (`openExistingRecord`).
  - **Depends on T027** (the demo data) to pass when run; write it now, run it after Phase 6 is deployed.

### Implementation for User Story 1

- [X] T017 [US1] Complete `src/fluent/dashboards/coordinator-dashboard.now.ts`: add W1 (Draft), W3 (Approved),
  W4 (Rejected) and W5 (open international trips: `international=true^stateINdraft,submitted`) as
  `single-score` widgets with `showZero: true`, and W6 (awaiting a decision: `list-simple`,
  `state=submitted^ORDERBYdeparture_date`, limit 10, `columns` as ONE comma-separated string: title, artist,
  traveler, destination_city, departure_date), giving W7 the same columns. Lay out the five scores across the
  top and the two lists below on the 48-column grid. Never use bare `ORDERBY`. Shows no passport value,
  justification or cost (FR-017). Depends on T009.
- [X] T018 [US1] Run `npm run build` over `src/fluent/` and `src/server/`: zero errors. Commit `keys.ts`.

**Checkpoint**: after the next deploy, T016 passes and US1's independent test succeeds (manual part deferred).

---

## Phase 4: User Story 2 - Employees request travel from Employee Center (Priority: P1)

**Goal**: a role holder orders "Request Tour Travel" in Employee Center with the same fields and show/hide rules
as the form, and ends up with one Submitted request.

**Independent Test**: as a Traveler user, order the item for each transportation type and confirm a Submitted
request with the right values exists and is visible to the user.

### Tests for User Story 2 ⚠️

- [X] T019 [US2] ATF tests in `src/fluent/tests/catalog-item.now.ts` (contracts/catalog-item.md "Required
  tests"), each fully spelled out (no helpers):
  - orders for each transportation type (flight with class, car rental with size, personal vehicle with
    mileage), each asserting `state=submitted`, `submitted_by` = the user, values as entered
  - an order naming another user as Traveler: Traveler is that user, `submitted_by` is the orderer
  - an order with a cost: the amount is stored
  - rule-breaking orders create no request: Return before Departure; flight with no class; tour leg with no tour
    name; international with no passport date; negative mileage; passport expiring before return; show date
    outside the trip
  - an order with a stale value for a field that doesn't apply is stored blank
  - ~~an order supplying a forged State or Submitted by~~: not testable through the catalog, because the item never maps
    those fields (by design); the insert rules that ignore forged values are covered by feature 001's tests
  Runs after T011 in the same file.

### Implementation for User Story 2

- [X] T020 [US2] Add the remaining variables to `src/fluent/catalog/request-tour-travel.now.ts`, each mapped to
  its field and using the stored choice values: `flight_class` (`Travel Request.flight_class`), `mileage_estimate`
  (`Travel Request.mileage_estimate`, whole number), `tour_name` (`Travel Request.tour_name`), `show_date`
  (`Travel Request.show_date`), `passport_expiration` (`Travel Request.passport_expiration`) and `visa_required`
  (`Travel Request.visa_required`). Depends on T008.
- [X] T021 [P] [US2] Create the five catalog UI policies C1 to C5 in
  `src/fluent/catalog/request-tour-travel-ui-policies.now.ts` (read `cataloguipolicy-api`): each controls only
  its own variables, reverses when its condition is false (`reverseIfFalse`), applies on the catalog item view,
  and is exactly as in data-model.md "Catalog UI policies". Reference the item by its exported variable.
  Depends on T020.
- [X] T022 [US2] Run `npm run build` over `src/fluent/` and `src/server/`: zero errors. Commit `keys.ts`.

**Checkpoint**: after the next deploy, T019 passes (SC-003). The show/hide behavior (V10) is a manual check.

---

## Phase 5: User Story 3 - The right people see the right things (Priority: P2)

**Goal**: only coordinators and admins open the dashboard; only role holders see or order the item; requests
from the item obey every feature 001 rule.

**Independent Test**: as a requester, a coordinator, an app admin and a user with no app role, try both entry
points and confirm each sees only what they should.

### Tests for User Story 3 ⚠️

- [X] T023 [P] [US3] ATF tests in `src/fluent/tests/catalog-item.now.ts` (after T019): a second Traveler user
  cannot see a request created from the item, while the named Traveler can read it but not edit it; a coordinator
  approves a request created from the item and the submitter cannot approve their own; a user with no app role
  is refused (reinforcing T011).
- [X] T024 [P] [US3] Extend `src/fluent/tests/dashboard.now.ts` (after T012): the four-role visibility test covers
  all of coordinator, app admin, Traveler user (denied) and no-role user (denied).

### Implementation for User Story 3

- [X] T025 [US3] Review (no new code expected) that `src/fluent/dashboards/coordinator-dashboard.now.ts` grants
  read only to the coordinator role with no write or share, and that
  `src/fluent/catalog/request-tour-travel.now.ts` uses `availableFor` only (no `roles`). Fix anything found, and
  note the review in `decisions.md`.
- [X] T026 [US3] Run `npm run build`: zero errors.

**Checkpoint**: after the next deploy, T023 and T024 pass (SC-004).

---

## Phase 6: User Story 4 - Demo data shows the dashboard working (Priority: P3)

**Goal**: with demo data every state has requests, so the dashboard shows something at once.

**Independent Test**: after a demo install, each of Draft, Submitted, Approved and Rejected has at least one
request, the awaiting list isn't empty and the 90-day list has entries.

### Implementation for User Story 4

- [X] T027 [US4] Create `src/fluent/demo/demo-requests-states.now.ts`: five `Record()` requests on
  `x_2344505_traveler_request` with `installMethod: 'demo'`, from data-model.md "Demo data" (two Submitted, two
  Approved, one Rejected), using the existing demo users from `src/fluent/demo/demo-users.now.ts` as Traveler and
  submitter. Each sets `submitted_by`, `state_model` (`Now.ref('sttrm_model', 'travel-request-lifecycle')`) and
  `state` itself (business rules don't run at install) and is valid under every rule (tour fields only for
  tour-related purposes; no value the clearing rule would blank). Dates are fixed and illustrative.
  Citations: `Travel Request.state`, `.title`, `.artist`, `.traveler`, `.submitted_by`, `.purpose`,
  `.departure_date`, `.return_date`, `.transportation` (data-model.md).
- [X] T028 [US4] Run `npm run build`: zero errors. Commit `keys.ts`.

**Checkpoint**: after the next deploy, T016's data checks pass (SC-006).

---

## Phase 7: Polish & Cross-Cutting Concerns

- [X] T029 Make sure every new test is registered in `src/fluent/tests/suite.now.ts` (it already imports feature
  001's), then `npm run build`.
- [X] T030 [P] Audit `src/server/` and `src/fluent/`: no log calls with personal data; no hard-coded sys_ids
  except the queried Service Catalog ID (documented in `decisions.md`); no suppression directives; dependency
  versions unchanged; no feature 001 file changed beyond `application-menu.now.ts` and `suite.now.ts`. Fix
  anything found (Principles II, III, V).
- [X] T031 [P] Update `README.md` (what the app now includes) and `CLAUDE.md` (any new SDK or catalog/dashboard
  gotchas found while building: record them as they're learned, not from memory of the docs).
- [X] T032 Final `npm run build` (zero errors) and commit `src/fluent/generated/keys.ts`.
- [X] T033 **Final deploy** to the dev instance (delegated; log in `decisions.md`), then verify read-only with
  `now-sdk query`: demo requests exist in all four states, the item has all 18 variables and 5 policies, the
  dashboard has 7 widgets, and the new tests and suite membership are installed.
- [X] T034 [DEFERRED-TO-OWNER; done 2026-12-14: 48 of 48 active tests passed, 5 inactive] Run the whole "Traveler Regression" suite from the instance UI with the Client Test
  Runner open (needs `sn_atf.runner.enabled`). Every test must pass (quickstart.md §3). Failures are fixed on a
  follow-up branch.
- [ ] T035 [DEFERRED-TO-OWNER] Run the manual smoke checks in quickstart.md §4 (SC-001 to SC-006), including the
  verification-register rows that only a person can clear: V1 (dashboard zero scores and date window), V3 (module
  opens the dashboard), V7 (item found in Employee Center), V10 (per-policy show/hide); and that after a refused order the employee keeps what they typed (spec edge case).
- [X] T036 Finish `decisions.md` (every judgment call, every deploy, every unverified item and what depends on
  it), commit, push, and open the implementation pull request. Do NOT merge it: it is left for the owner's
  review.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: no dependencies.
- **Foundational (Phase 2)**: depends on Setup. **Blocks all stories.** Ends in the checkpoint (T014, T015).
- **US1 (Phase 3)**, **US2 (Phase 4)**: depend on Foundational only; independent of each other.
- **US3 (Phase 5)**: depends on Foundational, plus the item (T008, T020) and dashboard (T009) existing.
- **US4 (Phase 6)**: depends on Foundational (the existing demo users); its data is what US1's tests (T016) read.
- **Polish (Phase 7)**: depends on the stories you ship.

### Shared files (run tasks in order, never in parallel)

| File | Tasks, in order |
|---|---|
| `src/fluent/dashboards/coordinator-dashboard.now.ts` | T009 → T017 |
| `src/fluent/catalog/request-tour-travel.now.ts` | T008 → T020 |
| `src/fluent/tests/catalog-item.now.ts` | T011 → T019 → T023 |
| `src/fluent/tests/dashboard.now.ts` | T012 → T016 → T024 |
| `src/fluent/navigation/application-menu.now.ts` | T010 only (feature 001 file; edit, don't recreate) |
| `src/fluent/tests/suite.now.ts` | T013 → T029 |

### Within each story

Write the tests, then the implementation, then build.

## Parallel Opportunities

- **Phase 2**: T004, T005, T006, T007 and T009 run together; T011 and T012 run together once the file names
  are fixed.
- **US1 and US2** can proceed in parallel after the checkpoint.
- **US3**: T023 and T024 run together.
- **Polish**: T030 and T031 run together.

### Parallel Example: Foundational skeleton

```text
Task: "Traveler users criteria in src/fluent/catalog/traveler-user-criteria.now.ts"      (T004)
Task: "Category and topic in src/fluent/catalog/catalog-taxonomy.now.ts"                  (T005)
Task: "prepareOrder in src/server/catalog/prepare-order.ts"                               (T006)
Task: "submitCreatedRequest in src/server/catalog/submit-created-request.ts"              (T007)
Task: "Skeleton dashboard in src/fluent/dashboards/coordinator-dashboard.now.ts"          (T009)
```

---

## Implementation Strategy

### MVP first

1. Setup, then Foundational through the checkpoint.
2. US1 (the dashboard) and US2 (the item), both P1, in either order.
3. **Stop and validate**: build, deploy (delegated), structural verification. The ATF run and manual smoke wait
   for the owner.

### Incremental delivery

4. US3: access tests and review.
5. US4: demo data so everything is visible.
6. Polish: suite, audit, docs, final deploy, PR.

### Unattended run (owner away)

- Each judgment call is a row in `decisions.md`, with how to revisit it.
- Nothing that needs a browser runner is run. Those tasks stay open and visible.
- The implementation PR stays open for the owner's review.

## Notes

- Verification register rows V1 to V10 are in research.md R11. At the end of an unattended run, V4, V5, V6, V8,
  V9 and V10 are **written but unproved**, and V1, V3, V7 need a person; only the structural parts of V2, V7
  and V8 are checked.
- Never delete a Fluent definition to "undo" a task without the owner's confirmation (constitution Principle II).
