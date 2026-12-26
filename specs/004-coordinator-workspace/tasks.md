---

description: "Task list for 004-coordinator-workspace"
---

# Tasks: Coordinator Workspace

**Input**: Design documents from `/specs/004-coordinator-workspace/`

**Prerequisites**: plan.md, spec.md (with Clarifications), research.md (R1–R5), data-model.md, contracts/workspace.md,
quickstart.md

**Data model**: no new fields, so there are no constrained fields to cite. Lists and the record view read the
existing fields in data-model.md.

**Tests**: ATF tests are requested by the constitution (Principle V) and listed in quickstart.md. The workspace's
colours are checked by hand.

**Organization**: by user story, in priority order. P1 stories are US1 (queue and actions) and US4 (traveler
exclusion). The owner deploys after the Foundational phase and again after each story. `[OWNER]` tasks need the
owner's approval or a browser run.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: different files, no unfinished dependency.
- **[Story]**: US1 to US4, only in story phases.

---

## Phase 1: Setup

- [X] T001 Run `npm run build` on the branch as a baseline and confirm it passes before any change.
- [X] T002 [P] Confirm `src/fluent/generated/keys.ts` holds the `coordinator-dashboard` key and its sys_id, which the workspace home will use.

---

## Phase 2: Foundational (blocking)

- [X] T003 Create `src/fluent/workspaces/traveler-coordinator/workspace.now.ts` with a `Workspace` (title "Traveler", path `traveler-coordinator`, landing `home`, tables `x_2344505_traveler_request`), without lists yet.
- [X] T004 Add to `src/fluent/workspaces/traveler-coordinator/workspace.now.ts` an `Acl` of type `ux_route`, operation `read`, name `now.traveler-coordinator.*`, role `x_2344505_traveler.coordinator` (R4). The traveler role must not be listed.
- [X] T005 [P] Create `src/fluent/workspaces/traveler-coordinator/applicability.now.ts` with an `Applicability` named "Traveler coordinators" for the coordinator role (R3: no `canvas_user`).
- [X] T006 Run `npm run build`; fix any errors before continuing.
- [X] T007 [OWNER] Deploy after the Foundational phase (owner-approved; check `sys_update_xml` for direct changes first).
- [X] T008 [OWNER] Checkpoint smoke test (quickstart.md): a coordinator opens the workspace and loads without the canvas role; a traveler is refused. If the canvas role is needed, add it to the coordinator role only and record it in `decisions.md`.

**Checkpoint**: the workspace opens for coordinators and refuses travelers before any list or styling work starts.

---

## Phase 3: User Story 1 - Work the awaiting-decision queue in one place (Priority: P1)

**Goal**: a coordinator opens the workspace on the dashboard, works the Awaiting decision list and approves or rejects from the record.

**Independent test**: as a coordinator, open Traveler from the app menu, open Awaiting decision, approve one request and reject another.

- [X] T009 [US1] Verify R5 before editing: read the dashboard's `par_dashboard` record on the instance (read-only) to confirm a `DashboardVisibility` may point at a `Workspace`; record the result in `decisions.md`. If it cannot, use a plain landing page instead and note it in research.md.
- [X] T010 [US1] Add to `src/fluent/dashboards/coordinator-dashboard.now.ts` a `visibilities` entry for the workspace, keeping the existing `permissions` unchanged.
- [X] T011 [US1] Add to `src/fluent/workspaces/traveler-coordinator/list-menu.now.ts` (new) a `UxListMenuConfig` with one category and the "Awaiting decision" list: table `x_2344505_traveler_request`, condition `state=submitted`, applicability T005.
- [X] T012 [US1] Set the workspace's `listConfig` in `src/fluent/workspaces/traveler-coordinator/workspace.now.ts` to the config from T011.
- [X] T013 [US1] Verify R2 before the record view: read `src/fluent/ui-actions/travel-request-actions.now.ts` and `src/fluent/forms/travel-request-form.now.ts` to see which form and conditions the Approve/Reject actions use, and record how they would appear in a workspace record view.
- [X] T014 [US1] Create `src/fluent/forms/travel-request-workspace-view.now.ts` with a form view that leaves out `passport_expiration`, `business_justification` and `estimated_cost` (FR-008, contracts/workspace.md "Record view").
- [X] T015 [US1] Point the workspace's record page at the view from T014, keeping the Approve and Reject actions visible in Submitted only (contracts/workspace.md "Actions").
- [X] T016 [US1] Add to `src/fluent/navigation/application-menu.now.ts` a coordinator-only module opening the workspace (role `x_2344505_traveler.coordinator`); leave the traveler "Travel Requests" module unchanged.
- [X] T017 [US1] Create `src/fluent/tests/workspace.now.ts` with an ATF test "Coordinator workspace: a coordinator approves from the queue" (coordinator impersonated, submitted request, approve action, assert `state=approved`).
- [X] T018 [US1] Add the test from T017 to `travelerRegressionSuite` in `src/fluent/tests/suite.now.ts`.
- [X] T019 [US1] Run `npm run build`; fix errors.
- [X] T020 [US1] [OWNER] Deploy after US1 (owner-approved), then run the T017 test in the browser and report the result. Deployed 2026-12-21; the T017 test and the configuration test passed 2026-12-22. The manual workspace checks (list page, menu entry, record view and buttons in the browser) passed 2026-12-26 (T039, decisions.md).

---

## Phase 4: User Story 4 - Travelers do not see the workspace (Priority: P1)

**Goal**: travelers can't see the workspace in the menu or open it, and their own request list still works.

**Independent test**: as a traveler with no coordinator role, the workspace is absent from the menu and its address is refused.

- [X] T021 [US4] Add to `src/fluent/tests/workspace.now.ts` an ATF test "Coordinator workspace: a traveler is refused" (traveler impersonated, open `/now/traveler-coordinator/home`, assert refused and no request data). Built as `workspaceTravelerRefusedTest`: ATF cannot open a page, so it checks the data behind it (see decisions.md); the route refusal itself stays a manual check.
- [X] T022 [US4] Add to `src/fluent/tests/workspace.now.ts` an ATF test "Coordinator workspace: traveler request list still works" (traveler impersonated, own request list loads; this checks that the traveler menu is unchanged).
- [X] T023 [US4] Add the two tests from T021 and T022 to `travelerRegressionSuite` in `src/fluent/tests/suite.now.ts`.
- [X] T024 [US4] Run `npm run build`; fix errors.
- [X] T025 [US4] [OWNER] Deploy after US4 (owner-approved) and run the two tests in the browser.

---

## Phase 5: User Story 2 - See upcoming trips and past decisions (Priority: P2)

**Goal**: coordinators can open Upcoming approved, Rejected and All.

**Independent test**: with approved requests departing on different dates, Upcoming approved lists them earliest first.

- [X] T026 [US2] Add to the `UxListMenuConfig` in `src/fluent/workspaces/traveler-coordinator/list-menu.now.ts` the "Upcoming approved" list: condition `state=approved^ORDERBYdeparture_date`, applicability T005; no departure date means not upcoming.
- [X] T027 [US2] Add the "Rejected" list (condition `state=rejected`) to the same config.
- [X] T028 [US2] Add the "All" list (no condition) to the same config.
- [X] T029 [US2] Add to `src/fluent/tests/workspace.now.ts` an ATF test "Coordinator workspace: lists show the right requests in order" covering each list's membership and the departure-date order (contracts/workspace.md "Lists").
- [X] T030 [US2] Run `npm run build`; fix errors.
- [X] T031 [US2] [OWNER] Deploy after US2 (owner-approved) and run the T029 test in the browser. Deployed and the test passed 2026-12-22; the browser checks (list order on the page, empty message) are still open (decisions.md).

---

## Phase 6: User Story 3 - Recognise request state at a glance (Priority: P3)

**Goal**: states are coloured in lists and on the form (Draft grey, Submitted blue, Approved green, Rejected red).

**Independent test**: open each list and a request in each state; the colour matches and the text is readable in light and dark themes.

- [X] T032 [US3] Verify R1 before editing: check in Fluent whether a `Record` on `sys_choice` (the existing `state` choices of `x_2344505_traveler_request`) can set `color` without changing the choice values. Record the result in `decisions.md`. If not, use a field style record and update research.md R1.
- [X] T033 [US3] Create `src/fluent/ui-styles/state-colours.now.ts` with the four colours (grey, blue, green, red), each as a design-token name, using the approach verified in T032.
- [X] T034 [US3] Run `npm run build`; fix errors.
- [X] T035 [US3] [OWNER] Deploy after US3 (owner-approved) and check the colours in list and form, in light and dark themes (quickstart.md "Manual").

---

## Phase 7: Polish & cross-cutting concerns

- [X] T036 Update `specs/004-coordinator-workspace/decisions.md` with the outcome of R1 to R5 and the checkpoint result (canvas role decision).
- [X] T037 [P] Update `CLAUDE.md` with the workspace lessons learned after the deploys (R-items confirmed or refuted).
- [X] T038 [OWNER] Run the whole "Traveler Regression" suite and read the results from `sys_atf_test_result`. (2026-12-24: 69 of 70 passed; the lists test stalled in the runner at its first form step and passed when rerun alone on 2026-12-26. See decisions.md.)
- [X] T039 [OWNER] Complete the manual checks in quickstart.md and record them in `decisions.md`. (2026-12-26: all eight browser checks passed; see decisions.md.)

---

## Dependencies & execution order

- Setup (T001–T002) → Foundational (T003–T008) → US1 (T009–T020) → US4 (T021–T025) → US2 (T026–T031) → US3 (T032–T035) → Polish.
- US1 and US4 are both P1; US4 can follow US1 without new workspace work, because the ACL is in the Foundational phase.
- US2 edits the same list file as US1 (T011), so it follows it. US3 is independent of the list work except for the colours.
- Within a phase, tasks on the same file run in order. `[P]` tasks touch different files.

## Parallel example

- T002 and T005 can run together after T001 (different files).
- T037 can run any time after the checkpoint.

## Implementation strategy

- **MVP**: Phases 1–3 (the workspace opens for coordinators, the queue works, approve and reject work). Deploy after US1.
- Then US4 (exclusion tests), US2 (lists), US3 (colours). Each is deployed and tested before the next starts.

## Notes

- Each owner task asks for approval before deploying. Nothing is deployed from these tasks by the assistant.
- Anything not confirmed by R1 to R5 is recorded in `decisions.md` rather than assumed.
