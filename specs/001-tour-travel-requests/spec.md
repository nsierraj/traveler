# Feature Specification: Tour Travel Requests

**Feature Branch**: `001-tour-travel-requests`

**Created**: 2026-12-11

**Status**: Draft

**Input**: User description: "Tour travel request app for Glide Records Music: crew and artists submit
travel requests for tour dates. The full product requirements are in PRD.md at the repo root (Travel
Request table and fields, request lifecycle, server-side validation, form layout, UI policies,
app-scoped roles/ACLs, Tour Travel application menu, 7 demo requests). Use PRD.md as the source; carry
its Open questions forward as clarification items. Constitution v1.1.0 applies (Principle IV tour link
only for Tour Leg/Festival)."

## Clarifications

### Session 2026-12-11

- Q: Can any tour coordinator approve any request, or only requests for tours they're assigned to?
  → A: Any coordinator can approve or reject any Submitted request.
- Q: Can a submitter edit their own request after it leaves Draft? → A: Only while it is Draft or
  Rejected. A Rejected request can be fixed and resubmitted (Rejected → Submitted). Submitted and
  Approved requests are locked to the submitter.
- Q: Which user should the demo requests reference as Traveler? → A: Made-up demo users, one per act,
  installed with the demo data.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Submit a travel request (Priority: P1)

An artist or crew member at Glide Records Music opens **Tour Travel › Travel Requests** and creates a
request for an upcoming trip. They give it a title, name the act, and pick the traveler (themselves by
default, or a bandmate or colleague they're booking for). They choose the purpose and enter the
destination and travel dates. For a Tour Leg or Festival they also give the tour name and show date.
They pick how they'll travel and fill in only the detail that applies to that choice. They say whether
the trip is international, write a business justification and an estimated cost, then submit. The
form shows only the fields that apply to their choices.

**Why this priority**: Capturing complete, valid requests is the core value. Without it nothing else
in the app matters.

**Independent Test**: Sign in as a traveler user and create and submit one request of each
transportation type. Then confirm each saved request has exactly the fields that apply and is in the
Submitted state.

**Acceptance Scenarios**:

1. **Given** a traveler user on a new request, **When** they choose Transportation = Flight, **Then**
   Flight class is shown and required, and Rental car size and Mileage estimate are hidden.
2. **Given** Transportation = Car Rental, **When** the form updates, **Then** Rental car size is shown
   and required, and Flight class and Mileage estimate are hidden.
3. **Given** Transportation = Personal Vehicle, **When** the form updates, **Then** Mileage estimate is
   shown and required, and Flight class and Rental car size are hidden.
4. **Given** International trip is checked, **When** the form updates, **Then** Passport expiration
   date (required) and Visa required are shown. When it is unchecked, both are hidden.
5. **Given** Purpose = Tour Leg or Festival, **When** the form updates, **Then** Tour name and Show date
   are shown and required. For any other purpose they are hidden.
6. **Given** a complete draft, **When** the submitter submits it, **Then** its state changes from Draft
   to Submitted.
7. **Given** a new request, **When** it opens, **Then** State is Draft and Traveler is the signed-in
   user.

---

### User Story 2 - Invalid requests are rejected on save (Priority: P1)

Whether a request is entered through the form or by any other means, the app refuses to save it if
it breaks a rule. Examples are a return date before departure, a missing tour for a Tour Leg, or a
passport that expires before the trip ends. The person saving sees a clear message saying what to
fix. Values in fields that don't apply to the chosen transportation, or to a domestic trip, are
cleared on save so stale data can't linger.

**Why this priority**: The label books real travel from these records. Bad dates or an expired
passport mean missed shows and wasted spend. The constitution requires these checks to be enforced
regardless of how the data arrives.

**Independent Test**: Attempt to save requests that break each rule, both through the form and by
bypassing it, and confirm each is refused with a specific message. Then save valid requests that
carry stale detail values and confirm those values are cleared.

**Acceptance Scenarios**:

1. **Given** Return date is earlier than Departure date, **When** saved, **Then** the save is refused
   with a message about the dates.
2. **Given** Purpose = Tour Leg or Festival with no Tour name or no Show date, **When** saved, **Then**
   the save is refused.
3. **Given** International trip is true and Passport expiration date is empty or earlier than Return
   date, **When** saved, **Then** the save is refused with a message about the passport.
4. **Given** Transportation = Flight with no Flight class (and likewise for Car Rental with no Rental
   car size, or Personal Vehicle with no Mileage estimate), **When** saved, **Then** the save is
   refused.
5. **Given** Transportation changes from Flight to Car Rental on a request that had a Flight class,
   **When** saved, **Then** Flight class is cleared.
6. **Given** International trip changes from true to false, **When** saved, **Then** Passport
   expiration date and Visa required are cleared.
7. **Given** Purpose is not Tour Leg or Festival, **When** saved, **Then** Tour name and Show date are
   cleared.

---

### User Story 3 - Coordinators review and decide (Priority: P2)

A tour coordinator opens **Tour Travel › Travel Requests**, sees all requests across the label, and
approves or rejects the ones that are Submitted.

**Why this priority**: Approval turns submissions into bookable trips. Submitting works without it, so
it comes second.

**Independent Test**: As a coordinator, list all requests, approve one Submitted request and reject
another. Confirm the states change, and that the coordinator cannot move a Draft straight to Approved.

**Acceptance Scenarios**:

1. **Given** a coordinator, **When** they open the Travel Requests list, **Then** they see every
   request, whoever submitted it.
2. **Given** a Submitted request, **When** a coordinator approves it, **Then** its state becomes
   Approved. **When** a coordinator rejects it instead, **Then** its state becomes Rejected.
3. **Given** a Draft request, **When** anyone tries to set it to Approved or Rejected, **Then** the
   change is refused.
4. **Given** a Submitted request, **When** the submitter (who is not a coordinator) tries to approve
   it, **Then** the change is refused.
5. **Given** any Submitted request, whatever its tour, **When** any tour coordinator acts on it,
   **Then** they may approve or reject it. Coordinators are not assigned to tours.

---

### User Story 4 - Requesters see only their own requests (Priority: P1)

A traveler user sees only the requests they submitted or that name them as Traveler, and can edit
only the ones they submitted. Nobody else's itinerary or passport details are visible to them.

**Why this priority**: Itineraries and passport data are personal and safety-sensitive. Principle III
of the constitution makes this non-negotiable.

**Independent Test**: As two different traveler users, each create a request. Confirm each sees only
their own, can't open the other's, and can't edit a request where they are only the Traveler.

**Acceptance Scenarios**:

1. **Given** user A submitted a request, **When** user B (traveler role only) views the list, **Then**
   user A's request is not shown and cannot be opened.
2. **Given** a request submitted by user A naming user B as Traveler, **When** user B views it,
   **Then** they can read it but not edit it.
3. **Given** a user with no Traveler app role, **When** they try to open Tour Travel, **Then** they see
   no requests and cannot create one.
4. **Given** a submitter's own request that is Submitted or Approved, **When** they try to edit it,
   **Then** the edit is refused.
5. **Given** a submitter's own request that is Rejected, **When** they edit it and resubmit, **Then**
   the changes save and its state changes from Rejected to Submitted.
6. **Given** an app admin, **When** they open any request, **Then** they can read, edit and delete it.

---

### User Story 5 - Demo data on install (Priority: P3)

When the app is installed with demo data, seven made-up travel requests appear for three fictitious
acts. They cover every purpose and transportation type, so the app can be shown and tested
straight away.

**Why this priority**: Useful for demos and testing, but not needed for real use.

**Independent Test**: Install with demo data and confirm seven requests appear with every required
field filled. Then install without demo data and confirm none appear.

**Acceptance Scenarios**:

1. **Given** an install that includes demo data, **When** an admin opens the list, **Then** these
   seven requests are present:

   | Act | Destination | Purpose | Scope | Transportation | Details |
   |---|---|---|---|---|---|
   | Querystring | Berlin | Festival | International | Flight | Business class; passport date set; visa required |
   | The Rollbacks | Austin | Tour Leg | Domestic | Personal Vehicle | Mileage estimate |
   | Major Outage | London | Tour Leg | International | Car Rental | Full-size; passport date set; visa required |
   | The Rollbacks | Nashville | Tour Leg | Domestic | Car Rental | Mid-size |
   | Querystring | Chicago | Festival | Domestic | Personal Vehicle | Mileage estimate |
   | Major Outage | Los Angeles | Recording Session | Domestic | Flight | Premium Economy |
   | Querystring | Seattle | Promo Appearance | Domestic | Flight | Economy |

2. **Given** the demo requests, **When** each is checked against the validation rules, **Then** every
   one passes.
3. **Given** the demo requests, **When** their Traveler is inspected, **Then** each points to a
   made-up demo user installed with the demo data (one per act). Those users are given the Traveler
   user role.

---

### Edge Cases

- **Same-day trips**: Return date equal to Departure date is allowed.
- **Passport expiry on the return date**: a passport that expires exactly on the Return date is
  accepted.
- **Transportation changed after details are entered**: the old detail is hidden on the form at once
  and cleared on save.
- **Purpose changed from Tour Leg to Recording Session**: Tour name and Show date are hidden and
  cleared.
- **Show date outside the trip window**: a Show date before Departure or after Return is refused.
- **Traveler without an app role**: someone booking for a colleague can name them as Traveler even if
  that person has no app role. The named person can't see the request until they are given the role.
- **Ownership fields sent through other channels**: a Submitted by or State value sent in a
  non-form request is ignored at creation. Non-admins can't change Submitted by afterwards.
- **Deletion**: only app admins can delete a request. Submitters and coordinators cannot.
- **Cost in another currency**: the estimated cost keeps the currency it was entered in.

## Requirements *(mandatory)*

### Functional Requirements

**Request record**

- **FR-001**: The system MUST store travel requests with these fields, grouped as shown:
  - **Trip basics**: Title (required), State, Artist/act (required), Traveler (required), Submitted by
    (set automatically, read-only), Purpose, Tour name, Show date, Destination city, Departure date
    (required), Return date (required).
  - **Travel details**: Transportation (required), Flight class, Rental car size, Mileage estimate
    (whole number).
  - **International travel**: International trip (yes/no), Passport expiration date, Visa required
    (yes/no).
  - **Justification**: Business justification (long text, required), Estimated total cost (currency
    amount).
- **FR-002**: Purpose MUST offer exactly: Tour Leg, Festival, Promo Appearance, Recording Session, Other.
- **FR-003**: Transportation MUST offer exactly: Flight, Car Rental, Personal Vehicle. Flight class MUST
  offer: Economy, Premium Economy, Business. Rental car size MUST offer: Compact, Mid-size, Full-size, SUV.
- **FR-004**: State MUST offer exactly: Draft, Submitted, Approved, Rejected. New requests MUST start in
  Draft however they are created. A State supplied at creation is ignored.
- **FR-005**: Traveler MUST default to the user creating the request and MAY be changed to any user.
- **FR-006**: The system MUST NOT collect personal data beyond Traveler, Submitted by and Passport
  expiration date:
  - **Traveler** identifies who the travel is for.
  - **Submitted by** identifies who created the request, so access and edit rights can be enforced.
    The system sets it from the signed-in user; it can't be entered or changed by non-admins.
  - **Passport expiration date** confirms the passport is valid for the whole trip.

**Lifecycle**

- **FR-007**: The system MUST allow only these state changes:
  - Draft → Submitted, by the submitter or an app admin
  - Rejected → Submitted (resubmission), by the submitter or an app admin
  - Submitted → Approved and Submitted → Rejected, by any tour coordinator or app admin

  All other state changes MUST be refused, whoever attempts them.
- **FR-008**: The system MUST record who changed each request, what changed and when. Coordinators
  and admins MUST be able to view that history from the request form.

**Validation (enforced on every save, however the data arrives)**

- **FR-009**: Return date MUST be on or after Departure date.
- **FR-010**: When Purpose is Tour Leg or Festival, Tour name and Show date MUST be provided, and Show
  date MUST fall between Departure date and Return date inclusive.
- **FR-011**: Flight class MUST be provided when Transportation is Flight. Rental car size MUST be
  provided when it is Car Rental. Mileage estimate MUST be provided (and be zero or more) when it is
  Personal Vehicle.
- **FR-012**: When International trip is yes, Passport expiration date MUST be provided and MUST be on
  or after Return date.
- **FR-013**: On save, the system MUST clear:
  - detail fields that don't match the chosen Transportation
  - Passport expiration date and Visa required when International trip is no
  - Tour name and Show date when Purpose is not Tour Leg or Festival
- **FR-014**: A refused save MUST show a message naming the rule that failed.

**Form**

- **FR-015**: The request form MUST show fields in the order listed in FR-001, in four sections: Trip
  Basics, Travel Details, International Travel, Justification.
- **FR-016**: The form MUST show and require each conditional field only when it applies (per FR-010
  to FR-012) and hide it otherwise, updating as the user changes Purpose, Transportation or
  International trip.

**Access**

- **FR-017**: The app MUST define three roles: **Traveler user**, **Tour coordinator** (includes
  Traveler user) and **App admin** (includes Tour coordinator). Access MUST NOT depend on the
  platform-wide administrator role.
- **FR-018**: Traveler users MUST be able to create requests. They MUST be able to read only requests
  they submitted or that name them as Traveler. They MUST be able to edit only requests they
  submitted, and only while those requests are Draft or Rejected.
- **FR-019**: Tour coordinators MUST be able to read all requests and approve or reject any Submitted
  request. Coordinators are not assigned to tours.
- **FR-020**: App admins MUST be able to create, read, edit and delete any request. Lifecycle rules
  (FR-007) still apply to them.
- **FR-021**: Users without any of the three roles MUST NOT be able to read or create requests.
- **FR-022**: Every operation on requests (create, read, edit, delete) MUST have an explicit access
  rule. No operation may be left open by default.

**Navigation & demo data**

- **FR-023**: The app MUST provide a **Tour Travel** menu with one entry, **Travel Requests**, that opens
  the list of requests the user can see.
- **FR-024**: The app MUST ship the seven demo requests in User Story 5 as optional demo data, using only
  fictitious people, dates and amounts. Each MUST satisfy FR-009 to FR-013.
- **FR-025**: The demo data MUST include one made-up demo user per act, with the Traveler user role.
  Those users are the Travelers on the demo requests and MUST be installed only with demo data.

### Key Entities

- **Travel Request**: one person's travel for one trip. Holds trip basics (title, act, traveler,
  purpose, optional tour name and show date, destination, dates), travel mode and its detail,
  international details, justification and estimated cost, plus a lifecycle state. Linked to the
  Traveler (a user) and to the submitter (the user who created it).
- **User**: an existing person on the platform who submits requests or is named as Traveler. Their
  access comes from the three app roles.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A traveler user can create and submit a complete domestic request in under 3 minutes,
  and an international one in under 4 minutes.
- **SC-002**: 100% of saves that break a validation rule (FR-009 to FR-012) are refused. This holds
  through the form and through any other entry path, and each refusal names the failing rule.
- **SC-003**: In testing with two traveler users, neither can see or open any request they didn't
  submit and aren't named on. Zero exceptions.
- **SC-004**: A coordinator can find every Submitted request and approve or reject one in under 1
  minute.
- **SC-005**: For each of the 3 transportation types and 2 international settings, the form shows only
  the applicable fields. All 6 combinations pass.
- **SC-006**: After a demo install, all 7 demo requests are present and pass every validation rule.

## Assumptions

- **Users**: artists and crew already have user accounts on the label's ServiceNow instance. Account
  creation and sign-in are out of scope.
- **One traveler per request**: a band trip is entered as one request per person.
- **Show date window**: the Show date must fall between Departure and Return, inclusive. This resolves
  the PRD's open question; `/speckit-clarify` can revisit it.
- **Currency**: Estimated total cost defaults to US dollars, and any other currency can be chosen.
- **Out of scope for v1**:
  - booking or ticketing integrations
  - notifications
  - cancellation and Booked states
  - expense reimbursement
  - multi-leg itineraries within one request
  - a portal or mobile-specific experience
- **Deletion**: only app admins can delete requests. Submitters and coordinators cannot.
- **Source**: requirements come from `PRD.md` (merged in PR #2) and are governed by constitution v1.1.0.
