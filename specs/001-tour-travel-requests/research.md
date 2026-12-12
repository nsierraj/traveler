# Research: Tour Travel Requests

**Feature**: `001-tour-travel-requests` | **Date**: 2026-12-11 | **Plan**: [plan.md](plan.md)

Sources:
- SDK 4.14.0 built-in docs (`npx @servicenow/sdk explain <topic>`): `table-api`, `table-guide`,
  `genericcolumn-api`, `state-model-guide`, `business-rule-guide`, `data-policy-guide`,
  `ui-policy-guide`, `acl-api`, `security-guide`, `role-api`, `form-api`, `form-layout-guide`,
  `applicationmenu-api`, `record-api`, `test-api`, `atf-guide`, `ci-integration`, `module-guide`,
  `now-id-guide`
- Read-only `now-sdk query` calls against the target instance

## R1. Target instance

- **Decision**: develop against the default `now-sdk` credential alias. Instance details stay out of
  this public repo.
- **Rationale**:
  - Its vendor prefix (`glide.appcreator.company.code`) matches the scope `x_2344505_traveler`.
    The other configured instance's prefix doesn't.
  - The scope isn't installed there yet, so there's no collision.
  - Release: Brazil (`glide-brazil-08-25-2026`, patch 2).
  - Every platform table this design needs exists on it: `sttrm_model`, `sys_data_policy2`,
    `sys_security_data_filter`, `sys_atf_test`.
  - `global.STTRMModel` is present with public access.
- **Alternatives considered**: the other configured instance, rejected because its vendor prefix
  doesn't match the scope.

## R2. Table name

- **Decision**: name the table `x_2344505_traveler_request` (26 characters), labelled "Travel Request".
- **Rationale**: the build enforces a 30-character limit on table names (`table-guide`). The obvious
  name, `x_2344505_traveler_travel_request`, is 33 characters and fails.
- **Alternatives considered**:
  - `x_2344505_traveler_trip`: shorter, but drifts from the product language.
  - `x_2344505_traveler_tr`: cryptic.

## R3. Base table

- **Decision**: a standalone table that doesn't extend `task`.
- **Rationale**:
  - The PRD and spec ask for one simple table. `task` would bring dozens of unused fields, its own
    state choices, assignment semantics and inherited ACLs, all of which would have to be overridden.
  - Auditing (FR-008) is available directly through the table's `audit: true`.
- **Alternatives considered**: extending `task` to get `number`, `opened_by`, approvals and activity.
  Rejected under Principle VI (YAGNI): none of those features are in the spec.

## R4. Column types

- **Decision**:

  | Column type | Fields |
  |---|---|
  | `StringColumn` | Title, Artist/act, Tour name, Destination city |
  | `ChoiceColumn` | State, Purpose, Transportation, Flight class, Rental car size |
  | `ReferenceColumn` → `sys_user` | Traveler, Submitted by |
  | `DateColumn` | Departure, Return, Show date, Passport expiration |
  | `IntegerColumn` (`min: 0`) | Mileage estimate |
  | `BooleanColumn` | International trip, Visa required |
  | `MultiLineTextColumn` | Business justification |
  | `GenericColumn({ columnType: 'currency' })` | Estimated total cost |

- **Rationale**:
  - The SDK has no dedicated currency column type. `GenericColumn` is the documented escape hatch
    for any glide internal type.
  - A ServiceNow `currency` field stores both the amount and the currency code, which is what the
    "currency amount" in FR-001 needs.
- **Risk**: the `currency` column type is not covered by the SDK docs. The first `npm run build` and
  install must confirm that the field renders with a currency selector.
  - **Fallback**: `DecimalColumn` plus a `ChoiceColumn` currency code. This would be a spec-visible
    change and needs the owner's sign-off.
- **Alternatives considered**: `DecimalColumn` only, as the original PRD had it. The owner rejected
  this in favour of currency.

## R5. Dates and time zones

- **Decision**:
  - Store all four dates as date-only (`DateColumn`, `glide_date`).
  - Server-side comparisons use `GlideDate` values, comparing calendar dates with no time-of-day.
- **Rationale**:
  - Departure, return, show and passport-expiry are calendar dates, read in local terms: "the show
    is on 12 March", whatever the time zone. Storing them as date/time would make them shift
    between time zones when displayed.
  - Principle IV's `GlideDateTime` rule covers *date/time* values. This feature has none, so
    using date-only storage is how it complies.
  - `gs.nowDateTime()` is not used anywhere.
- **Alternatives considered**: `DateTimeColumn` with a venue time-zone field. That's over-scoped for v1,
  since the spec has no times of day.

## R6. Enforcing the request lifecycle

- **Decision**: build the lifecycle as a platform **State Model** on the custom table, following
  the `state-model-guide` "custom table workflow":
  1. Add a hidden `state_model` reference field (→ `sttrm_model`) to the table.
  2. `StateModel({ table: 'x_2344505_traveler_request', stateField: 'state', … })` with states
     `draft` (initial), `submitted`, `approved` and `rejected`, and four transitions:
     - draft → submitted
     - rejected → submitted
     - submitted → approved
     - submitted → rejected
  3. Gate each transition with a `conditionScript` (`Now.include`, returns a boolean) that checks
     who is acting:
     - Submit and resubmit: the submitter or an app admin.
     - Approve and reject: a coordinator or an app admin.
  4. A `before`/`insert` business rule assigns the model to new records. It always overwrites any
     supplied value.
     - The State Model only governs *updates*. Creation is covered by the "Set defaults on insert"
       rule (R10), which forces `state = draft`.
     - Without it, a REST or import insert could create a request that's already Approved,
       breaking Principle IV.
  5. A generic `before`/`update` enforcement rule calls `global.STTRMModel.evaluateTransition`.
     It contains no gate-specific logic.
  6. `CrossScopePrivilege` records:
     - `read` on `sttrm_model`, `sttrm_state`, `sttrm_state_transition` and
       `sttrm_transition_condition`
     - `execute` on the `STTRMModel` script include
     - `write` on the target table, as the guide lists
- **Rationale**:
  - The SDK docs make it a critical rule that transition gating belongs in a State Model, never in
    a business rule that calls `setAbortAction`.
  - The State Model is declarative and auditable (Principle VI, platform-first), and it satisfies
    Principle IV's server-enforced transitions.
  - The instance has `sttrm_*` and a public `global.STTRMModel` (R1).
- **Alternatives considered**:
  - A single `before` business rule with an allowed-transitions map. It's simpler, but it directly
    breaks the SDK's documented rule.
  - The platform approval engine (`sysapproval_approver`) plus Flow. That's heavier than one
    approve/reject decision by any coordinator.

## R7. How users change state

- **Decision**:
  - State is read-only on the form.
  - It changes only through three UI actions:
    - **Submit**: shown when the request is draft or rejected and the user is the submitter or an
      app admin.
    - **Approve** and **Reject**: shown when the request is submitted and the user is a
      coordinator or an app admin.
  - Each action's server script (a module in `src/server/`) sets `state` and saves.
  - The State Model (R6) still enforces the transitions on every path: UI, REST and imports.
- **Rationale**:
  - Buttons make the next step obvious (SC-004 asks for approval in under a minute).
  - Coordinators don't need record-level write access to act, which keeps the ACL surface small (R11).
- **Risk**: the design assumes the Approve and Reject buttons appear for coordinators on a form they
  can't edit. The button-click ATF tests (contracts/lifecycle.md) verify this.
  - **Fallback**: if the buttons don't appear, add a coordinator write ACL limited to the `state`
    field, and only when `state` is `submitted`. No other fields become writable, and the State
    Model still gates the change.
- **Alternatives considered**: an editable State dropdown. It's error-prone, and coordinators would
  need write access.

## R8. Conditional required fields (FR-010 to FR-012 presence checks; FR-016)

- **Decision**:
  - **Server**: a `DataPolicy` per condition makes the dependent fields mandatory. It applies to
    forms, imports and web services.
  - **Client**: a `UiPolicy` per condition shows the dependent fields and makes them mandatory, and
    hides them otherwise. Each policy controls only its own fields, with reverse-if-false, so
    policies never conflict ([contracts/form-behavior.md](contracts/form-behavior.md)):

    | Condition | Fields shown and required |
    |---|---|
    | Transportation = Flight | Flight class |
    | Transportation = Car Rental | Rental car size |
    | Transportation = Personal Vehicle | Mileage estimate |
    | International trip = true | Passport expiration date |
    | Purpose is Tour Leg or Festival | Tour name, Show date |

  - Visa required is shown, not required, when international.
- **Rationale**:
  - `data-policy-guide`: "is required when…" maps to a Data Policy, which can't be bypassed through
    the API.
  - Visibility is client-only, so it needs a UI Policy. The guide says to use both when both needs
    exist.
- **Note**: Data Policies do not apply to server-side `GlideRecord` writes by app scripts. That's
  acceptable: the app's own scripts only change `state` (R7).
  - The ATF tests for the data policies insert through REST. On the form, the UI policy blocks the
    save in the browser before the server is reached, so a form test wouldn't prove the data
    policy. UI policies are tested with form steps.
  - The table sets `allowWebServiceAccess: true` (`table-guide`), so REST reaches these policies.
    ACLs still govern access.
- **Alternatives considered**: putting all presence checks in the validation business rule. That
  duplicates a platform mechanism, and the SDK guidance prefers Data Policy for this.

## R9. Cross-field validation and clearing non-applicable values

- **Decision**: one `before` insert/update business rule, `validateTravelRequest`, implemented as a
  TypeScript module in `src/server/`. It runs these checks and refuses the save on the first
  failure:
  - FR-009: Return date is on or after Departure date.
  - FR-010: Show date falls between Departure and Return.
  - FR-012: Passport expiration date is on or after Return date.

  It calls `gs.addErrorMessage` with the rule-specific message from [data-model.md](data-model.md)
  and `setAbortAction(true)` (FR-014).

  A second `before` rule, `clearInapplicableFields`, runs at a lower order than validation. It
  blanks the fields that don't apply (FR-013), so validation always sees clean data.
- **Rationale**:
  - These checks compare two fields. Data Policies can't express that, and `business-rule-guide`
    lists "validating data before a record is saved" as a core use.
  - None of these checks gate a state transition, so the State Model rule in R6 doesn't apply.
- **Alternatives considered**: client-only validation. Principle IV forbids it.

## R10. Who submitted the request

- **Decision**:
  - Add a `submitted_by` reference to `sys_user`. It's read-only on the form.
  - A `before`/`insert` rule, "Set defaults on insert", sets two fields, overwriting anything sent
    through the API:
    - `submitted_by` = `gs.getUserID()`
    - `state` = `draft` (R6)
  - Field-level write ACLs make `submitted_by` and `state_model` writable by admins only. The form
    setting doesn't stop REST writes, so without these a submitter could pass ownership to someone
    else, or blank the model link.
  - Traveler defaults to the current user through the column default and can be changed.
- **Rationale**:
  - The ACLs and data filter need a reliable owner field. `sys_created_by` stores a user name string,
    not a reference, and is awkward to use in conditions.
  - Setting the field on the server prevents spoofing through the API.
- **Alternatives considered**: `sys_created_by` conditions. That's string matching on user names,
  which is fragile.

## R11. Roles, ACLs and row filtering

> **Revised 2026-12-12 after the first ATF run.** Two findings changed this section: (1) field-level `*` ACLs
> are required (A9 to A13), or fields are uneditable/blank; (2) the security data filter was removed, because
> it appeared to hide users' own rows (its `javascript:gs.getUserID()` condition likely isn't evaluated
> dynamically). The paragraphs below describe the original design; where they mention the data filter, it no
> longer exists. The record and field ACLs are the whole enforcement.

- **Decision**:
  - **Roles**: three, with containment.
    - `x_2344505_traveler.user`
    - `x_2344505_traveler.coordinator`, which contains `user`
    - `x_2344505_traveler.admin`, which contains `coordinator`
  - **Record ACLs**: explicit rules for every operation. The full matrix is in
    [contracts/access-control.md](contracts/access-control.md).
    - Create: `user`
    - Read:
      - `user`, with the condition "submitted by me OR traveler is me"
      - `coordinator`
    - Write:
      - `user`, with the condition "submitted by me AND state is draft or rejected"
      - `admin`
    - Delete: `admin`
    - Field write on `submitted_by` and `state_model`: `admin` only (R10)
  - **List filtering**: a `sys_security_data_filter` (through `Record`) plus a compound Security
    Attribute filters lists to the user's own rows unless they hold the coordinator role. Users then
    don't see "rows removed by security constraints" counts.
  - **Platform admin**: `adminOverrides` is left at its default. Nothing relies on it: every
    behaviour is granted through the app roles (Principle III).
- **Rationale**:
  - `security-guide`: define roles first, use `containsRoles` for inheritance, and pair data filters
    with ACLs for row-level security.
  - Coordinators approve through UI actions (R7), so they need no record-level write.
- **Alternatives considered**: a `before`/`query` business rule for row filtering. It's a scripted
  alternative to the platform data filter (Principle VI).

## R12. Form, navigation, demo data

- **Form**: the `Form` API, default view, with four sections (Trip Basics, Travel Details,
  International Travel, Justification) in FR-001 order.
  - `state_model` isn't placed on the form.
  - `submitted_by` sits read-only in Trip Basics after Traveler.
  - The platform's activity (history) formatter goes below the Justification section, so
    coordinators and admins can see the audit history (FR-008). The history comes from
    `audit: true`.
  - `table-guide` requires a form view for every new table.
- **Navigation**: `ApplicationMenu` "Tour Travel", available to the `user` role, with one list module,
  "Travel Requests", on `x_2344505_traveler_request`.
- **Demo data**: everything uses `Record` with `$meta: { installMethod: 'demo' }`:
  - three made-up `sys_user` records, one per act
  - their `sys_user_has_role` grants of `x_2344505_traveler.user`
  - the seven requests, with fixed future dates in 2027 and made-up costs
  - Demo user names and emails use the reserved `example.com` domain.
- **Demo data and business rules**: package records load at install time without running business
  rules. The demo requests therefore set `submitted_by` (the act's demo user) and `state_model` (the
  exported `StateModel`) themselves, and are valid by construction. See
  [data-model.md](data-model.md#demo-records).

## R13. Testing

- **Decision**:
  - ATF tests defined in Fluent (`Test`, `TestSuite`). They live in one suite, "Traveler Regression".
  - Every test creates and impersonates its own users (`atf.server.createUser` with the needed app
    role) and never uses existing users (`atf-guide`).
  - Coverage, per Principle V: every ACL, the data filter, every state transition (both allowed and
    refused), every validation rule, the clearing rule, every UI policy and data policy, and the
    demo data's validity (SC-006).
  - Run on the instance with `npx @servicenow/sdk cicd testsuite run --test-suite-name "Traveler
    Regression"`. Confirm the exact flags with `cicd testsuite run --help` before first use.
- **Local gate**: `npm run build` must pass. CI, when it's added, uses `now-sdk build --frozenKeys`
  (`ci-integration`).

## R14. Project scaffolding

- **Finding**: the repo has `package.json` and `now.config.json`, but no `src/` folder, `tsconfig`
  files or `src/fluent/generated/keys.ts`.
- **Decision**: the first task creates `src/fluent/` and `src/server/` with the SDK's expected
  `tsconfig.json` files. Check `npx @servicenow/sdk init --help` for applying a template to an
  existing app before creating these by hand. Pinned dependency versions MUST NOT change.
