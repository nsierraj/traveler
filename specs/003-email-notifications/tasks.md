---

description: "Task list for 003-email-notifications"
---

# Tasks: Travel Request Email Notifications

**Input**: Design documents from `/specs/003-email-notifications/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ (notifications, daily-checks),
quickstart.md

**Tests**: Included. Constitution Principle V requires ATF coverage for every enforcing rule and privacy path.
Write each story's tests before its implementation.

**Organization**: by user story, in spec priority order: US1 (P1, decisions) → US2 (P1, needs review) →
US3 (P2, reminder) → US4 (P2, escalation) → US5 (P3, preferences).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: US1–US5
- **[OWNER]**: needs the project owner: an approval, or a person at the instance

## Conventions for every task

- Fluent definitions live in `src/fluent/**`, each with `$id: Now.ID['static-kebab-key']`. No helper
  functions, shorthand properties or dynamic keys in `.now.ts` files.
- Write `\${field}` in template literals. Avoid apostrophes in string literals.
- Server logic is TypeScript in `src/server/**` with explicit `@servicenow/glide` imports, and calls only
  methods declared there.
- Read the API before using it: `npx @servicenow/sdk explain <topic> --format=raw`. Anything taken from an SDK
  example is unverified until a test proves it.
- No recipient address or request value goes into a log or message. No instance address goes into source.
- Never delete a Fluent definition, and never change pinned dependency versions.
- `npm run build` passes with zero errors after each phase, and `src/fluent/generated/keys.ts` is kept.
- Commit, deploy and open a pull request only when the owner asks.
- **Content check** (SC-004, FR-010): use an international request with a distinctive justification,
  passport date `2033-11-23` and cost `48213.57`. After the step that T016 proves waits for emails, read
  every `sys_email` row whose `instance` is that request. Assert that the expected rows exist, each subject
  is a fixed text from `contracts/notifications.md`, and each body contains the request sys_id. No `body` or
  `body_text` may contain the justification, the passport date (stored or `getDisplayValue` form) or the
  cost (`48213.57` or `48,213.57`).
- **Recipient check** (SC-005, constitution V): create an unrelated user with an email address. For each
  notification under test, `recipients`, `copied` and `blind_copied` together hold exactly the expected
  addresses, and the unrelated user appears in no row.
- For a request whose traveler is not the signed-in user, insert it with the signed-in user as traveler, then
  `recordUpdate` the traveler while it is Draft, then check the stored values (see `decisions.md`). ATF Record
  Insert refuses the international one-step version.
- Add each new email test to both suites in `src/fluent/tests/suite.now.ts`: "Traveler Regression" and
  "Traveler Email Notifications".
- Both checks are in the `TravelerMailChecks` Script Include (`src/fluent/script-includes/mail-checks.js`):
  `check(title, { subject, to, times, team, unrelated })` and `count(title, subject)`.

---

## Phase 1: Setup

- [X] T001 Confirm the baseline on branch `003-email-notifications`: `npm run build` passes and
  `@types/servicenow/` exists (run `npm run types` if missing).
- [X] T002 Create `specs/003-email-notifications/decisions.md` with columns Date | Decision | Why | How to
  revisit.
- [X] T003 Query the instance read-only and record in `decisions.md`: no `sys_user_group` named
  "Tour Coordinators", no `sys_notification_category` named "Traveler", and no `sysevent_register` record for
  `x_2344505_traveler.trip.reminder` or `x_2344505_traveler.review.overdue`. Also record who holds
  `x_2344505_traveler.coordinator` directly (FR-018 expects nobody; planning found none). Also look up which
  value of the `sys_user.notification` field means notifications are disabled (used by T014).

---

## Phase 2: Foundational + checkpoint

**Purpose**: the shared pieces, plus one notification of each kind, to prove the risky behaviors
(research.md "To prove at the checkpoint") before the stories are built.

**⚠️ CRITICAL**: no story work starts until T016 is done.

- [X] T004 [P] Add the columns in `src/fluent/tables/travel-request.now.ts`, per `data-model.md`
  `Travel Request.reminder_sent_for` and `data-model.md` `Travel Request.escalation_sent`. Do not add them to
  the form, data policies or catalog item.
- [X] T005 Create `src/server/notifications/reset-markers.ts` and add the before-update rule
  **Travel Request: Reset notification markers** (order 70, `filterCondition: 'stateCHANGESTOsubmitted^EQ'`)
  to `src/fluent/business-rules/travel-request-rules.now.ts`. It resets
  `data-model.md` `Travel Request.reminder_sent_for` and `data-model.md` `Travel Request.escalation_sent`.
- [X] T006 [P] Create `src/fluent/groups/tour-coordinators.now.ts`: `Record()` for `sys_user_group`
  "Tour Coordinators" (exported) and `Record()` for `sys_group_has_role` with
  `Now.ref('sys_user_role', { name: 'x_2344505_traveler.coordinator' })`. No members.
- [X] T007 [P] Create `src/fluent/notifications/request-link.mail.js`, a mail script that prints a link to
  `current` built from `gs.getProperty('glide.servlet.uri')`.
- [X] T008 Create `src/fluent/notifications/travel-request-notifications.now.ts` with the "Traveler"
  `sys_notification_category` record and the `sys_script_email` record (`Now.include` of T007).
- [X] T009 [P] Create `src/fluent/events/notification-events.now.ts`: two `sysevent_register` records, with
  `suffix` `trip.reminder` and `review.overdue` and the full `event_name`, table
  `x_2344505_traveler_request` (`explain registering-events-guide`).
- [X] T010 In `src/fluent/notifications/travel-request-notifications.now.ts`, add **Needs review** and
  **Trip reminder** exactly as in `contracts/notifications.md`. Needs review: `generationType: 'engine'`,
  `onRecordUpdate: true`, `condition: 'stateCHANGESTOsubmitted^EQ'`, `mandatory: true`,
  `forceDelivery: true`, `sendToCreator: true`, recipients the group from T006. Trip reminder:
  `generationType: 'event'`, `recipientFields: ['traveler']`.
- [X] T011 Create `src/server/notifications/daily-checks.ts` exporting `runDailyChecks(today: string)` (no
  checks yet) and `runScheduledDailyChecks()`, which passes
  `new GlideDateTime().getLocalDate().getByFormat('yyyy-MM-dd')`. See `contracts/daily-checks.md`.
- [X] T012 [P] Create `src/fluent/scheduled-scripts/daily-checks.now.ts`: `ScheduledScript`, daily at 06:00,
  `timeZone: 'floating'`, `script: runScheduledDailyChecks` (`explain scheduledscript-api`).
- [X] T013 Create the wrapper `src/fluent/script-includes/daily-checks.js` and
  `src/fluent/script-includes/daily-checks.now.ts`: Script Include `TravelerDailyChecks`, not client callable,
  `run(today)` delegating to the module by `require` (`explain script-include-guide`, research.md R3). Only
  ATF uses it.
- [X] T014 Create `src/fluent/tests/notifications.now.ts` with smoke tests, and add them to
  `src/fluent/tests/suite.now.ts`. Test users use `fieldValues: { email: '...@example.org' }`; coordinators
  use `groups: [the T006 record]` and no role. Cover:
  (a) a member gets the coordinator role and, on submit, is a recipient of Needs review; (b) one Employee
  Center order, following `catalog-item.now.ts`, produces Needs review; (c) a member whose user record has
  notifications disabled is still a recipient; (d) one event queued from a server script produces the reminder
  email; (e) `new x_2344505_traveler.TravelerDailyChecks().run('2031-03-01')` runs without error.
- [X] T015 [OWNER] `npm run build`, then ask the owner to approve `npm run deploy`, and have the smoke tests
  run.
- [X] T016 Record the result of each item in research.md "To prove at the checkpoint" in `decisions.md`,
  including how ATF can assert an email and its absence. If the wrapper's `require` fails, try the versioned
  path, then the fallback in research.md R3. Run the scheduled script once with **Execute Now** and check
  `syslog_app_scope` for errors, because no test covers how it works out today. Fix and repeat T015 until the
  smoke tests pass. Query `sys_email` for rows belonging to demo requests and expect none. On an instance that
  already has the app, this proves an upgrade only, not a fresh install.

**Checkpoint**: the group, both kinds of notification and the test method work on the instance.

---

## Phase 3: User Story 1 - Hear the decision (P1) 🎯 MVP

**Goal**: the submitter and traveler are told when a request is approved or rejected.

**Independent Test**: approve one Submitted request and reject another, with submitter ≠ traveler. Each person
gets one email per decision.

- [X] T017 [US1] Add tests to `src/fluent/tests/notifications.now.ts` for spec US1 scenarios 1–4: approve,
  reject, submitter = traveler listed once, and no email on a save that keeps the state. Include the content check and the recipient check.
- [X] T018 [US1] Add **Approved** and **Rejected** to
  `src/fluent/notifications/travel-request-notifications.now.ts` per `contracts/notifications.md`:
  `generationType: 'engine'`, `onRecordUpdate: true`, conditions `stateCHANGESTOapproved^EQ` and
  `stateCHANGESTOrejected^EQ`, `recipientFields: ['submitted_by', 'traveler']`, not mandatory. Add the tests
  to `src/fluent/tests/suite.now.ts`.
- [X] T019 [US1] [OWNER] `npm run build`, ask the owner to approve `npm run deploy`, run the notification
  tests, and record the results in `specs/003-email-notifications/decisions.md`.

**Checkpoint**: decision emails work on their own.

---

## Phase 4: User Story 2 - Coordinators learn a request needs review (P1)

**Goal**: team members, and only they, are told about each submission.

**Independent Test**: submit as a traveler; each member gets one email and nobody else does. Reject and
resubmit; they are told again.

- [X] T020 [US2] Add tests to `src/fluent/tests/notifications.now.ts` for spec US2 scenarios 1, 2, 4, 5 and 6:
  resubmission notifies again, a Draft save does not, a user added to the team gains read access and emails,
  and a removed member (delete the `sys_user_grmember` row) loses both. Include the content check and the recipient check.
- [X] T021 [US2] Extend the T014 catalog order test in `src/fluent/tests/notifications.now.ts` for spec US2
  scenario 3: an Employee Center order produces Needs review. Include the content check and the recipient
  check.
- [X] T022 [US2] Correct the Needs review definition in
  `src/fluent/notifications/travel-request-notifications.now.ts` for anything T020 and T021 show, and add the
  tests to `src/fluent/tests/suite.now.ts`.

**Checkpoint**: coordinators hear about every submission route.

---

## Phase 5: User Story 3 - Pre-trip reminder (P2)

**Goal**: one reminder to the traveler 3 days before an approved trip.

**Independent Test**: run the checks twice for an Approved request departing in 3 days; one reminder.

- [X] T023 [US3] Add tests to `src/fluent/tests/notifications.now.ts`, calling the wrapper with 2031 dates:
  one reminder after two runs; none for Draft, Submitted or Rejected, or for departure in 2 or 4 days; a
  second reminder only after an admin changes the departure date. Reach Approved by updating, not inserting
  (`contracts/daily-checks.md`). Include the content check and the recipient check. Assert that the daily run creates no new Needs review, Approved or Rejected email.
- [X] T024 [US3] Implement the reminder check in `src/server/notifications/daily-checks.ts` per
  `contracts/daily-checks.md`. Declare the `CrossScopePrivilege` for `Glide API: event management` (execute),
  which `gs.eventQueue` needs (see `decisions.md`). Set
  `data-model.md` `Travel Request.reminder_sent_for` with a normal `update()`, and queue `trip.reminder` only
  if it succeeds. One failing request logs its
  sys_id and error only and does not stop the others. Add the tests to `src/fluent/tests/suite.now.ts`.

**Checkpoint**: reminders are sent once.

---

## Phase 6: User Story 4 - Escalate undecided requests (P2)

**Goal**: coordinators are warned once about requests still Submitted near departure.

**Independent Test**: run the checks for a Submitted request departing within 7 days; one escalation. Approve
it and run again; none.

- [X] T025 [US4] Add tests to `src/fluent/tests/notifications.now.ts`, calling the wrapper with 2031 dates:
  departure today and in 7 days escalate; 8 days and past do not; two runs give one; none after a decision;
  reject and resubmit allows one more. Include the content check and the recipient check. Assert that the daily run creates no new Needs review, Approved or Rejected email.
- [X] T026 [US4] Add **Still waiting** to `src/fluent/notifications/travel-request-notifications.now.ts`
  (`generationType: 'event'`, `mandatory: true`, `forceDelivery: true`, the group), per
  `contracts/notifications.md`.
- [X] T027 [US4] Implement the escalation check in `src/server/notifications/daily-checks.ts` per
  `contracts/daily-checks.md`: set
  `data-model.md` `Travel Request.escalation_sent` with a normal `update()`, and queue `review.overdue` only
  if it succeeds. Add the tests to
  `src/fluent/tests/suite.now.ts`.
- [X] T028 [US4] [OWNER] `npm run build`, ask the owner to approve `npm run deploy`, run the notification
  tests, and record the results in `specs/003-email-notifications/decisions.md`.

**Checkpoint**: the safety net works.

---

## Phase 7: User Story 5 - Manage what you receive (P3)

**Goal**: travelers can turn off decision and reminder emails; coordinators cannot turn off theirs.

**Independent Test**: turn off Approved for one user; they get nothing and the other recipient still does.

- [X] T029 [US5] Check all five notifications in
  `src/fluent/notifications/travel-request-notifications.now.ts` against the "Can turn off" column of
  `contracts/notifications.md`, and that each uses the "Traveler" category.
- [X] T030 [US5] Find how the instance stores a user's notification opt-out (read-only query). If ATF can
  create it, add opt-out tests to `src/fluent/tests/notifications.now.ts` and the suite. If not, record in
  `decisions.md` that T033 covers it by hand.

**Checkpoint**: preferences behave as specified.

---

## Phase 8: Polish and verification

- [X] T031 [P] Update `CLAUDE.md` with the lessons proved here (group role grant, wrapper path, how ATF
  asserts email), and `specs/003-email-notifications/quickstart.md` if a step changed.
- [X] T032 [OWNER] `npm run build`, approved `npm run deploy`, then run the whole "Traveler Regression" suite,
  including the 001 and 002 tests.
- [ ] T033 [OWNER] Do the "Manual" table in `specs/003-email-notifications/quickstart.md` and record the
  results there.
- [ ] T034 [OWNER] Operating step: a platform administrator adds the real coordinators to
  **Tour Coordinators** on the instance. No names go into source.

---

## Dependencies and execution order

```text
Setup (T001–T003) → Foundational (T004–T016)
                      ├─→ US1 (T017–T019)
                      ├─→ US2 (T020–T022)
                      ├─→ US3 (T023–T024)
                      └─→ US4 (T025–T028)
US1–US4 → US5 (T029–T030) → Polish (T031–T034)
```

- The stories are independent in behavior, but they share three files (the notifications file, the test file
  and the daily-checks module), so work through them one at a time.
- US5 comes last because it checks the notifications the other stories create.

## Parallel opportunities

- **Foundational**: T004, T006, T007 and T009 touch different files and can go together. T012 follows T011.
- **Stories**: none within a story, because of the shared files.

## Implementation strategy

1. **MVP**: Setup, Foundational, then US1. Decision emails are the most felt gap.
2. **Then US2**, which completes the P1 stories. The foundation already carries its notification.
3. **Then US3 and US4**, which fill in the daily job.
4. **Then US5** and the polish phase.

Feature 005 is expected to replace Needs review. The other four notifications stay.
