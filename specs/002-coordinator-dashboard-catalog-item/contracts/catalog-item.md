# Contract: "Request Tour Travel" Employee Center Item

**Covers**: FR-008 to FR-016, User Story 2, User Story 3 (item scenarios), SC-002, SC-003. Design rationale is in
[research.md](../research.md) R5 to R9. Variable mapping and UI policies are in [data-model.md](../data-model.md).

## The item

| Property | Value |
|---|---|
| Name | Request Tour Travel |
| Type | Record producer creating `x_2344505_traveler_request` |
| Catalog / category | Service Catalog / **Tour Travel** (new) |
| Employee Center topic | **Travel** (new) |
| Audience | User criteria "Traveler users" (role `x_2344505_traveler.user`) as `availableFor`; no `roles` property |
| Variables | the 18 in [data-model.md](../data-model.md) |
| After ordering | redirect to the created request (FR-013) |

## Order flow

1. The employee opens the item. UI policies C1 to C5 show and require only the variables that apply.
2. On order, the variables map to a new Travel Request. The table's insert rules run: they set
   `submitted_by` to the ordering user, force `state = draft`, set the state model, clear inapplicable values
   and validate. **A rule failure aborts the insert and nothing is created** (FR-014).
3. The post-insert script then moves the new request Draft → Submitted as the ordering user, through the
   existing state model (FR-012).
4. If step 3 fails, the script deletes the new Draft and tells the user, so the outcome is one Submitted
   request or none.
5. The confirmation opens the created request.

## Rules that must hold on every path (FR-016)

The item adds **no rule of its own**: it relies on the table's business rules from feature 001, which run for
this insert exactly as for the form and for scripted inserts.

| Rule | Held by | Proven by |
|---|---|---|
| Return on or after departure; show date inside the trip; mileage not negative; passport valid through return (V1, V2b, V3b, V4b) | `validateTravelRequest` | order with each rule broken; assert no request |
| Required-when fields (V2a, V3, V4a) | `validateTravelRequest` | order each case with the field missing; assert no request |
| Inapplicable values cleared (FR-013 of feature 001) | `clearInapplicableFields` | order with a stale value; assert it is blank |
| Submitter is the ordering user; forged value ignored | "Set defaults on insert" | order naming another user as Traveler; assert submitter |
| Starts in Draft, then Submitted by the submitter | "Set defaults on insert" and the state model | assert final state `submitted` |
| Only coordinators and admins decide; the submitter can't approve their own | state model | approve as the submitter; refused |
| Requesters read only their own | record and field ACLs | a second user can't see it |

## Failure behavior (V4, V5)

| Case | Expected |
|---|---|
| Rule-breaking order | message names the rule; no request created; the employee keeps what they typed |
| The submit step fails after the insert | the new Draft is deleted; the employee is told; no half-finished request |
| Order placed by a user without the role | the item isn't shown; a direct order is refused |

## Required tests (Principle V)

Each test creates and impersonates its own users, never bypasses security, and runs only after an owner-approved
deploy.

| Test | Expectation |
|---|---|
| Traveler user orders a valid domestic request for each transportation type | One request per order, `state = submitted`, `submitted_by` = the user, values as entered |
| Order naming another user as Traveler | Traveler = that user, `submitted_by` = the ordering user |
| Order with a cost | the amount is stored (V6) |
| Order with Return before Departure | refused; no request exists |
| Order with a required-when field missing (flight with no class, tour leg with no tour name, international with no passport date) | refused; no request exists |
| Order with a stale value for a field that doesn't apply | stored blank |
| User with no app role | item not visible; order refused |
| Second Traveler user looks for the created request | cannot see it; the named Traveler can read it but not edit |
| Coordinator approves the created request | `state = approved`; the submitter can't |
| Item present in Employee Center (V7) | manual smoke: found by a role holder |
