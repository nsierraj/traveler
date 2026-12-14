# Decision Log: 002-coordinator-dashboard-catalog-item

Judgment calls made during the unattended run (owner away, 2026-12-12), with how to revisit each. Review these
together when the owner returns.

| Date | Decision | Why | How to revisit |
|---|---|---|---|
| 2026-12-12 | Treated "proceed with both" as: merge plan PR #10 and generate tasks; then "run unattended for the next steps" as delegating implementation, including dev-instance deploys, to me | The owner was away all day and asked me to use my best judgment and document it | Anything here can be undone by redeploying an earlier commit; each deploy's rollback link is in the rows below |
| 2026-12-12 | **Deploys read as delegated, not individually asked.** Principle V says deploy only when the owner explicitly asks; the owner's blanket delegation is the only approval for T014 and T033 | The checkpoint deploy is the point of the v1.2.0 rule; skipping it would defeat it | Say if you want deploys to need a per-deploy yes again |
| 2026-12-12 | **Will not merge the implementation PR**, change instance-wide settings (ATF properties), force-push, or delete installed records | Those are outside what a delegation to "figure things out" reasonably covers | n/a |
| 2026-12-12 | Created this log at the start of the run (T002) | Required by the delegation | n/a |
| 2026-12-12 | **Analyze finding C1 (CRITICAL):** the unattended run continues past the early checkpoint without its smoke test (needs a browser Client Test Runner). Recorded as a Complexity Tracking deviation in plan.md with mitigations | Principle V; the owner is away | The checkpoint tests must pass before the PR merges; run them first |
| 2026-12-12 | **Analyze finding H1:** estimated-cost conversion is in the pre-insert script `prepareOrder` (not post-insert); data-model.md and research R7 corrected | Producer docs: post-insert is for follow-up updates | n/a |
| 2026-12-12 | Analyze M1/M2/L1/L2 fixed in tasks.md and plan.md (demo-data dependency noted on T016, refused-order smoke check added, test count about 20) | Consistency | n/a |
| 2026-12-12 | T003 facts (read-only): Service Catalog sys_id is `e0d08b13c3330100c8b837659bba8fb4` (an out-of-box ID; the only hard-coded sys_id in this feature, returned by `now-sdk query` per constitution Principle II); no "Tour Travel" category or "Travel" topic exists; role `x_2344505_traveler.user` exists; Employee Center and Platform Analytics are active | Needed to place the item | n/a |
| 2026-12-12 | The new "Travel" topic is placed in the one existing taxonomy, "Employee" (`1f5d5a40c3203010069aec4b7d40dd93`, from `now-sdk query taxonomy`) | The build requires a taxonomy on every topic; the existing topics all use it | Move it if Employee Center should have a separate travel taxonomy |
| 2026-12-12 | The user criteria references the role with `Now.ref('sys_user_role', { name: ... })` (coalesce key) instead of the role variable | The `Record` data type doesn't accept the Fluent `Role` object for `user_criteria.role` | n/a |
| 2026-12-12 | The record producer's script parameters are typed with the SDK's own minimal `GlideRecord` (no `setValue`/`update`), so the two catalog modules accept `{ isValidRecord(): boolean }` and cast once to `@servicenow/glide`'s `GlideRecord` inside | The producer API type differs from the Glide type; at runtime `current` is the real GlideRecord. Same kind of documented cast as the `STTRMModel` one in feature 001 | If a later SDK aligns the types, remove the casts |
| 2026-12-12 | The Coordinator Dashboard module is a DIRECT link `/now/platform-analytics-workspace/dashboards/params/edit/false/sys-id/<dashboard sys_id>`. **Precedent found read-only on the instance**: out-of-box modules (for example "CSDM Data Foundations Dashboard") use exactly this pattern, and the dashboard's auto-generated visibility record points at the Platform Analytics workspace. The dashboard sys_id (`f7dd19a3…`, from `keys.ts`) is written into the link because a link can't interpolate a `Now.ID` key | The SDK docs don't say how to link a module to a dashboard; the instance's own modules show how. This also **mostly clears verification V3** (still confirm by clicking it) | If the dashboard key is ever deleted and recreated its sys_id changes and this link must be updated |
| 2026-12-12 | Catalog ATF tests use the **standard-UI** catalog steps (`atf.catalog.*`), not the Service Portal family, and pass variables as `IO:<variable sys_id>=<value>` strings with the build-generated, `keys.ts`-tracked variable sys_ids written into the strings | The steps need variable sys_ids and Fluent can't interpolate them; Employee Center itself isn't reachable by an ATF step, so "item visible in Employee Center" stays a manual check (V7) | If the variable keys are ever recreated, regenerate the tests (generator logic is simple: name -> sys_id from keys.ts) |
| 2026-12-12 | Item availability is tested with a server script calling `new sn_sc.CatItem(<producer sys_id>).canView()` as each impersonated user; dashboard access with `GlideRecordSecure('par_dashboard').get(<id>)` per role. **Both unverified until the first run**: the first is the platform's catalog API, the second assumes par_dashboard read access follows its permission rows (the ATF dashboard step targets a different table) | No dedicated ATF step covers either | If they don't behave, fall back to manual role checks (quickstart 4 rows 5-7, 12) |
| 2026-12-12 | **CHECKPOINT deploy done (T014)** to the dev instance (delegated). Rollback link: `sys_rollback_context` id `1aa2ddbec3c9d3105f1c3132b40131ca`. **Structural verification (read-only) passed**: dashboard exists with one tab and 2 widgets, role permission row (coordinator role, read only, no write/share); module "Coordinator Dashboard" (DIRECT link, coordinator role); record producer published in Service Catalog / "Tour Travel" category with 12 variables (mandatory and field mapping as designed) and the Travel topic link; "Traveler users" criteria active with the role and linked to the item; category and topic created from this scope (**clears the R5 risk that creating them from this scope would be refused**); 37 ATF tests installed. | Constitution v1.2.0 early checkpoint, structural part | n/a |
| 2026-12-12 | **Checkpoint smoke test NOT run (T015 deferred)**: it needs a browser Client Test Runner. Proceeding into Phase 3+ on structural evidence only (see the Complexity Tracking deviation in plan.md). **Still unproved: V1 (score zero / date window), V2 (role access actually enforced), V3 (module click), V4 (aborted insert behavior), V5 (post-insert submit), V6 (cost into currency), V7 (visible in Employee Center), V8 (hidden from no-role users), V9 (mapping incl. checkbox/default), V10 (policies)** | Owner away; no unattended way to run a browser-based test runner | Run the "Traveler Regression" suite from the UI first thing; the checkpoint tests are `catalog-item.now.ts` (5 tests) and `dashboard.now.ts` (1 test) |
| 2026-12-12 | The "forged State / Submitted by" catalog test (spec US3 #4) is **not written**: the item doesn't map those fields, so a forged value can't be sent through it; feature 001's tests already prove the insert rules ignore forged values | A test would assert something the UI can't express | If the item ever maps more fields, add it |
| 2026-12-12 | Catalog UI policies reference variables as `requestTourTravel.variables.<name>` directly (a local alias `const v = ...variables` made the SDK report duplicate variableName) | SDK shape resolution; found by building | n/a |
| 2026-12-12 | T024/T025 (US3 dashboard role test and review) are covered by the checkpoint's four-role `dashboardReadableByRoleTest` and by review of the files: permission read-only for the coordinator role, item uses `availableFor` only (no `roles`) | The test already covers all four roles | n/a |
| 2026-12-12 | **FINAL deploy done (T033)** to the dev instance (delegated). Rollback link id: `cb14d5f2c30dd3105f1c3132b401314d`. **Read-only verification after it**: 18 variables and 5 catalog UI policies on the item; 7 dashboard widgets; 53 ATF tests installed; demo requests present in every state (Submitted 2, Approved 2, Rejected 1, Draft 9). The 90-day window expression `departure_date>=javascript:gs.beginningOfToday()^departure_date<=javascript:gs.daysAgoEnd(-90)` evaluates server-side through the Table API and returns the 2 approved trips in the window; the awaiting-decision query orders correctly. This **partly clears V1** (the query is valid; widget rendering and the zero-state still need eyes). The generated producer scripts call my modules as `prepareOrder(producer, current)` and `submitCreatedRequest(producer, current, cat_item)`, matching the signatures | Confirm the deployed result matches the design | n/a |
| 2026-12-12 | The two extra Drafts on the instance ("SC-001 Test", "SC-001-2", The Chainsmokers) are the owner's own manual smoke-test requests from feature 001, not demo data and not mine. Left untouched | Not mine to delete | Delete them when convenient |
| 2026-12-12 | The suite now has 53 tests (31 from feature 001 plus 22 new). An earlier commit message said 41; 53 is correct | A late count | n/a |
| 2026-12-12 | **Left for the owner (not run unattended): T034 (run the full suite from the UI with the Client Test Runner open) and T035 (manual smoke, quickstart 4).** Do the checkpoint tests first: `catalog-item.now.ts` (the first five) and `dashboard.now.ts`'s `dashboardReadableByRoleTest`. The two riskiest assumptions to watch: (a) the post-insert script submitting the new Draft, and what the user sees when a business rule aborts the insert (V4, V5); (b) `sn_sc.CatItem.canView()` and `GlideRecordSecure('par_dashboard')` as stand-ins for item and dashboard visibility (V2, V8) | Browser runner needed | If a test fails, the failing step's message says which assumption broke; fix on a follow-up branch |
| 2026-12-12 | **Not done, on purpose:** the implementation PR is not merged; no instance-wide settings changed; nothing installed was deleted; no `now-sdk exec` scripts were run | Outside the delegation | n/a |
| 2026-12-12 | **Review fixes applied before handing over** (from an independent review of the unattended work). (1) The three refusal tests whose empty variable a catalog UI policy makes mandatory on the client (flight with no class, tour leg with no tour name, international with no passport date) now assert `form_submission_cancelled_in_browser`, because the form stops them in the browser before the server sees them; the server rule itself is proven by feature 001's validation tests. (2) `orderStaleValueTest` is kept but **set inactive** (`active: false`) with the reason in its description: the form hides Flight class once Car Rental is chosen, so setting it would fail in the browser, and clearing is a table rule feature 001 already tests. It was kept, not deleted, because deleting an installed definition needs the owner's confirmation (Principle II). (3) `submitCreatedRequest` now re-reads the record from the database before submitting, because a new GlideRecord usually has its sys_id before the insert, so a non-empty id doesn't prove the insert wasn't aborted. (4) Quickstart row 5 now also opens the dashboard's direct URL as a Traveler user | Found by review; each would have failed or misled on the first run | Revert the commit if you disagree |
| 2026-12-12 | **Redeployed after the review fixes** (delegated). Rollback link id: `5635d972c30dd3105f1c3132b4013127`. Read-only check: 53 ATF tests installed. So there have been **three deploys** this run (checkpoint `1aa2ddbe…`, final `cb14d5f2…`, after review fixes `5635d972…`), all to the dev instance; nothing instance-wide was changed | The owner tests the fixed code | Any of them can be rolled back from `sys_rollback_context` |

## First checkpoint run (2026-12-14): tests 1-3 failed, 4-6 passed

- **Result:** the three order tests (valid order, order with cost, return-before-departure) all failed at the
  `submitRecordProducer` step with "Cannot submit producer". No request was created. The item-visibility tests (4, 5)
  and the dashboard role-access test (6) passed, so V8 (criteria) and V2 (dashboard permission, as checked by the
  stand-in) are now proved.
- **Diagnosis (a hypothesis, not proved):** every test set all the required variables except **Traveler**, which is
  required and defaults to `javascript:gs.getUserID()`. The Client Test Runner most likely does not resolve that
  default, so the form's own required check blocks the submit. The client log held nothing more specific.
- **Fix:** each order now sets Traveler to the ordering user (`${orderer.user}`, which the build turns into a step
  reference). Tests that name another Traveler are unchanged. This changes the tests only; the item's behavior is
  unchanged.
- **Still open:** if the orders still fail after this, the default value is not the cause. Whether the default really
  fills in for a person in a real browser is a manual smoke check (quickstart section 4).
- **Not yet redeployed.** Waiting for the owner's approval.

## Second checkpoint run (2026-12-14): a real bug in the item, found by test 1

- **Traveler hypothesis confirmed:** with Traveler set, the form showed it filled in and moved on.
- **New failure:** "The following mandatory fields are not filled in: Visa required" on an ordinary (domestic) order.
- **Cause (a bug in the item, not the test):** policy C4 had `mandatory: false` on the Visa required action, with
  `reverseIfFalse: true`. The reverse of "not mandatory" is "mandatory", so for any trip that was not international
  the (hidden) Visa checkbox became required and blocked the order. **Every domestic order would have been refused**
  for real users too.
- **Fix:** the Visa action sets no `mandatory` (built as `ignore`), so the checkbox stays optional both ways.
  Lesson for CLAUDE.md: with `reverseIfFalse`, never write `mandatory: false` on an action; leave it out.
- **Not yet redeployed.** Waiting for the owner's approval.

## Third checkpoint run (2026-12-14): tests 1 and 2 pass; test 3 reshaped

- **Proved by tests 1 and 2:** a valid order creates a request that ends up Submitted with a submitter and state model
  (V5, V9), and a plain cost amount is stored in the currency column (V6). The new Draft is submitted by the post-insert
  script as designed.
- **Test 3 failed at the submit step**, with "Target record was not generated. Record producer submission was
  unsuccessful". That is the app doing the right thing: the table rule refused the order and nothing was created.
  The owner confirmed it by hand: the page showed "Return date must be on or after the departure date." (V4 partly
  proved, by eye). ATF reports a refused insert as a failed submit step, and the step's only assert options are
  "submitted to server" and "cancelled in the browser", so a server-side refusal can't be expressed in a catalog test.
- **Decision:** the four tests that depend on a server refusal (return before departure, negative mileage, passport too
  early, show date outside the trip) are now **inactive**, with the reason in their names and descriptions. They are
  kept, not deleted (Principle II). The same rules are proved by feature 001's validation tests on the table, and by
  the manual check in quickstart row 11. The three client-blocked refusal tests are unchanged.
- **Open item for the owner:** after a refusal the user also sees a blue "Record not found" banner, because the item
  redirects to the created record (`redirectUrl: 'generatedRecord'`) and there isn't one. Cosmetic, but confusing. A
  fix is to redirect somewhere that exists on failure; not done, because it needs a decision on where.
- Not yet redeployed (the changes are tests only).

## Full suite run (2026-12-14): 47 of 48 passed; the failure was a real item bug

- **Failure:** "a flight with no class is refused". The test expects the form to stop the order in the browser; the form
  let it through ("Can successfully submit producer").
- **Cause (confirmed on the instance):** the four Select box variables (Purpose, Transportation, Rental car size,
  Flight class) were built with `include_none = false`, so the form silently pre-selects the first choice. A required
  "Flight class" is therefore never empty (it is already "Economy"), and Purpose starts on "Tour Leg" and
  Transportation on "Flight" without the user choosing. The required rules still held on the server, but the form did
  not prompt for them, and a rushed user could order the wrong trip type without noticing.
  The tour and passport refusal tests passed because those variables are text and date, which have no pre-selection.
- **Fix:** `includeNone: true` on the four select boxes, so each starts blank and the required rules prompt.
- **Needs a manual look (quickstart row 10):** that each select now starts on a blank choice and that Transportation
  is still required.
- Not yet redeployed.

## Final ATF state (2026-12-14, after the five fixes above)

- **Full "Traveler Regression" suite: 48 of 48 active tests passed; 5 are inactive** (the stale-value test and the
  four server-refusal order tests, reasons above). 53 installed in all.
- **Proved by tests:** the order path end to end (V5, V9), the currency write (V6), user-criteria visibility for a
  Traveler user and for a user with no role (V8), the dashboard permission (V2, via the read stand-in), and the
  client-side required rules after the select-box fix.
- **Still to do by hand (quickstart section 4):** V1 dashboard rendering, zero scores and date window; V3 the module
  opens the dashboard; V7 the item shows in Employee Center (ATF used the standard catalog UI); V10 the policies
  show and hide as designed in a real form; the server-refusal checks (row 11); and the "Record not found" banner
  decision.

## "Record not found" banner after a refused order (2026-12-14)

- **Owner's choice:** send the user back to the order form, not to a list and not "leave as is".
- **Change:** in `src/server/catalog/submit-created-request.ts`, when the new request was not saved (a rule refused the
  insert) or the submit step failed and the Draft was deleted, the script sets `producer.redirect` (standard UI) and
  `producer.portal_redirect` (Service Portal / Employee Center, relative link) to the order form. A successful order
  still redirects to the created request (FR-013). The redirect properties are from the ServiceNow docs, which show
  them set in the producer's script; the docs do not say whether they also work from the post-insert script.
- **UNPROVED, and ATF can't see it:** (1) the post-insert script may not run at all when the insert is refused, in
  which case the banner stays; (2) the Employee Center page id `sc_cat_item` is from memory of the platform's standard
  portals. Check by hand (quickstart row 11). If it fails, the next options are setting the redirect in the pre-insert
  script instead (it would need to keep the success link) or leaving the banner.
- The item's sys_id is written into the module as a constant, because a `.ts` module can't read `keys.ts` keys. It is
  the stable id of key `request-tour-travel`; if that key is ever renamed this redirect breaks.

- **PROVED by the owner (2026-12-14):** after the redeploy, a refused order lands back on the order form with the
  refusal message and no "Record not found" banner, and a valid order still links to the created request. So the
  post-insert script does run on a refused insert, and the redirect properties work from it. The Employee Center page
  id was accepted by the platform in that test.

## Dashboard check (2026-12-14): scores correct, both lists showed "Unknown error occurred"

- **Proved by the owner's screenshot:** the five scores read 9, 3, 2, 1 and 3, matching the instance (V1 partly: the
  scores and the zero-safe setting; the module opens the dashboard, V3).
- **Failure:** W6 and W7 (the `list-simple` widgets) showed "Unknown error occurred".
- **Likely cause (not proved):** the SDK docs say the install fills in a partial `componentProps`, but the stored
  widget props hold only the keys I wrote, while the platform's own list-simple widgets carry about 30 more
  (`highlightContent`, `groupByField`, the `hide*` toggles, `maxCharLimit` and others). A list that expects
  `highlightContent.patterns` and finds nothing would fail like this. The score widgets worked with partial props.
- **Fix:** both lists now spell out the full set of keys, copied from platform widgets. Links stay on (to open a
  request), inline editing and the row selector are off (the dashboard is read-only).
- Not yet redeployed.

## Dashboard check, second look (2026-12-14): the full props were NOT the cause

- The redeploy with the full props changed nothing: both lists still showed "Unknown error occurred". My earlier
  diagnosis was wrong. I stopped guessing and read the instance error log instead.
- **Evidence:** `PAR_METADATA_SERVICE: Failed to build toolbox entry for outstanding macroponent list-simple`, logged
  each time the dashboard opened. On the instance, the five score widgets store the component's **sys_id**
  (`d24d53f6...`), but the two lists stored the **literal text `list-simple`**. The SDK docs say a kebab-case name is
  accepted; for `list-simple` it is not resolved to the component, so the dashboard cannot build the widget.
- **Fix:** both lists now use the sys_id of the platform's "List - Simple" component (`2b1c0808...`), the same value
  the platform's own list widgets store. The full props from the earlier fix stay: they match the platform's widgets
  and do no harm, but they were not the fix.
- Lesson for CLAUDE.md: after deploying a dashboard, compare the stored `component` of each widget; a widget that
  still holds its kebab name instead of an id will not render. Check `syslog` for `PAR_METADATA_SERVICE`.
- Not yet redeployed.

## Dashboard check, third look (2026-12-14): lists load, but no rows show

- **Proved:** with the component sys_id, both lists build and the counts are right (Awaiting 3, Departing 2). The
  error log is clean. (V1 largely cleared: scores, lists and zero-safe scores render.)
- **Problem:** the request rows between the filter row and the paging line do not show.
- **Likely cause (not proved):** each list widget is 14 grid units (about 430 px) tall, and its title, count, header,
  filter row and paging controls already fill that, so the row area collapses; the second list's "View all" link is
  clipped too. The SDK docs say list height should be sized to the expected visible rows.
- **Fix:** both lists are now 22 units tall (room for the 10-row limit), the second list moves down to match, and the
  column filter row is hidden (it only adds clutter on a read-only dashboard). Sorting stays.
- Not yet redeployed. If the rows still do not show at this height, the cause is not layout and the next step is to
  capture the widget's data request in the browser's network tab.

- **PROVED by the owner (2026-12-14):** after the height change, both lists show their rows, with request titles as
  links: Awaiting a decision lists Santana (Suwanee), Querystring (Denver) and The Rollbacks (Portland), sorted by
  departure date; Departing in the next 90 days lists Major Outage (Miami) and Querystring (Boston). The five scores
  read 9, 3, 2, 1 and 3. So W1 to W7, the date window (V1), the module opening the dashboard (V3) and the
  100-percent-coordinator read are proved. Still open on the dashboard: the Traveler-user check (quickstart row 5, V2).
- **What actually fixed the lists:** the component sys_id (the error), then the extra height (the missing rows). The
  full-props change was not needed, but is harmless and stays.

- **PROVED by the owner (2026-12-14), quickstart row 5 (V2, SC-004):** as a Traveler user with no coordinator role the
  module is not shown and the direct URL shows no dashboard and no counts. The role permission is enough.

## Final: Employee Center checks (2026-12-14), quickstart section 4 rows 7 to 12 all passed

- Rows 7 to 12 were done by the owner in Employee Center and all passed: the item shows for a Traveler user (V7) and
  not for a user with no app role (V8, now proved in the real portal as well as by ATF); timed domestic and
  international orders; the policies show and hide fields as designed (V10), with each select starting blank;
  the refusals, including the redirect back to the order form.
- **Verification register V1 to V10: all cleared.** Feature 002 is complete: T015 and T035 are done, 36 of 36 tasks.
- Nothing is deferred. Housekeeping outside this feature, for the owner: the ATF properties are still enabled on the
  dev instance; the owner's two "SC-001" Draft requests are still there; `@types/servicenow/` is gitignored although
  the SDK docs say to commit it.
