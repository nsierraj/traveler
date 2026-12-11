# Quickstart & Validation: Tour Travel Requests

**Feature**: `001-tour-travel-requests` | **Plan**: [plan.md](plan.md)

This is a run and validation guide. It proves the feature works end to end on the development
instance. Design details are in [data-model.md](data-model.md) and [contracts/](contracts/).

## Prerequisites

- Node.js 20+, and `npm install` has been run.
- The default credential alias (`npx now-sdk auth --list`) points to the development instance whose
  vendor prefix matches the scope (`2344505`).
- The signed-in instance user can install apps and run ATF.

## 1. Build (required before every deploy)

```bash
npm run build
```

Expected:
- Zero errors.
- `src/fluent/generated/keys.ts` was created or updated; commit it.
- Confirm the Estimated total cost field built as a currency column (see research R4).

## 2. Deploy (only when the project owner asks)

```bash
npm run deploy
```

Expected: the app "Traveler" installs, including demo data, on the instance. All seven demo
requests have `submitted_by` and `state_model` populated (see
[data-model.md](data-model.md#demo-records)).

## 3. Automated tests

```bash
npx @servicenow/sdk cicd testsuite --help    # confirm exact flags first
npx @servicenow/sdk cicd testsuite run --test-suite-name "Traveler Regression" -o json
```

Expected: every test passes. The suite covers each "Required tests" table in:
- [contracts/access-control.md](contracts/access-control.md)
- [contracts/lifecycle.md](contracts/lifecycle.md)
- [contracts/form-behavior.md](contracts/form-behavior.md)
- the validation rules V1 to V4 in [data-model.md](data-model.md)

## 4. Manual smoke checks (map to the success criteria)

Use test users that hold the app roles. Never use real people's data.

| # | Steps | Expected | Criterion |
|---|---|---|---|
| 1 | As a `user`, open **Tour Travel › Travel Requests** › New. Fill in a domestic Flight request and Submit. Time it | Saves as Submitted in under 3 minutes | SC-001 |
| 2 | Repeat with International trip checked | Under 4 minutes; the passport date is required | SC-001 |
| 3 | Try Return before Departure; Show date outside the trip; passport expiring before Return | Each save is refused, and the message names the rule | SC-002 |
| 4 | As two different `user` accounts, check the list and open each other's request by URL | Neither sees the other's request | SC-003 |
| 5 | As a `coordinator`, filter the list on State = Submitted and approve one request | Done in under 1 minute; state is Approved | SC-004 |
| 6 | Cycle Transportation through all 3 values, each with International on and off | Only the applicable fields show, in all 6 combinations | SC-005 |
| 7 | As an `admin`, open the list after install | 7 demo requests are present (Berlin, Austin, London, Nashville, Chicago, Los Angeles, Seattle) and each opens and saves without errors | SC-006 |

## 5. Clean up

Removing demo data or the app from the instance is the owner's call. Never delete Fluent definitions
to "clean up". See the constitution, Principle II.
