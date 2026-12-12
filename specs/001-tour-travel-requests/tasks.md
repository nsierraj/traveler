---

description: "Task list for 001-tour-travel-requests"
---

# Tasks: Tour Travel Requests

**Input**: Design documents from `/specs/001-tour-travel-requests/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ (access-control, lifecycle,
form-behavior), quickstart.md

**Tests**: Included. Constitution Principle V requires ATF coverage for every ACL, every enforcing
business rule and every privacy path, and each contract has a "Required tests" table. ATF tests are
Fluent metadata that run on the instance:
- Write each story's tests before its implementation.
- They can only *run* after a deploy, and deploys happen only when the project owner asks
  (Principle V).

**Organization**: Tasks are grouped by user story, in the spec's priority order:
US1 (P1) → US2 (P1) → US4 (P1) → US3 (P2) → US5 (P3).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: The user story the task belongs to (US1–US5)

## Conventions for every task

- **Fluent definitions** live in `src/fluent/**`. Every record gets `$id: Now.ID['kebab-key']`.
  - Never invent sys_ids.
  - Reference same-app records through their exported variables.
  - Import Fluent APIs from `@servicenow/sdk/core`. Don't import `Now` or the data helpers; they're
    global.
- **Server logic** is TypeScript modules in `src/server/**`. Import Glide APIs explicitly from
  `@servicenow/glide`. `Now.include` is used only for string-only fields: State Model `conditionScript`.
- **Before using an unfamiliar API**, read it with `npx @servicenow/sdk explain <topic>-api --format=raw`.
  Never guess property names.
- **Never change** dependency versions in `package.json` or the scope in `now.config.json`.
- **Personal data** (`traveler`, `submitted_by`, `passport_expiration`) never goes into `gs.info`/`gs.log`
  output or error-message text.
- **ATF tests** create and impersonate their own users with the needed app role (`atf.server.createUser`).
  They never use existing users and never set `enforceSecurity: false` (`atf-guide`).
- **Build after each phase**: run `npm run build`; it must pass with zero errors. Commit
  `src/fluent/generated/keys.ts` with the change.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: create the missing `src/` scaffolding (research.md R14).

- [X] T001 Run `npx @servicenow/sdk init --help` and read the options for applying a template to an
  existing app.
  - Then create `src/fluent/tsconfig.json`, `src/fluent/index.now.ts`, `src/server/tsconfig.json` and the
    empty folders listed in plan.md "Source Code".
  - Use the template if it can apply to this app without overwriting `package.json` or `now.config.json`;
    otherwise create the files by hand, following `developing-apps-guide`.
- [X] T002 Run `npm run types` to fetch the instance type definitions into `@types/servicenow/` (this
  backs the `#now:*` import alias in `package.json`). Add `@types/servicenow/` to `.gitignore`: the
  files are generated from the instance, so they aren't committed.
- [X] T003 Run `npm run build` on the empty scaffold and confirm it passes. Commit the generated
  `src/fluent/generated/keys.ts` if one was produced.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: the table, roles, ACLs, form, navigation, submitter identity and the State Model. Every
story depends on these.

**⚠️ CRITICAL**: no user story work can begin until this phase is complete.

- [X] T004 [P] Define the three roles in `src/fluent/roles/roles.now.ts`, per contracts/access-control.md
  "Roles":
  - `x_2344505_traveler.user`
  - `x_2344505_traveler.coordinator`, with `containsRoles: [user]`
  - `x_2344505_traveler.admin`, with `containsRoles: [coordinator]`

  Give each role a description using the spec's name (FR-017): "Traveler user", "Tour coordinator",
  "App admin". Export each role.
- [X] T005 [P] Define the `x_2344505_traveler_request` table in
  `src/fluent/tables/travel-request.now.ts`.
  - Name: `x_2344505_traveler_request`. The exported variable has the same name. Label "Travel
    Request".
  - Table settings: `audit: true`, `allowWebServiceAccess: true`, display `title`.
  - Add every column with the type, label, max length, mandatory flag, default and choices exactly
    as defined in data-model.md. Each field is listed by its data-model.md name:
    - Travel Request.title
    - Travel Request.state: default `draft`, read-only
    - Travel Request.artist
    - Travel Request.traveler: default current user
    - Travel Request.submitted_by: read-only
    - Travel Request.purpose
    - Travel Request.tour_name
    - Travel Request.show_date
    - Travel Request.destination_city
    - Travel Request.departure_date
    - Travel Request.return_date
    - Travel Request.transportation
    - Travel Request.flight_class
    - Travel Request.rental_car_size
    - Travel Request.mileage_estimate: no column `min`; the ≥ 0 rule (V3b) is enforced in T031
    - Travel Request.international: default false
    - Travel Request.passport_expiration
    - Travel Request.visa_required: default false
    - Travel Request.business_justification
    - Travel Request.estimated_cost: `GenericColumn({ columnType: 'currency' })`, research.md R4
    - Travel Request.state_model: reference to `sttrm_model`
  - Choice stored values come from data-model.md "Choice values".
- [X] T006 Run `npm run build` (the `package.json` build script) against `src/fluent/tables/travel-request.now.ts`.
  - Confirm the table compiles and that `Travel Request.estimated_cost` builds as a `currency` column
    (research.md R4 risk).
  - **If the currency type is rejected, STOP.** Report it to the project owner; the fallback changes
    the spec.
- [X] T007 Create ACLs A1–A8 for `x_2344505_traveler_request` exactly as in contracts/access-control.md,
  in `src/fluent/acls/travel-request-acls.now.ts`.
  - A1–A6 are record ACLs.
  - A7 and A8 are field-level write ACLs, `admin` only, on data-model.md Travel Request.submitted_by
    and Travel Request.state_model.
  - Use role variables from T004.
  - Use the dynamic current-user condition for "me" (`submitted_by` and `traveler`, per data-model.md
    Travel Request.submitted_by and Travel Request.traveler).
  - Use stored state values `draft` and `rejected` for A4.
  - Depends on T004 and T005.
- [X] T008 [P] Create the default-view form in `src/fluent/forms/travel-request-form.now.ts`.
  - Four sections (Trip Basics, Travel Details, International Travel, Justification), with fields in
    the order given in contracts/form-behavior.md "Form layout".
  - Exclude `state_model`.
  - Add the activity (history) formatter below the Justification section (FR-008;
    contracts/form-behavior.md).
  - Read `form-api`, `form-layout-guide` and `form-formatters-guide` first.
  - Depends on T005.
- [X] T009 [P] Create the **Tour Travel** application menu in
  `src/fluent/navigation/application-menu.now.ts`.
  - Available to `x_2344505_traveler.user`.
  - One list module, **Travel Requests**, on `x_2344505_traveler_request`, sorted by
    `departure_date` ascending (contracts/form-behavior.md "Navigation").
  - Read `applicationmenu-api` first.
  - Depends on T004 and T005.
- [X] T010 [P] Implement `setInsertDefaults(current)` in `src/server/travel-request/set-insert-defaults.ts`.
  On insert, it overwrites any supplied value (research.md R10; data-model.md "Set on every insert"):
  - sets data-model.md Travel Request.submitted_by to `gs.getUserID()`
  - sets data-model.md Travel Request.state to `draft` (FR-004)
- [X] T011 Register the `before`/`insert` business rule "Set defaults on insert" (order 50), which uses
  `setInsertDefaults`, in `src/fluent/business-rules/travel-request-rules.now.ts`. Depends on T010.
- [X] T012 [P] Write the two State Model condition scripts, used by four transitions, in
  `src/fluent/state-models/conditions/`.
  Each returns a boolean and calls no `gs.add*Message`, per data-model.md "State transitions":
  - `can-submit.js`: `submitted_by` is the current user, or the user has
    `x_2344505_traveler.admin`. Used for both draft→submitted and rejected→submitted.
  - `can-decide.js`: the user has `x_2344505_traveler.coordinator`. Used for both submitted→approved
    and submitted→rejected.

  Read `state-model-guide` and `statemodel-api` first for the script contract.
- [X] T013 Define the State Model in `src/fluent/state-models/travel-request-lifecycle.now.ts`. Export it.
  - Model: `StateModel` on `x_2344505_traveler_request`, with `stateField: 'state'`.
  - States: `draft` (initial), `submitted`, `approved`, `rejected`. Values match data-model.md Travel
    Request.state choices.
  - Transitions: draft→submitted, rejected→submitted, submitted→approved, submitted→rejected. Each is
    gated by `Now.include` of T012's scripts.
  - In the same file, add the `CrossScopePrivilege` records listed in contracts/lifecycle.md "State
    model".
  - Depends on T005 and T012.
- [X] T014 [P] Implement `assignModel(current)` in `src/server/state-model/assign-model.ts` (research.md
  R6 step 4). It looks up the active `sttrm_model` for this table and always sets `state_model`
  (data-model.md Travel Request.state_model), overwriting any supplied value.
- [X] T015 [P] Implement `enforceTransition(current, previous)` in
  `src/server/state-model/enforce-transition.ts`, following the generic `evaluateTransition` pattern in
  `state-model-guide` "Enforcing transitions at runtime":
  - Import `global.STTRMModel` through `@servicenow/glide/global`.
  - Add no gate-specific logic.
  - On a blocked transition, add an error message and abort.
- [X] T016 Register two business rules in `src/fluent/business-rules/travel-request-rules.now.ts`:
  - "Assign state model": `before`/`insert`, order 60, uses `assignModel`.
  - "Enforce state transitions": `before`/`update`, order 1000, condition "state changes", uses
    `enforceTransition`.

  Depends on T011, T013, T014 and T015.
- [X] T017 Run `npm run build` (the `package.json` build script) over `src/fluent/` and `src/server/`. It must pass with zero errors. Commit `keys.ts`.

**Checkpoint**: the table, roles, ACLs, form, menu, submitter identity and State Model are built.
User stories can begin.

---

## Phase 3: User Story 1 - Submit a travel request (Priority: P1) 🎯 MVP

**Goal**: an app user creates a request on a form that shows only the applicable fields, then
submits it (Draft → Submitted).

**Independent Test**: as a `user`, create and submit one request per transportation type. Each saved
request holds only the applicable fields and is in the Submitted state.

### Tests for User Story 1 ⚠️

> Write these first. They run after the next owner-approved deploy.

- [X] T018 [P] [US1] ATF tests for UI policies P1–P5 in `src/fluent/tests/form-behavior.now.ts`.
  - Cover contracts/form-behavior.md "Required tests", rows 1–3 (Transportation including empty,
    International toggle, Purpose toggle).
  - Use `atf.form` steps, as an impersonated `user`.
- [X] T019 [P] [US1] ATF tests in `src/fluent/tests/lifecycle.now.ts`. Click the real button
  (`atf.form` UI-action step), per contracts/lifecycle.md:
  - "A new request is created → `state_model` populated".
  - "The submitter submits a valid draft → Submitted".
- [X] T020 [US1] ATF test in `src/fluent/tests/form-behavior.now.ts`: a new request defaults
  Traveler to the impersonated user, and State to Draft (spec US1 scenario 7). Runs after T018 in the
  same file.

### Implementation for User Story 1

- [X] T021 [P] [US1] Create UI policies P1–P5 in `src/fluent/ui-policies/travel-request-ui-policies.now.ts`,
  exactly as in contracts/form-behavior.md "UI policies".
  - Each policy controls only its own fields, with reverse-if-false and on-load.
  - Fields: data-model.md Travel Request.flight_class, .rental_car_size, .mileage_estimate,
    .passport_expiration, .visa_required, .tour_name and .show_date.
  - Read `uipolicy-api` and `ui-policy-guide` first.
- [X] T022 [P] [US1] Implement `submitRequest(current)` in `src/server/ui-actions/submit.ts`.
  - It sets `state` to `submitted`, updates the record and adds the info message "Travel request
    submitted." (contracts/lifecycle.md "UI actions").
  - If the update is blocked, leave the record as it is.
- [X] T023 [US1] Create the **Submit** UI action in `src/fluent/ui-actions/travel-request-actions.now.ts`.
  - Form button on `x_2344505_traveler_request`, using `submitRequest`.
  - Condition: state is draft or rejected, AND (`submitted_by` is the current user OR the user has
    `x_2344505_traveler.admin`).
  - Read `uiaction-api` and `ui-action-guide` first.
  - Depends on T022.
- [X] T024 [US1] Run `npm run build` (the `package.json` build script) over `src/fluent/` and `src/server/`. It must pass. Commit `keys.ts`.

**Checkpoint**: after an owner-approved deploy, T018–T020 pass and US1's independent test succeeds.

---

## Phase 4: User Story 2 - Invalid requests are refused on save (Priority: P1)

**Goal**: rule-breaking saves are refused with specific messages, and stale values are cleared.

**Independent Test**: try each invalid save through the form and through a non-form path. Each is
refused with its message. Stale detail values are cleared on a valid save.

### Tests for User Story 2 ⚠️

- [X] T025 [P] [US2] ATF tests for business-rule validation in `src/fluent/tests/validation.now.ts`.
  Use `atf.server.recordInsert`/`recordUpdate` with `assert: 'record_not_inserted'`/`'record_not_updated'`
  as an impersonated `user`. Cover:
  - V1 (return before departure)
  - V2b (show date outside the trip)
  - V3b (negative mileage estimate)
  - V4b (passport expires before return)
  - the passing edge cases in data-model.md "Validation rules": equal departure/return, passport
    expiring on the return date, show date on either end date
- [X] T026 [US2] ATF tests for data policies D1–D5 in `src/fluent/tests/validation.now.ts`
  (contracts/form-behavior.md "Required tests", the REST rows).
  - **First, determine which non-form path enforces data policies** without committing credentials:
    - try `atf.server.recordInsert` with security enforced
    - `atf.rest.sendRestRequest` needs a `sys_auth_profile_basic`. Never commit a password to this
      public repo.
  - If neither works, **STOP and report to the project owner** instead of weakening the test.
  - *Status*: written with server inserts as the impersonated user (no credentials involved). Whether server
    inserts actually trigger data policies is only known after the first owner-approved run; if they don't,
    the REST alternative needs a stored login profile, so stop and ask the owner then.
  - *Result (first run, 2026-12-11)*: confirmed. Server inserts do NOT trigger data policies. Per the
    owner (2026-12-12), V2a, V3 and V4a are now also enforced in `validateTravelRequest` (T031), so the
    tests prove the rules on every path, and no credentials are needed. Data policies stay for forms,
    REST and imports.
  - Runs after T025 in the same file.
- [X] T027 [US2] ATF test for clearing (FR-013) in `src/fluent/tests/validation.now.ts`: save Flight with a
  class, switch to Car Rental with a size and save; Flight class is empty. Also cover clearing for
  International = false and for a non-tour Purpose. Runs after T026.
- [X] T028 [P] [US2] ATF test in `src/fluent/tests/lifecycle.now.ts`: "The submitter submits an invalid
  draft → refused, state stays Draft" (contracts/lifecycle.md). Runs after T019 in the same file.

### Implementation for User Story 2

- [X] T029 [P] [US2] Create data policies D1–D5 in `src/fluent/data-policies/travel-request-data-policies.now.ts`,
  exactly as in contracts/form-behavior.md "Data policies".
  - Mandatory fields: data-model.md Travel Request.flight_class, .rental_car_size, .mileage_estimate,
    .passport_expiration, .tour_name and .show_date.
  - Use stored choice values in the conditions.
  - Read `datapolicy-api` and `data-policy-guide` first.
- [X] T030 [P] [US2] Implement `clearInapplicableFields(current)` in
  `src/server/travel-request/clear-inapplicable-fields.ts`, per the data-model.md "Clearing" table.
  - Fields: Travel Request.flight_class, .rental_car_size, .mileage_estimate, .passport_expiration,
    .visa_required, .tour_name and .show_date.
  - The rule depends on Travel Request.transportation, .international and .purpose.
- [X] T031 [P] [US2] Implement `validateTravelRequest(current)` in
  `src/server/travel-request/validate-travel-request.ts`.
  - Rules V1, V2b, V3b and V4b from data-model.md "Validation rules", on Travel Request.departure_date,
    .return_date, .show_date, .passport_expiration, .mileage_estimate, .purpose and .international.
  - Compare dates as `GlideDate` (research.md R5).
  - On the first failure, call `gs.addErrorMessage` with the exact message from data-model.md, then
    `current.setAbortAction(true)`.
  - Messages contain no personal data.
- [X] T032 [US2] Register two `before`/`insert`+`update` business rules in
  `src/fluent/business-rules/travel-request-rules.now.ts`:
  - "Clear inapplicable fields", order 100, uses `clearInapplicableFields`.
  - "Validate travel request", order 200, uses `validateTravelRequest`.

  Clearing runs before validation (research.md R9). Depends on T030 and T031.
- [X] T033 [US2] Run `npm run build` (the `package.json` build script) over `src/fluent/` and `src/server/`. It must pass. Commit `keys.ts`.

**Checkpoint**: after an owner-approved deploy, T025–T028 pass. US1 and US2 both work independently.

---

## Phase 5: User Story 4 - Requesters see only their own requests (Priority: P1)

**Goal**: privacy by default. Users see only requests they submitted or travel on, and edit only
their own while Draft or Rejected.

**Independent Test**: two `user` accounts each create a request. Neither can see or open the other's.
A Traveler who didn't submit can read but not edit.

### Tests for User Story 4 ⚠️

- [X] T034 [P] [US4] ATF tests in `src/fluent/tests/access-control.now.ts` for every row of
  contracts/access-control.md "Required tests":
  - cross-user visibility
  - Traveler read-only
  - edit allowed in Draft and Rejected
  - edit refused in Submitted and Approved
  - a user with no role
  - coordinator read-all with no direct edit
  - admin full access
  - non-admin delete refused
  - REST/server insert with a spoofed `submitted_by` comes back as the caller
  - a submitter changing `submitted_by` or blanking `state_model` on their own Draft is refused (A7,
    A8)
  - a Traveler with no app role can't see the request until given `user`

  Each test creates its own users.
- [X] T035 [P] [US4] ATF list test in `src/fluent/tests/form-behavior.now.ts`: "Open Tour Travel › Travel
  Requests as a user → only the user's own requests are listed" (contracts/form-behavior.md). Use
  `atf.list` steps. Runs after T020 in the same file.

### Implementation for User Story 4

- [X] T036 [US4] Create the compound Security Attribute ("has role `x_2344505_traveler.coordinator`") and
  the Security Data Filter in `src/fluent/security/travel-request-data-filter.now.ts`.
  - Data filter: mode `unless`, filter "`submitted_by` is me OR `traveler` is me" (data-model.md Travel
    Request.submitted_by, Travel Request.traveler).
  - Use `Record()` on `sys_security_attribute` and `sys_security_data_filter`, as in `security-guide`.
  - *Superseded 2026-12-12*: the first ATF run showed users could not find their own requests, and the
    filter was the suspect. The owner confirmed removing both records; the file was deleted and the build
    ships delete records for them. Privacy now rests on the record and field ACLs alone (A1–A13).
  - Use the dynamic "Me" condition, not a hard-coded sys_id.
- [X] T037 [US4] Run `npm run build` (the `package.json` build script) over `src/fluent/` and `src/server/`. It must pass. Commit `keys.ts`.

**Checkpoint**: after an owner-approved deploy, T034–T035 pass (SC-003).

---

## Phase 6: User Story 3 - Coordinators review and decide (Priority: P2)

**Goal**: coordinators see all requests, approve or reject Submitted ones, and submitters can
resubmit Rejected ones.

**Independent Test**: as a coordinator, approve one Submitted request and reject another. Draft →
Approved is refused. A non-coordinator can't approve.

### Tests for User Story 3 ⚠️

- [X] T038 [US3] ATF tests in `src/fluent/tests/lifecycle.now.ts` for the remaining rows of
  contracts/lifecycle.md "Required tests":
  - A coordinator approves → Approved. Click the button.
  - A coordinator rejects, then the submitter edits and resubmits → Rejected → Submitted. Click the
    buttons.
  - Draft → Approved is not offered: no Approve/Reject button on a Draft, and State is read-only. (A secure
    update can't change the read-only State field at all, so the state model's refusal of illegal jumps can't be
    exercised by an ATF update step; it is covered by the manual smoke check.)
  - The submitter approving their own request is refused.
  - Another `user` submitting someone else's draft is refused.
  - A field change on a submitted request appears in the audit history, and a coordinator can see it
    in the form's history.
  - Creating a request with State = approved saves it as Draft.

  The "refused" cases attempt the change directly (server/REST step), not through the button. Runs
  after T028 in the same file.
  - *Status*: the audit test checks that an audit entry exists (`sys_audit`). Whether the form's activity
    panel actually shows the change to a coordinator can't be asserted with an ATF step, so it's a manual
    smoke check (T050).

### Implementation for User Story 3

- [X] T039 [P] [US3] Implement `approveRequest(current)` in `src/server/ui-actions/approve.ts` and
  `rejectRequest(current)` in `src/server/ui-actions/reject.ts`.
  - They set `state` to `approved` or `rejected` (data-model.md Travel Request.state) and update the
    record.
  - Messages: "Travel request approved." and "Travel request rejected."
- [X] T040 [US3] Add the **Approve** and **Reject** UI actions to
  `src/fluent/ui-actions/travel-request-actions.now.ts`.
  - Form buttons, using T039's functions.
  - Condition: state is submitted AND the user has `x_2344505_traveler.coordinator`.
  - If T038's button-click tests show the buttons don't appear for coordinators (who have no record
    write ACL), apply the research.md R7 fallback: in `src/fluent/acls/travel-request-acls.now.ts`,
    add a coordinator write ACL on the `state` field only, when `state` is submitted.
  - Depends on T023 (same file) and T039.
- [X] T041 [US3] Run `npm run build` (the `package.json` build script) over `src/fluent/` and `src/server/`. It must pass. Commit `keys.ts`.

**Checkpoint**: after an owner-approved deploy, T038 passes (SC-004).

---

## Phase 7: User Story 5 - Demo data on install (Priority: P3)

**Goal**: seven valid demo requests and three made-up demo users install with demo data.

**Independent Test**: after a demo install, the seven requests are present, complete and valid,
with `submitted_by` and `state_model` populated.

### Implementation for User Story 5

- [X] T042 [P] [US5] Create the three demo users in `src/fluent/demo/demo-users.now.ts`. All use `Record()`
  with `$meta: { installMethod: 'demo' }`.
  - Three made-up `sys_user` records, one per act: Querystring, The Rollbacks, Major Outage. Emails
    use `example.com`.
  - A `sys_user_has_role` record for each, granting `x_2344505_traveler.user` (research.md R12).
  - Export each user.
- [X] T043 [US5] Create the seven demo requests from spec.md User Story 5 in
  `src/fluent/demo/demo-requests.now.ts`.
  - Each is a `Record()` on `x_2344505_traveler_request` with `installMethod: 'demo'`.
  - Follow the data-model.md "Demo records" rules:
    - `traveler` and `submitted_by` are the act's exported demo user.
    - `state_model` is the exported StateModel from T013.
    - `state` is `draft`.
    - Every value satisfies V1–V4: fixed 2027 dates, Tour name and Show date only for tour purposes,
      passport dates only for international trips.
    - Leave empty any field the clearing rule would blank.
  - Depends on T013 and T042.
- [X] T044 [US5] Run `npm run build` (the `package.json` build script) over `src/fluent/demo/`. It must pass. Commit `keys.ts`.
- [X] T045 [US5] After an owner-approved deploy, run
  `npx @servicenow/sdk query x_2344505_traveler_request -q 'submitted_by.emailENDSWITH@example.com' -f artist,destination_city,submitted_by,state_model -o json`.
  - Confirm 7 records, each with `submitted_by` and `state_model` populated (quickstart.md §2, SC-006).
  - Output stays local; don't commit it.

**Checkpoint**: all user stories are complete.

---

## Phase 8: Polish & Cross-Cutting Concerns

- [X] T046 Create the ATF suite "Traveler Regression" in `src/fluent/tests/suite.now.ts`. It includes
  every test from `access-control.now.ts`, `lifecycle.now.ts`, `validation.now.ts` and
  `form-behavior.now.ts`. Read `testsuite-api` first.
- [X] T047 [P] Audit `src/server/` and `src/fluent/`:
  - No personal data in log calls or messages.
  - No hard-coded sys_ids.
  - Every `// @fluent-ignore`, `@ts-expect-error` or `@ts-ignore` has a justification comment.
  - No change to dependency versions.

  Fix anything found (constitution Principles II, III and V).
- [X] T048 Run `npm run build` (the `package.json` build script; zero errors) and commit `src/fluent/generated/keys.ts`.
- [X] T049 **With explicit project-owner approval only**:
  - Run `npm run deploy`.
  - Run `npx @servicenow/sdk cicd testsuite --help`, then run the suite:
    `npx @servicenow/sdk cicd testsuite run --test-suite-name "Traveler Regression" -o json`.
  - Every test must pass (quickstart.md §3).
  - *Status (2026-12-11)*: deploy done with the owner's approval; install succeeded, and 7 demo requests (all
    with `submitted_by`, `state_model` and Traveler set), 31 tests, 1 suite, 8 ACLs, 5 UI policies,
    5 data policies, 4 transitions and 5 business rules are on the dev instance. **The suite has not run**:
    the instance has ATF off (`sn_atf.schedule.enabled` and `sn_atf.runner.enabled` are `false`), so the CI
    run is refused. The owner chose not to have those instance settings changed. They will run the suite from
    the instance UI with the Client Test Runner open and share results, then tick this task.
  - *Result (2026-12-12)*: run from the instance UI after three fix rounds. Passing: 4 → 18 → 30 → **31 of 31**.
    Fixes along the way: field-level `*` ACLs, removal of the row filter, required-when rules also enforced in
    the validation rule, real UI action references in click steps, and a corrected skip-state test.
- [X] T050 Run the manual smoke checks in quickstart.md §4 (SC-001 to SC-006) and record the results in
  the PR description.
  - *Result (2026-12-12)*: run by the owner at the instance; all checks passed, including granting the user role
    to a named Traveler, a manual illegal state change, and the form's Activity panel (FR-008).
- [X] T051 [P] Update the README status line in `README.md` and the scaffold note in `CLAUDE.md` now that
  `src/` exists.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: no dependencies.
- **Foundational (Phase 2)**: depends on Setup. **Blocks all stories.**
- **US1 (Phase 3)** and **US2 (Phase 4)**: depend on Foundational only.
- **US4 (Phase 5)**: depends on Foundational only. The ACLs are already in Phase 2; this phase adds
  the data filter and its tests.
- **US3 (Phase 6)**: depends on Foundational and on T023, because the Approve and Reject buttons go in
  the same UI-actions file as Submit. Its tests use Submit to reach the Submitted state.
- **US5 (Phase 7)**: depends on Foundational (T013 StateModel export). It's independent of the other
  stories.
- **Polish (Phase 8)**: depends on all the stories you've chosen to ship.

### Shared files (run tasks in order, never in parallel)

| File | Tasks, in order |
|---|---|
| `src/fluent/business-rules/travel-request-rules.now.ts` | T011 → T016 → T032 |
| `src/fluent/ui-actions/travel-request-actions.now.ts` | T023 → T040 |
| `src/fluent/tests/lifecycle.now.ts` | T019 → T028 → T038 |
| `src/fluent/tests/form-behavior.now.ts` | T018 → T020 → T035 |
| `src/fluent/tests/validation.now.ts` | T025 → T026 → T027 |

### Within each story

Write the tests, then the server modules ([P]), then the Fluent registrations, then build.

## Parallel Opportunities

- **Phase 2**:
  - T004, T005, T010, T012, T014 and T015 run together.
  - Once T005 is done: T008 and T009 run together.
- **US1**: T018, T019, T021 and T022 run together.
- **US2**: T025, T028, T029, T030 and T031 run together.
- **US4**: T034 runs alongside T036.
- **US3**: T039 runs alongside T038.
- **US5**: T042 can start as soon as Phase 2 is done, in parallel with any other story.

### Parallel Example: User Story 2

```text
Task: "ATF validation tests V1/V2b/V4b in src/fluent/tests/validation.now.ts"           (T025)
Task: "Data policies D1–D5 in src/fluent/data-policies/travel-request-data-policies.now.ts" (T029)
Task: "clearInapplicableFields in src/server/travel-request/clear-inapplicable-fields.ts"  (T030)
Task: "validateTravelRequest in src/server/travel-request/validate-travel-request.ts"      (T031)
```

---

## Implementation Strategy

### MVP first (US1 + US2 + US4, all P1)

1. Phase 1 Setup, then Phase 2 Foundational. Stop at T006 if the currency type fails.
2. US1: submitting works.
3. US2: bad data is refused.
4. US4: privacy is verified.

   Principle III (privacy) is non-negotiable, so the MVP isn't shippable without US4's verification,
   even though the ACLs exist from Phase 2.
5. **Stop and validate**: build, then with the owner's go-ahead deploy and run the tests so far.

### Incremental delivery

6. US3: coordinators approve and reject.
7. US5: demo data.
8. Polish: suite, audit, full test run, smoke checks.

Each phase ends with a passing build, and can be a commit or PR on its own.

## Notes

- **Deploys**: tasks marked "owner-approved deploy" must not run `npm run deploy` without an explicit
  go-ahead.
- **Deletions**: never delete a Fluent definition to "undo" a task without confirming with the
  project owner (Principle II).
