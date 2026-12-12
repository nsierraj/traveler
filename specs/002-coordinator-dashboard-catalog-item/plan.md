# Implementation Plan: Coordinator Dashboard and Employee Center Request Item

**Branch**: `002-coordinator-dashboard-catalog-item-plan` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/002-coordinator-dashboard-catalog-item/spec.md`

## Summary

Two new entry points on top of feature 001's Travel Request table, with **no schema change**:

| Entry point | Mechanism |
|---|---|
| **Coordinator dashboard** | A Platform Analytics dashboard (`Dashboard()`): five single-score widgets (four states, open international) and two lists (awaiting decision; departing in 90 days). Read-only. Permission by coordinator role. A module under the Tour Travel menu opens it. |
| **"Request Tour Travel" in Employee Center** | A record producer on the Travel Request table, in a new "Tour Travel" category with a new "Travel" Employee Center topic, visible through user criteria to Traveler user role holders. Eighteen variables, five catalog UI policies, and a post-insert script that submits the new Draft (deleting it if that fails). |
| **Demo data** | Five more demo requests so every state is populated. |

The item adds **no rule of its own**: every validation, ownership and lifecycle rule is already enforced in the
table's business rules (feature 001), which run for the producer's insert. Research is in
[research.md](research.md).

Almost everything here is taken from SDK docs and has not been proved on this instance. Per constitution
v1.2.0 the plan therefore has an **early owner-approved deploy and a smoke test** after the Foundational phase,
and a **verification register** ([research.md](research.md) R11) of ten behaviors that must be proved by a test
before the work relies on them.

## Technical Context

**Language/Version**:
- TypeScript, for Fluent `.now.ts` definitions and server modules
- Server runtime: the app default `es_latest`

**Primary Dependencies**:
- `@servicenow/sdk` 4.14.0 and `@servicenow/glide` 27.0.5, both pinned
- Platform: Platform Analytics (`sn_app_analytics_w`) and Employee Center (`sn_ex_sp`); both are active on the dev
  instance

**Storage**: the instance database. No new table. New platform records: `par_dashboard`, `sc_cat_item_producer`
(with its variables and UI policies), `user_criteria`, `sc_category`, `topic`, `sys_app_module`.

**Testing**:
- ATF in Fluent (catalog steps `openRecordProducer`, `setVariableValue`, `submitRecordProducer`; role-specific
  users), added to the "Traveler Regression" suite
- Manual smoke checks for what ATF can't see: dashboard rendering and the Employee Center experience
- Build gate `npm run build`; `--frozenKeys` in CI when CI exists

**Target Platform**: ServiceNow Brazil release (patch 2); development instance via the default credential alias.

**Project Type**: ServiceNow scoped application (Fluent / now-sdk). Single project; extends feature 001.

**Performance Goals**: none beyond SC-001 and SC-002 (task times). The dashboard runs a handful of aggregate and
list queries on every open.

**Constraints**:
- The item MUST NOT add a way around any feature 001 rule (FR-016).
- No new personal data (FR-017).
- Visibility through user criteria, never the item's `roles` property (SDK guidance).
- Dashboard `single-score` widgets need `showZero: true`; `columns` is a comma-separated string.
- `.now.ts` files can't use helper functions, shorthand properties or dynamic `Now.ID` keys.
- Public repository: no instance URLs or credentials.

**Scale/Scope**: about 10 to 100 users. Size: 1 dashboard (7 widgets), 1 module, 1 record producer with 18
variables and 5 UI policies, 1 user criteria, 1 category, 1 topic, 5 demo requests, about 14 ATF tests.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Evaluated against constitution **v1.2.0**.

| Principle | Gate | Pre-research | Post-design |
|---|---|---|---|
| **I. Fluent Source of Truth** (NON-NEGOTIABLE) | Every artifact is in `src/fluent/` and `src/server/`, using a typed API where one exists. Server logic in TS modules; `Now.include` only for string-only fields | ✅ | ✅ Typed APIs: `Dashboard`, `CatalogItemRecordProducer`, the variable types, `CatalogUiPolicy`, `Test`, `TestSuite`. `Record()` only for `user_criteria`, `sc_category`, `topic` and `sys_app_module` (no typed API), and the demo requests. The post-insert script is a TypeScript module (the producer accepts a function) |
| **II. Stable Record Identity & Deliberate Deletion** | `Now.ID` on every record, no invented sys_ids, `keys.ts` committed, no deletion unconfirmed | ✅ | ✅ Static keys only. Existing catalog and topic IDs found with `now-sdk query`, never invented. This feature deletes no definition |
| **III. Traveler Privacy & Least Privilege** (NON-NEGOTIABLE) | Personal data justified; explicit ACLs (record **and field-level**); app roles; own-records-only; no personal data in logs; rules that must hold on every path also in a business rule | ✅ Spec FR-016, FR-017 | ✅ No new table, so no new ACLs; the dashboard and item add no new data. The dashboard shows no passport value, justification or cost. Every rule on every path is already in business rules (R9), and the item's ATF tests prove it. Access reuses the three app roles (dashboard permission by role; item audience by user criteria). The post-insert script logs nothing personal |
| **IV. Tour-Anchored Request Integrity** | Tour-related purposes need a tour; state model server-enforced; validation server-side; auditable | ✅ | ✅ The tour rules stay in the table's rules and in the item's C5 policy (convenience). The submit step goes through the state model; the item never sets a state directly (R8). Audit comes from the table's `audit: true` |
| **V. Verified Build Before Deploy** | Build passes before deploy; deploy only on request; ATF for ACLs, enforcing rules and privacy paths; **early deploy checkpoint after Foundational; doc-only behavior proved by a test** | ✅ | ✅ **Phase 2 ends in an owner-approved deploy and a smoke test, one ATF test per role** (R13). The verification register (R11) lists ten doc-only behaviors, each with the test that proves it. Both contracts list their required tests |
| **VI. Platform-First Simplicity** | Built-in features before custom code; YAGNI | ✅ | ✅ Platform Analytics dashboard, record producer, catalog UI policies, user criteria and a category and topic, rather than a custom page, script or widget. The only custom code is the 20-line submit-or-delete post-insert module. No cost totals, no approve-from-dashboard (out of scope) |

**Result**: PASS before research and after design. No violations, so the Complexity Tracking table is empty.

## Project Structure

### Documentation (this feature)

```text
specs/002-coordinator-dashboard-catalog-item/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Phase 0: decisions R1–R13 and the verification register
├── data-model.md        # Phase 1: no schema change; variable mapping, policies, demo data
├── quickstart.md        # Phase 1: two deploys, ATF, manual smoke checks
├── contracts/
│   ├── dashboard.md     # Widgets, queries, access, required tests
│   └── catalog-item.md  # Item, order flow, every-path rules, required tests
├── checklists/
│   └── requirements.md  # Spec quality checklist
└── tasks.md             # Phase 2 (/speckit-tasks; not created here)
```

### Source Code (repository root)

Added to feature 001's layout; paths that already exist are edited, not recreated. The first
Foundational task re-checks the Fluent folders before creating files.

```text
src/
├── fluent/
│   ├── dashboards/
│   │   └── coordinator-dashboard.now.ts       # Dashboard (7 widgets, role permission)
│   ├── catalog/
│   │   ├── catalog-taxonomy.now.ts            # sc_category "Tour Travel" and topic "Travel" (Record)
│   │   ├── traveler-user-criteria.now.ts      # user_criteria for role user (Record)
│   │   ├── request-tour-travel.now.ts         # CatalogItemRecordProducer + 18 variables
│   │   └── request-tour-travel-ui-policies.now.ts   # C1–C5
│   ├── navigation/
│   │   └── application-menu.now.ts            # EDIT: add the Coordinator Dashboard module
│   ├── demo/
│   │   └── demo-requests-states.now.ts        # 5 requests across Submitted/Approved/Rejected
│   └── tests/
│       ├── dashboard.now.ts                   # role visibility, demo-data counts
│       ├── catalog-item.now.ts                # orders, refusals, access
│       └── suite.now.ts                       # EDIT: add the new tests
└── server/
    └── catalog/
        └── submit-created-request.ts          # post-insert: Draft → Submitted, delete on failure
```

**Structure Decision**: extend feature 001's single-project layout. Dashboards and the catalog get their own
folders under `src/fluent/` (kebab-case, by artifact type, per the constitution). There is no separate test
tree; ATF tests are Fluent metadata that run on the instance.

## Complexity Tracking

One deviation, found by `/speckit-analyze` (2026-12-12) and justified here.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Principle V (early smoke test; verify doc-only behavior before relying on it): the Foundational checkpoint's smoke test and the manual checks V1, V3, V7 are **not run before Phase 3 begins** in the unattended run | The owner is away for the day, delegated an unattended run, and the ATF catalog tests and dashboard checks need a browser Client Test Runner and a person. The checkpoint deploy still happens (dev instance) and its structural results are verified read-only | Stopping at the checkpoint until the owner returns would lose the whole day. **Mitigations:** every doc-only behavior stays labelled unverified in `decisions.md`; the checkpoint tests are written and run first thing when the owner returns; the implementation PR is **not merged** until they pass; later phases only add what the checkpoint skeleton already proved structurally |
