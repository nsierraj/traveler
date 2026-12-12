# Feature Specification: Coordinator Dashboard and Employee Center Request Item

**Feature Branch**: `002-coordinator-dashboard-catalog-item`

**Created**: 2026-12-12

**Status**: Draft

**Input**: User description: "I would like to add a Dashboard for the coordinator, a catalog item for Employee
Center"

## Clarifications

### Session 2026-12-12

- Q: What state should a request created from Employee Center start in? → A: Submitted. Ordering is the
  submission; it is created as a Draft and submitted in the same action, and a failed order leaves nothing
  behind.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Coordinators see what needs a decision (Priority: P1)

A tour coordinator opens the **Tour Travel Coordinator Dashboard** and sees, at a glance, how many travel
requests are waiting for a decision, a list of those requests (soonest departure first), how many requests
are in each state, which approved trips are leaving soon, and how many open international trips may need
passport or visa follow-up. Each request in the list opens the request itself, where the coordinator
approves or rejects it.

**Why this priority**: Coordinators currently have only a list of every request and must filter it by hand to
find what needs them. The dashboard turns that into one look, which is the point of the feature.

**Independent Test**: Sign in as a coordinator with requests in several states. Open the dashboard and
confirm the counts and lists match the Travel Requests list, and that a listed request opens correctly.

**Acceptance Scenarios**:

1. **Given** requests in Draft, Submitted, Approved and Rejected states, **When** a coordinator opens the
   dashboard, **Then** it shows the number of requests in each of the four states.
2. **Given** several Submitted requests, **When** the coordinator looks at the awaiting-decision list,
   **Then** it lists each one with its title, act, traveler, destination and departure date, soonest
   departure first, and opening one shows the request with its Approve and Reject buttons.
3. **Given** Approved requests with departure dates in the next 90 days and others further out, **When** the
   dashboard loads, **Then** only the ones departing within 90 days appear in the upcoming-trips list,
   soonest first.
4. **Given** open (Draft or Submitted) international requests, **When** the dashboard loads, **Then** it
   shows how many there are.
5. **Given** a request is approved, **When** the coordinator reloads the dashboard, **Then** it has left the
   awaiting-decision list and the state counts have updated.
6. **Given** no requests exist, **When** the dashboard loads, **Then** every count shows zero and every list
   says there is nothing to show, with no error.
7. **Given** a user who is not a coordinator or app admin, **When** they try to open the dashboard, **Then**
   they cannot.

---

### User Story 2 - Employees request travel from Employee Center (Priority: P1)

A crew member or artist opens **Employee Center**, finds the **Request Tour Travel** item in the catalog and
fills in the same details as the existing request form: title, act, traveler (themselves by default),
purpose, destination, dates, transportation and its detail, international details, business justification
and an optional estimated cost. The form shows only the fields that apply to their choices. When they
order it, a travel request is created for them, and they get a confirmation with a link to it.

**Why this priority**: Employee Center is where employees already go for requests. Without this, people have
to know about and find the separate Tour Travel app to submit travel.

**Independent Test**: As an employee who holds the Traveler user role, open Employee Center, order the item
for each transportation type, and confirm a request with the right values exists and is visible to them.

**Acceptance Scenarios**:

1. **Given** an employee with the Traveler user role, **When** they browse the Employee Center catalog,
   **Then** they find the Request Tour Travel item.
2. **Given** the item is open, **When** they choose Transportation = Flight, **Then** Flight class is shown
   and required, and Rental car size and Mileage estimate are hidden. Likewise for Car Rental and Personal
   Vehicle (same rules as the existing request form).
3. **Given** International trip is checked, **When** the form updates, **Then** Passport expiration date
   (required) and Visa required are shown; unchecked, both are hidden.
4. **Given** Purpose is Tour Leg or Festival, **When** the form updates, **Then** Tour name and Show date
   are shown and required; for other purposes they are hidden.
5. **Given** a complete, valid order, **When** the employee orders it, **Then** a travel request is created
   with the entered values, with the ordering employee as the submitter, and the confirmation links to it.
6. **Given** an order that breaks a rule (for example Return date before Departure date), **When** the
   employee orders it, **Then** it is refused with a message naming the rule, and no request is created.
7. **Given** the employee sets someone else as Traveler, **When** the order is placed, **Then** the request
   names that person as Traveler and the employee as submitter, exactly as on the existing form.
8. **Given** an employee without the Traveler user role, **When** they browse Employee Center, **Then** the
   item is not shown to them.
9. **Given** a request was created from the item, **When** the employee opens their Travel Requests list in
   Tour Travel, **Then** it appears there like any other request they submitted.
10. **Given** a valid order, **When** it is placed, **Then** the request ends up Submitted, ready for a
    coordinator, with no second step for the employee. The request is created as a Draft and submitted by
    the ordering employee in the same action, as the lifecycle requires.
11. **Given** an order where creating or submitting the request fails for any reason, **When** the employee
    is told, **Then** no half-finished request is left behind (neither a Draft nor a Submitted one).

---

### User Story 3 - The right people see the right things (Priority: P2)

Both new entry points respect the privacy rules already in place. Only coordinators and app admins can open
the dashboard, and it never shows a request its viewer couldn't already read. Requests created from
Employee Center are subject to exactly the same validation, ownership and lifecycle rules as requests
created on the form.

**Why this priority**: Itineraries and passport dates are personal and safety-sensitive. New ways in and
out of the data must not become ways around the rules.

**Independent Test**: As a requester, a coordinator, an app admin and a user with no app role, try both entry
points and confirm each sees only what they should; then create requests from Employee Center with
rule-breaking values and confirm each is refused.

**Acceptance Scenarios**:

1. **Given** a user with only the Traveler user role, **When** they try to open the dashboard, **Then** they
   cannot see it or any request counts.
2. **Given** an app admin, **When** they open the dashboard, **Then** it works as it does for a coordinator.
3. **Given** a request created from Employee Center naming user B as Traveler, **When** user C (Traveler
   user role only) looks, **Then** C cannot see it; B can read but not edit it.
4. **Given** an order that supplies a State or Submitted by value in any form, **When** it is placed,
   **Then** the request is created as a Draft with the ordering employee as submitter, as on the existing
   form; the supplied values are ignored.
5. **Given** a request created from Employee Center, **When** a coordinator approves it, **Then** the same
   rules apply as for any request: only coordinators and admins decide, and the submitter cannot.

---

### User Story 4 - Demo data shows the dashboard working (Priority: P3)

When the app is installed with demo data, the fictitious demo requests include some in every state, so the
dashboard has something to show immediately.

**Why this priority**: Useful for demos and testing; not needed for real use.

**Independent Test**: Install with demo data, open the dashboard as a coordinator, and confirm all four states
have requests, the awaiting-decision list is not empty, and the upcoming-trips list has entries.

**Acceptance Scenarios**:

1. **Given** an install with demo data, **When** a coordinator opens the dashboard, **Then** each of Draft,
   Submitted, Approved and Rejected shows at least one request.
2. **Given** the demo requests, **When** each is checked against the existing validation rules, **Then**
   every one passes.

---

### Edge Cases

- **Dashboard with no data**: zero counts and "nothing to show" messages, never an error.
- **Many awaiting requests**: the awaiting-decision list shows the 10 soonest departures with a link to the
  full filtered list of Submitted requests.
- **Departure today or in the past**: a Submitted request that has already departed still shows in the
  awaiting-decision list, so it isn't forgotten. An Approved request that has already departed does not
  show as upcoming.
- **Traveler set to someone with no app role**: the order is accepted (as on the existing form); that person
  can't see the request until given the role.
- **Order refused**: nothing is created and the employee keeps what they typed so they can correct it.
- **Role removed after ordering**: a requester who loses the Traveler user role can no longer order, and
  their earlier requests follow the existing access rules.
- **Same-day trips and passport expiring on the return date**: accepted, as in feature 001.

## Requirements *(mandatory)*

### Functional Requirements

**Coordinator dashboard**

- **FR-001**: The system MUST provide a **Tour Travel Coordinator Dashboard** that shows: the count of requests
  in each state (Draft, Submitted, Approved, Rejected); a list of Submitted requests awaiting a decision; a
  list of Approved requests departing within the next 90 days; and the count of open (Draft or Submitted)
  international requests.
- **FR-002**: The awaiting-decision list MUST show, for each request, its title, artist/act, traveler,
  destination city and departure date, ordered by soonest departure, limited to the 10 soonest, with a way
  to open the full list of Submitted requests.
- **FR-003**: The upcoming-trips list MUST show the same columns for Approved requests whose departure date is
  today through the next 90 days, soonest first.
- **FR-004**: Each listed request MUST open the request itself. The dashboard MUST NOT change any request;
  approving and rejecting stay on the request, where the existing rules apply.
- **FR-005**: The dashboard MUST show current data each time it is opened.
- **FR-006**: Only tour coordinators and app admins MUST be able to open the dashboard. It MUST NOT reveal any
  request, or a count of requests, to anyone else.
- **FR-007**: With no matching requests, each part of the dashboard MUST show zero or an empty message, not an
  error.

**Employee Center request item**

- **FR-008**: The system MUST provide a catalog item named **Request Tour Travel** in Employee Center,
  available only to users who hold the Traveler user role.
- **FR-009**: The item MUST collect the same information as the existing request form: Title, Artist/act,
  Traveler (defaulting to the person ordering, changeable to any user), Purpose, Tour name and Show date
  (for tour-related purposes), Destination city, Departure date, Return date, Transportation, Flight class,
  Rental car size, Mileage estimate, International trip, Passport expiration date, Visa required, Business
  justification and an optional Estimated total cost.
- **FR-010**: The item MUST show and require conditional fields only when they apply, and hide them otherwise,
  following the same rules as the existing request form (Transportation, International trip and Purpose).
- **FR-011**: Placing an order MUST create a travel request in the Travel Request table, with the ordering
  person as submitter, containing the entered values.
- **FR-012**: Placing a valid order MUST leave the request Submitted. It is created as a Draft (the initial
  state of every request) and submitted by the ordering employee in the same action, following the existing
  lifecycle. The order MUST either result in one Submitted request or in none.
- **FR-013**: The order confirmation MUST link to the created request.
- **FR-014**: An order that breaks a validation rule MUST be refused with a message naming the rule, and MUST
  NOT create a request. The rules are those of feature 001: return on or after departure; show date inside the
  trip for tour-related purposes; required-when fields (flight class, rental car size, mileage estimate,
  passport date, tour name and show date); mileage not negative; passport valid through the return date.
- **FR-015**: Values in fields that don't apply to the chosen options MUST be cleared, as on the existing form.

**Rules that must hold on every path**

- **FR-016**: Every rule of feature 001 MUST hold for requests created from Employee Center, exactly as for
  requests created on the form, in REST and in imports: validation (FR-009 to FR-013 of feature 001),
  submitter set by the system, initial state forced, lifecycle transitions enforced, and the privacy rules
  (own requests only for requesters, all requests for coordinators, everything for admins). The catalog item
  MUST NOT add a way around any of them.
- **FR-017**: The feature MUST NOT collect any personal data beyond what feature 001 already collects
  (Traveler, Submitted by, Passport expiration date). The dashboard shows only data that coordinators can
  already read.

**Demo data**

- **FR-018**: The demo data MUST include requests in every state (Draft, Submitted, Approved, Rejected), at
  least one Submitted request, and at least one Approved request departing within 90 days of install, all
  fictitious and valid under the existing rules.

### Key Entities

- **Travel Request** (from feature 001): the one record both new entry points read or create. No new fields.
- **Coordinator Dashboard**: a read-only view over Travel Requests for coordinators and admins: state counts,
  awaiting-decision list, upcoming-trips list and open-international count.
- **Request Tour Travel item**: an Employee Center entry point that gathers the request details and creates a
  Travel Request; it holds no data of its own beyond the order.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A coordinator can see how many requests are waiting for a decision, and open the first one, within
  30 seconds of opening the dashboard.
- **SC-002**: An employee can order a complete domestic request from Employee Center in under 3 minutes, and an
  international one in under 4 minutes.
- **SC-003**: 100% of requests created from Employee Center pass the same validation as requests created on the
  form: none with invalid dates, missing required details or a forged submitter or initial state.
- **SC-004**: Zero users outside coordinators and app admins can open the dashboard or see request counts from
  it.
- **SC-005**: The dashboard's state counts and lists agree 100% with the Travel Requests list for a coordinator.
- **SC-006**: After a demo install, the dashboard shows at least one request in each of the four states.

## Assumptions

- **Platform**: Employee Center and Platform Analytics are available on the target instance (both are active on
  the development instance).
- **Builds on feature 001**: the Travel Request table, roles (Traveler user, Tour coordinator, App admin),
  validation, lifecycle and privacy rules all exist and are unchanged.
- **Read-only dashboard**: it only reads. Approving and rejecting stay on the request, so the existing
  lifecycle rules apply unchanged.
- **Upcoming window**: 90 days, fixed for v1.
- **Audience of the item**: only Traveler user role holders, because creating a request already requires that
  role. Giving more people access means giving them the role, not changing the item.
- **Same fields as the form**: the item collects what the form does and nothing new, including an optional
  Estimated total cost.
- **Out of scope for v1**:
  - cost totals or spend charts (requests can use different currencies)
  - approving from the dashboard
  - notifications or emails
  - a mobile-specific experience
  - changes to the existing request form or lifecycle
- **Source**: this spec and the constitution (v1.2.0) govern; there is no PRD for this feature.
