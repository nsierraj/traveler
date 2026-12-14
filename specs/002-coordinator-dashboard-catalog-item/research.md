# Research: Coordinator Dashboard and Employee Center Request Item

**Feature**: `002-coordinator-dashboard-catalog-item` | **Date**: 2026-12-12 | **Plan**: [plan.md](plan.md)

Sources:
- SDK 4.14.0 built-in docs (`npx @servicenow/sdk explain <topic>`): `dashboard-api`, `dashboard-guide`,
  `dashboard-filters-guide`, `catalogitemrecordproducer-api`, `service-catalog-guide`,
  `service-catalog-variables-guide`, `cataloguipolicy-api`, `usercriteria-api`, `user-criteria-guide`,
  `acl-api`, `test-api`
- Read-only `now-sdk query` calls against the development instance
- Lessons from feature 001's first ATF run (`CLAUDE.md`, constitution v1.2.0)

> **Verification rule (constitution v1.2.0, Principle V).** Almost everything below about dashboards and record
> producers comes from SDK documentation alone: this project has no working example of either yet. Each such
> behavior is listed in the **Verification register** (R11) and MUST be proved by a test at the early
> deploy checkpoint before the rest of the work relies on it. Feature 001 showed that doc examples can be wrong
> in ways only a run reveals.

## R1. What exists on the instance (read-only)

- **Decision**: build for the development instance reached through the default `now-sdk` credential alias.
- **Findings**:
  - Employee Center (`sn_ex_sp`, v44.4.3), Employee Center Core and Platform Analytics (`sn_app_analytics_w`)
    are installed and active.
  - Catalogs: "Service Catalog" and "Technical Catalog". The Service Catalog has about 25 out-of-box
    categories (Hardware, Software, Services, Office, and so on). None is travel-related.
  - Employee Center taxonomy topics exist (about 21, all IT-oriented, for example Hardware and Software). None is
    travel-related.
- **Rationale**: the spec assumes Employee Center and Platform Analytics are available. They are.

## R2. Dashboard type

- **Decision**: a Platform Analytics dashboard defined with the `Dashboard()` API (`par_dashboard`), one tab
  named "Overview", on a 48-column grid.
- **Rationale**: it's the platform's native dashboard mechanism, and the SDK has a typed API for it
  (Principle VI, platform-first). It reads live table data (FR-005) with no custom code.
- **Alternatives considered**:
  - A custom Service Portal page or widget: more code and no benefit.
  - A Workspace dashboard page: heavier and not requested.

## R3. Dashboard widgets (FR-001 to FR-003, FR-007)

- **Decision**: seven widgets, all reading `x_2344505_traveler_request`:

  | # | Widget | Component | Data |
  |---|---|---|---|
  | W1 | Draft | `single-score` | COUNT where `state=draft` |
  | W2 | Awaiting decision (Submitted) | `single-score` | COUNT where `state=submitted` |
  | W3 | Approved | `single-score` | COUNT where `state=approved` |
  | W4 | Rejected | `single-score` | COUNT where `state=rejected` |
  | W5 | Open international trips | `single-score` | COUNT where `international=true^stateINdraft,submitted` |
  | W6 | Awaiting a decision | `list-simple` | `state=submitted^ORDERBYdeparture_date`, limit 10 |
  | W7 | Departing in the next 90 days | `list-simple` | `state=approved^departure_date>=today^departure_date<=today+90^ORDERBYdeparture_date` |

- **Rationale**:
  - Four separate single-score widgets, not one bar chart by state, so a state with no requests still shows
    **0**. A grouped chart omits empty groups, which would break FR-001 and FR-007.
  - `single-score` needs `showZero: true`, otherwise a zero count renders "No score" (`dashboard-guide`).
  - Lists use `list-simple` (a flat table) with a field-qualified `ORDERBY`, never bare `ORDERBY`.
  - Sorting by soonest departure and the 10-row cap use the widget's `query` and `limit`.
- **Risks** (verified at the checkpoint, R11): the dynamic date expressions in the W7 query; `ORDERBY` on a
  date column; that widgets run as the viewing user.
- **Alternatives considered**: a bar chart by state (rejected: empty groups); a pivot table (rejected:
  the docs list four required props, any of which renders blank if omitted).

## R4. Dashboard access and navigation (FR-006)

- **Decision**:
  - `permissions` grants read to the coordinator role only (`canRead: true`, no write or share). App admins
    reach it through role containment (admin contains coordinator).
  - A module "Coordinator Dashboard" is added under the existing Tour Travel menu, visible to the coordinator
    role, that opens the dashboard.
- **Rationale**: the same role model as feature 001, with no new role (Principle III). The dashboard
  reads through the viewer's own access, so a user with no coordinator role sees nothing even if they reach it.
- **Risks** (verified at the checkpoint): that a role-based permission works and is inherited through
  containment; whether the permission list needs an owner; and what link the module should use to open a
  Platform Analytics dashboard (the SDK docs don't say).
- **Fallback if the module link can't be made to work**: leave the dashboard reachable through Platform
  Analytics' own dashboard list, and note the path in the quickstart. This is a spec-visible change, so it
  needs the owner's sign-off.

## R5. Catalog item type and placement (FR-008)

- **Decision**: a **record producer** (`CatalogItemRecordProducer`) targeting `x_2344505_traveler_request`,
  named "Request Tour Travel", placed in the "Service Catalog" under a **new category "Tour Travel"**, and
  tagged with a **new Employee Center topic "Travel"**.
- **Rationale**:
  - A record producer exists to create a record in a chosen table from a catalog form, which is exactly this
    (`catalogitemrecordproducer-api` "When to Use").
  - The existing categories and topics are all IT-oriented, so reusing one would put travel requests next
    to hardware ones.
  - Employee Center shows items through topics (`assignedTopics`).
- **Alternatives considered**:
  - A standard catalog item with fulfilment tasks: it would create request and task records, which this
    app doesn't need.
  - Reusing the existing "Services" category: avoids creating platform records but muddles the catalog.
- **Risks** (R11): creating `sc_category` and `topic` records from this app's scope (they're platform tables);
  whether an item appears in Employee Center with a topic created this way.
- **Fallback**: use the existing "Services" category and an existing topic, and say so in the quickstart.

## R6. Who can see and order the item (FR-008)

- **Decision**: a **User Criteria** record ("Traveler users") matching the `x_2344505_traveler.user` role,
  referenced by the item's `availableFor`. No `roles` property on the item.
- **Rationale**: the SDK docs say visibility is controlled through User Criteria, never the item's `roles`
  property, which doesn't fully hide the item. Coordinators and admins hold `user` through containment.
- **Risks** (R11): `active: true` MUST be set explicitly, because the Record API applies no defaults and an
  unset flag makes the criteria silently skipped; whether a user without the role can still order by direct
  link.

## R7. Variables, conditional fields and mapping (FR-009, FR-010)

- **Decision**: one variable per form field, mapped to the table field. The full mapping is in
  [data-model.md](data-model.md). Conditional show/hide and "required when" use five **Catalog UI Policies**,
  mirroring the five form UI policies from feature 001 (each controls only its own fields, with
  reverse-if-false). All server rules stay in the table's business rules.
- **Variable types**: single-line text, select box (choices), date, checkbox and multi-line text; a reference
  variable for Traveler, defaulting to the person ordering.
- **Notable choices**:
  - **Estimated total cost** is a single-line text variable. The catalog has no currency variable, and the
    target column is a currency column. How a plain number is written to it is unverified (R11); the pre-insert
    producer script (`prepareOrder`) handles the conversion.
  - **Choice values** are duplicated from the table's choice lists (the stored values must match exactly).
    A test orders the item with every transportation option to prove they match.
- **Rationale**: same rules, same behavior as the form (FR-010), using the catalog's own mechanisms.
- **Alternatives considered**: one catalog client script instead of five policies (rejected: platform-first,
  Principle VI).

## R8. Create, then submit, in one action (FR-011 to FR-014, spec Clarification)

- **Decision**:
  1. The producer's variable mapping creates the request. The existing "Set defaults on insert" rule forces
     `state = draft` and `submitted_by =` the ordering user, whatever was sent. The existing validation rules
     run on this insert, so an invalid order is refused and nothing is created.
  2. A **post-insert script** (a TypeScript module, `src/server/catalog/submit-created-request.ts`) then sets
     `state = submitted` and saves. The existing state model decides whether the Draft → Submitted move is
     allowed (it is, for the submitter).
  3. If that second step fails, the script **deletes the just-created Draft** and tells the user, so the order
     results in one Submitted request or in none (FR-012).
  4. The confirmation redirects to the created request (`redirectUrl: 'generatedRecord'`).
- **Rationale**:
  - The record producer docs say never to call `update()` or `setAbortAction()` before insert, and to use the
    post-insert script for follow-up updates.
  - Reusing the lifecycle means no new way to set a state (Principle IV).
- **Risks** (R11): what the user sees when the insert is aborted by a business rule, and whether the
  post-insert script still runs (it must not act on a record that doesn't exist: guard on a valid record);
  whether the save from the post-insert script goes through the same rules.
- **Alternatives considered**:
  - Setting `state = submitted` directly in the producer script: rejected, because the insert rule
    overwrites it and bypassing the lifecycle would break Principle IV.
  - Leaving a Draft on failure: rejected by the spec (FR-012, "one or none").

## R9. Rules that must hold on every path (FR-016; constitution v1.2.0)

- **Decision**: add **no new rule path**. Every rule is already enforced in the table's business rules
  (feature 001), which run for any server-side insert including the catalog producer's:
  validation (V1 to V4b), clearing of inapplicable fields, `submitted_by`, forced initial state, and the
  state model on update. The catalog's UI policies are a convenience only.
- **How it's proved**: ATF tests place orders through the catalog with rule-breaking values and assert that no
  request is created, and that a forged State or Submitted by is ignored (see
  [contracts/catalog-item.md](contracts/catalog-item.md)).
- **Residual gap (same as feature 001)**: a script that writes records directly bypasses record ACLs. This
  feature adds none.

## R10. Demo data (FR-018)

- **Decision**: add five demo requests so every state is populated: Draft (existing), Submitted (2), Approved
  (2, departing within about 90 days of install), Rejected (1). They are `Record()` definitions with
  `installMethod: 'demo'`, built like feature 001's demo records (they set `submitted_by`, `state_model` and,
  here, `state` themselves because business rules don't run when package records install).
- **Limit**: demo dates are fixed, so "departing within 90 days of install" holds only close to the install
  date. They are illustrative.

## R11. Verification register: behaviors taken from docs, not yet proved

Each row MUST pass a test at the checkpoint (plan Phase 2) before dependent work proceeds.

| # | Claim relied on | Source | How it's verified |
|---|---|---|---|
| V1 | `single-score` with `showZero` shows 0, and the dynamic date query in W7 works | `dashboard-guide` | Manual smoke on the deployed dashboard with the demo data and with an empty filter |
| V2 | A dashboard permission by role works and is inherited through role containment | `dashboard-api` | ATF visibility test per role (coordinator, admin, user, no role); fall back to a read-only query of the permission records |
| V3 | A module can open the dashboard | none in the SDK docs | Manual: click the module as a coordinator |
| V4 | A record producer insert aborted by a business rule creates nothing, and shows a usable message | none | ATF: order with Return before Departure; assert no record |
| V5 | The post-insert script can submit the new Draft as the ordering user, and the state model allows it | `catalogitemrecordproducer-api` | ATF: order a valid request; assert `state=submitted`, `submitted_by` = the user |
| V6 | A plain amount can be written into the currency column `estimated_cost` | none | ATF: order with a cost; read it back |
| V7 | `sc_category` and `topic` records can be created from this scope, and the item then shows in Employee Center | `service-catalog-guide` | Manual: open Employee Center as a role holder and find the item; ATF `openRecordProducer` |
| V8 | An item with `availableFor` user criteria is hidden from, and not orderable by, users without the role | `user-criteria-guide` | ATF as a no-role user: item not visible, order refused |
| V9 | Variables map to fields, including checkbox to boolean and reference with a current-user default | `service-catalog-variables-guide` | ATF: order for each transportation type and read the record back |
| V10 | Catalog UI policies show and require the right variables | `cataloguipolicy-api` | ATF `fieldStateValidation`-style checks do not apply to catalog items; manual smoke per policy |

## R12. Testing

- **Decision**: ATF tests in Fluent, added to the existing "Traveler Regression" suite, using the catalog steps
  (`openRecordProducer`, `setVariableValue`, `submitRecordProducer`) and role-specific test users, as in feature 001.
  The dashboard's rendering and the Employee Center experience are manual smoke checks (V1, V3, V7, V10),
  because no ATF step inspects Platform Analytics widget contents.
- **Rules carried from feature 001**: each test creates and impersonates its own users, no step bypasses
  security, `.now.ts` files can't use helpers or shorthand properties, UI actions and records are referenced with
  `Now.ref`, and tests run only after an owner-approved deploy.

## R13. Early deploy checkpoint (constitution v1.2.0, Principle V)

- **Decision**: after the Foundational phase (skeleton dashboard, skeleton catalog item, access, navigation),
  stop for an **owner-approved deploy and a smoke test of one ATF test per access role** (coordinator,
  Traveler user, user with no app role), and clear **V1 to V9** from the register (V10, the per-policy visibility,
  is cleared at the final deploy), before building the full dashboard or the full variable set. To make that
  possible, the Foundational skeleton includes: a dashboard with one score and the W7 date-window list, its
  permission and module; and an item with the title, artist, Traveler, dates, Transportation, International and
  estimated-cost variables, its category, topic and audience, and the submit-or-delete script.
- **Rationale**: in feature 001 nothing ran until all code was written, and every integration problem
  surfaced at once.
