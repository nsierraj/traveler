# Quickstart & Validation: Coordinator Dashboard and Employee Center Item

**Feature**: `002-coordinator-dashboard-catalog-item` | **Plan**: [plan.md](plan.md)

A run and validation guide. Design details are in [data-model.md](data-model.md) and [contracts/](contracts/).
Per constitution v1.2.0 there are **two deploys**: an early checkpoint after the Foundational phase, and the
final one.

## Prerequisites

- Node.js 20+, `npm install` done, and `npm run types` run against the instance.
- The default credential alias (`npx now-sdk auth --list`) points to the development instance, which has
  Employee Center and Platform Analytics active.
- Feature 001 is deployed (roles, table, rules, demo users).
- ATF is enabled on the instance (the owner switches on `sn_atf.runner.enabled`), and the Client Test Runner is
  open in a browser while the suite runs.

## 1. Build (before every deploy)

```bash
npm run build
```

Expected: zero errors. Commit any `src/fluent/generated/keys.ts` change.

## 2. Early checkpoint (after the Foundational phase)

**Owner-approved deploy only.** Deploy, then run the checkpoint ATF tests: one per access role (coordinator,
Traveler user, user with no app role).

```bash
npm run deploy
npx @servicenow/sdk cicd testsuite run --test-suite-name "Traveler Regression" -o json
```

(The CI command needs `sn_atf.schedule.enabled` too; otherwise run the suite from the instance UI.)

Expected: the checkpoint tests pass, and rows **V1 to V9** of the verification register
([research.md](research.md) R11) are cleared (V10, the per-policy visibility, is cleared at the final deploy).
Some of them are manual: with the skeleton deployed, a coordinator checks the dashboard and the module (V1, V3),
and a role holder looks for the item in Employee Center (V7). Anything that fails is fixed before the full
dashboard or variable set is built.

## 3. Final deploy and automated tests

```bash
npm run build && npm run deploy
```

Run the whole "Traveler Regression" suite from the instance UI. Expected: every test passes, including all the
tests in both contracts' "Required tests" tables.

## 4. Manual smoke checks (map to the success criteria)

| # | Steps | Expected | Criterion |
|---|---|---|---|
| 1 | As a coordinator, open Tour Travel › Coordinator Dashboard, with the demo data | Each of the four state scores is at least 1; both lists have rows | SC-006 |
| 2 | Time yourself: open the dashboard and open the first awaiting request | Under 30 seconds | SC-001 |
| 3 | Compare each score with the Travel Requests list filtered by that state | They match exactly | SC-005 |
| 4 | Filter to a state with no requests (or use an empty instance) | The score shows 0; the list shows an empty message; no error | FR-007 |
| 5 | As a Traveler user (no coordinator role), look for the module **and** open the dashboard's direct URL (`/now/platform-analytics-workspace/dashboards/params/edit/false/sys-id/<dashboard sys_id>`) | The module isn't there, and the URL shows no dashboard and no counts. If the score widgets still count rows the user couldn't read in a list, the permission isn't stopping them (V2): report it | SC-004 |
| 6 | As an app admin, open the dashboard | It works | US3 #2 |
| 7 | As a Traveler user, open Employee Center and find **Request Tour Travel** | It's there | V7, US2 #1 |
| 8 | Order a domestic request; time it | Created and Submitted in under 3 minutes; confirmation links to it | SC-002 |
| 9 | Repeat with International trip checked | Under 4 minutes; passport date required | SC-002 |
| 10 | Cycle Transportation, International and Purpose | Only the applicable variables show and are required (policies C1 to C5) | V10 |
| 11 | Order with Return before Departure | Refused with a message naming the rule; no request created. Seen on the 2026-12-14 dev check: "Return date must be on or after the departure date.", plus an unwanted blue "Record not found" banner (see decisions.md). After the redirect change, the user should land back on the order form instead, with the refusal message on top; report what you see. The same check for negative mileage, a too-early passport and a show date outside the trip is manual, because the four server-refusal ATF tests are inactive | SC-003 |
| 12 | As a user with no app role, look in Employee Center | The item isn't there | US2 #8 |

## 5. Clean up

Removing demo data, the item or the dashboard from the instance is the owner's call. Never delete Fluent
definitions to "clean up": removing one ships a delete record on upgrade (constitution Principle II).
