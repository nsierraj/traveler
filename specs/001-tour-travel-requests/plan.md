# Implementation Plan: Tour Travel Requests

**Branch**: `001-tour-travel-requests-plan` | **Date**: 2026-12-11 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-tour-travel-requests/spec.md`

## Summary

Glide Records Music artists and crew submit travel requests in a ServiceNow scoped app. Tour
coordinators approve or reject them.

The app is built entirely in Fluent source (ServiceNow SDK 4.14.0, scope `x_2344505_traveler`) on one
standalone table, `x_2344505_traveler_request`. It relies on platform features wherever one exists:

| Concern | Mechanism |
|---|---|
| Lifecycle | A **State Model** (Draft → Submitted → Approved/Rejected, plus Rejected → Submitted), gated by role-aware transition conditions and enforced through `global.STTRMModel` |
| Conditional mandatory fields | **Data Policies** |
| Show/hide on the form | **UI Policies** |
| Cross-field date checks and clearing non-applicable values | Two `before` **Business Rules**, with logic in TypeScript modules |
| Access | Three app roles, explicit **ACLs** and a **Security Data Filter** for row-level privacy |
| Actions | **UI Actions** for Submit, Approve and Reject |
| Layout and navigation | A four-section **Form** and an **Application Menu** |
| Demo data | Seven requests and three made-up users |

Behaviour is verified by an ATF suite, "Traveler Regression". Research is in
[research.md](research.md).

## Technical Context

**Language/Version**:
- TypeScript, for Fluent `.now.ts` definitions and server modules
- Plain JavaScript files through `Now.include` for State Model condition scripts, which are
  string-only fields
- Server runtime: the app default `es_latest`

**Primary Dependencies**:
- `@servicenow/sdk` 4.14.0 and `@servicenow/glide` 27.0.5, both pinned
- Platform: `global.STTRMModel` (state models)

**Storage**: the ServiceNow instance database. One custom table, plus platform metadata tables
(`sys_security_acl`, `sys_data_policy2`, `sys_ui_policy`, `sttrm_*`, and others).

**Testing**:
- ATF, defined in Fluent (`Test`, `TestSuite`) and run with `npx @servicenow/sdk cicd testsuite run`
- Build gate: `npm run build`; `--frozenKeys` in CI

**Target Platform**: ServiceNow Brazil release (patch 2). Development instance: the default
credential alias, whose vendor prefix matches the scope (research R1).

**Project Type**: ServiceNow scoped application (Fluent / now-sdk). Single project.

**Performance Goals**: interactive form and list use at standard platform responsiveness. No custom
performance targets beyond SC-001 and SC-004, which measure task time, not latency.

**Constraints**:
- Table names are at most 30 characters (R2).
- No personal data in logs or messages.
- Platform-native mechanisms first (Principle VI).
- No changes to existing dependency versions.
- Public repository: no instance URLs or credentials.

**Scale/Scope**:
- Users: an independent label with roughly 10–100 users.
- Volume: up to a few thousand requests a year.
- Size: 1 table, 3 roles, 8 ACLs (6 record, 2 field), 1 data filter, 5 UI policies, 5 data
  policies, 5 business rules, 1 state model, 3 UI actions, 1 menu, about 30 ATF tests.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Evaluated against constitution **v1.1.0**.

| Principle | Gate | Pre-research | Post-design |
|---|---|---|---|
| **I. Fluent Source of Truth** (NON-NEGOTIABLE) | Every artifact is defined in `src/fluent/` and `src/server/`, using a typed API where one exists. `Record()` is used only where no API exists. Server logic is in TS modules; `Now.include` only for string-only fields | ✅ Planned | ✅ Typed APIs: `Table`, `Role`, `Acl`, `Form`, `UiPolicy`, `DataPolicy`, `BusinessRule`, `StateModel`, `UiAction`, `ApplicationMenu`, `CrossScopePrivilege`, `Test` and `TestSuite`. `Record()` only for security attribute, data filter and demo data (no typed APIs). `GenericColumn` for currency is the documented escape hatch (R4). `Now.include` only for `conditionScript` |
| **II. Stable Record Identity & Deliberate Deletion** | `Now.ID` on every record, no invented sys_ids, `keys.ts` committed | ✅ | ✅ All references use exported variables or `Now.ref`. Demo users get `Now.ID` keys; there are no hard-coded sys_ids |
| **III. Traveler Privacy & Least Privilege** (NON-NEGOTIABLE) | Personal data justified; explicit ACLs for every operation; app-scoped roles; own-records-only by default; no personal data in logs; server-side enforcement | ✅ Spec FR-006, FR-017–FR-022 | ✅ ACLs A1–A6 cover create, read, write and delete. A7/A8 make the ownership and model fields admin-only. The data filter does row-level filtering. Personal data (`traveler`, `submitted_by`, `passport_expiration`) is justified in spec FR-006 and data-model.md. Error messages contain no personal data. `submitted_by` is set on the server (R10). Platform `admin` isn't relied on |
| **IV. Tour-Anchored Request Integrity** | Tour-related purposes are tied to a tour; the state model is server-enforced; validation is server-side; date handling is explicit; changes are auditable | ✅ | ✅ V2a/V2b apply to `tour_leg` and `festival` (the v1.1.0 definition). The State Model + `STTRMModel` enforces transitions on every update path, and "Set defaults on insert" forces `draft` on creation. Data Policy and a BR validate on the server. Dates are date-only with `GlideDate` comparisons (R5; no date/time values, so the `GlideDateTime` rule is met by having none). `audit: true` |
| **V. Verified Build Before Deploy** | Build passes before deploy; deploy only on request; ATF for every ACL, enforcing BR and privacy path | ✅ | ✅ quickstart.md requires the build gate and deploy-on-request. Each contract lists the required tests; the suite is "Traveler Regression" |
| **VI. Platform-First Simplicity** | Built-in features before custom code; YAGNI | ✅ | ✅ State Model rather than a hand-rolled BR; Data Policy rather than scripted presence checks; Security Data Filter rather than a query BR. Not extending `task`, and no approval engine (R3, R6). BRs only where the platform can't express the rule (cross-field comparisons, clearing) |

**Result**: PASS before research and after design. No violations, so the Complexity Tracking table is
empty.

## Project Structure

### Documentation (this feature)

```text
specs/001-tour-travel-requests/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Phase 0: decisions R1–R14
├── data-model.md        # Phase 1: table, choices, validation, state transitions
├── quickstart.md        # Phase 1: build/deploy/test and smoke checks
├── contracts/
│   ├── access-control.md   # Roles, ACL matrix, data filter
│   ├── lifecycle.md        # UI actions, state model, refused changes
│   └── form-behavior.md    # Form layout, UI and data policies, navigation
├── checklists/
│   └── requirements.md  # Spec quality checklist
└── tasks.md             # Phase 2 (/speckit-tasks; not created here)
```

### Source Code (repository root)

Files are grouped by artifact type in kebab-case folders, per the constitution's Platform &
Technology Constraints. The first task creates the `src/` scaffolding (research R14).

```text
src/
├── fluent/
│   ├── tsconfig.json
│   ├── index.now.ts
│   ├── generated/
│   │   └── keys.ts                      # build-generated; committed
│   ├── tables/
│   │   └── travel-request.now.ts        # Table + columns + choices
│   ├── roles/
│   │   └── roles.now.ts                 # user, coordinator, admin
│   ├── acls/
│   │   └── travel-request-acls.now.ts   # A1–A8
│   ├── security/
│   │   └── travel-request-data-filter.now.ts  # Security attribute + data filter
│   ├── forms/
│   │   └── travel-request-form.now.ts   # 4 sections, default view
│   ├── ui-policies/
│   │   └── travel-request-ui-policies.now.ts  # P1–P5
│   ├── data-policies/
│   │   └── travel-request-data-policies.now.ts  # D1–D5
│   ├── business-rules/
│   │   └── travel-request-rules.now.ts  # insert defaults, clear, validate, assign model, enforce
│   ├── state-models/
│   │   ├── travel-request-lifecycle.now.ts  # StateModel + CrossScopePrivileges
│   │   └── conditions/                  # *.js condition scripts (Now.include)
│   ├── ui-actions/
│   │   └── travel-request-actions.now.ts  # Submit, Approve, Reject
│   ├── navigation/
│   │   └── application-menu.now.ts      # Tour Travel › Travel Requests
│   ├── demo/
│   │   ├── demo-users.now.ts            # 3 made-up users + role grants
│   │   └── demo-requests.now.ts         # 7 requests
│   └── tests/
│       ├── access-control.now.ts
│       ├── lifecycle.now.ts
│       ├── validation.now.ts
│       ├── form-behavior.now.ts
│       └── suite.now.ts                 # "Traveler Regression"
└── server/
    ├── tsconfig.json
    ├── travel-request/
    │   ├── set-insert-defaults.ts
    │   ├── clear-inapplicable-fields.ts
    │   └── validate-travel-request.ts
    ├── state-model/
    │   ├── assign-model.ts
    │   └── enforce-transition.ts
    └── ui-actions/
        ├── submit.ts
        ├── approve.ts
        └── reject.ts
```

**Structure Decision**:
- Use the SDK's standard single-project layout: `fluentDir` is `src/fluent` and `serverModulesDir`
  is `src/server`, both defaults in `now.config.json`.
- There is no separate test tree. ATF tests are Fluent metadata under `src/fluent/tests/` and run on
  the instance.

## Complexity Tracking

No Constitution Check violations, so there is nothing to justify.
