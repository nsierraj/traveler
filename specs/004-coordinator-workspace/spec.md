# Feature Specification: Coordinator Workspace

**Feature Branch**: `004-coordinator-workspace`

**Created**: 2026-12-18

**Status**: Draft

**Input**: User description: "Coordinator workspace and look and feel for Traveler (feature 004). Coordinators have
no single place to work today. Build a workspace for coordinators with lists for awaiting decision, upcoming
approved, rejected and all. Use the coordinator dashboard as the home page. Color-code request state. Point the app
menu at the workspace. Approve and reject must still work from the workspace until feature 005."

## Clarifications

### Session 2026-12-18

- Q: Should coordinators see passport expiration, business justification and estimated cost on the workspace's request record view? → A: No. The workspace view hides all three; the standard form is unchanged (FR-008).
- Q: Should the workspace require the platform's canvas user role, or should coordinators reach it through the coordinator role alone? → A: Coordinator role alone. The canvas role is added only if a test shows the workspace cannot load without it.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Work the awaiting-decision queue in one place (Priority: P1)

A tour coordinator opens the Traveler workspace and lands on the coordinator dashboard. From there they open the
"Awaiting decision" list, which shows only submitted requests, and can approve or reject a request without leaving
the workspace.

**Why this priority**: It is the daily job of a coordinator and the main gap today. The other lists and styling
serve it.

**Independent Test**: Sign in as a coordinator, open the workspace from the app menu, open "Awaiting decision",
approve one request and reject another. Both requests change state and the list updates.

**Acceptance Scenarios**:

1. **Given** a coordinator signed in, **When** they open Traveler from the app menu, **Then** the workspace opens on
   the coordinator dashboard.
2. **Given** submitted requests exist, **When** the coordinator opens "Awaiting decision", **Then** only submitted
   requests are listed.
3. **Given** a request in "Awaiting decision", **When** the coordinator approves or rejects it from the workspace,
   **Then** its state changes and it leaves that list.

---

### User Story 2 - See upcoming trips and past decisions (Priority: P2)

A coordinator opens "Upcoming approved", which lists approved requests ordered by departure date, so the nearest
trips appear first. They open "Rejected" and "All" to find other requests.

**Why this priority**: Coordinators need to check trips already approved, but this is less frequent than the queue.

**Independent Test**: With approved requests departing on different dates, open "Upcoming approved" and confirm
they are listed earliest departure first.

**Acceptance Scenarios**:

1. **Given** approved requests with different departure dates, **When** the coordinator opens "Upcoming approved",
   **Then** they are listed by departure date, earliest first.
2. **Given** requests in several states, **When** the coordinator opens "Rejected", **Then** only rejected requests
   are listed. "All" lists every request the coordinator can already read.

---

### User Story 3 - Recognise request state at a glance (Priority: P3)

In every list and on each request's form, the state is shown in a colour: Draft grey, Submitted blue, Approved green,
Rejected red. The colours are readable in both light and dark themes and do not rely on colour alone.

**Why this priority**: It improves scanning and is pure presentation, so it can ship after the lists work.

**Independent Test**: Open each list and a request in each state; the state label has the expected colour and its
text is still readable.

**Acceptance Scenarios**:

1. **Given** requests in each of the four states, **When** a coordinator views a list, **Then** each state is shown
   in its colour and with its name.
2. **Given** the dark theme, **When** the coordinator views the same lists, **Then** the state text stays readable.

---

### User Story 4 - Travelers do not see the workspace (Priority: P1)

A traveler who is not a coordinator cannot open the workspace, its lists or its home page, and does not see it in
the app menu. Their own request list and form work as before.

**Why this priority**: Constitution Principle III: travel requests hold personal data, and wider access must come
only from the coordinator role.

**Independent Test**: Sign in as a traveler with no coordinator role; the workspace is not in the menu, and a direct
link to it is refused.

**Acceptance Scenarios**:

1. **Given** a traveler without the coordinator role, **When** they open the app menu, **Then** the workspace is not
   listed.
2. **Given** the same traveler, **When** they open the workspace address directly, **Then** access is refused and no
   request data is shown.

---

### Edge Cases

- A coordinator who is removed from the Tour Coordinators group loses the workspace and its lists at once.
- An "Upcoming approved" list with no approved requests shows an empty message, not an error.
- A request with no departure date is never listed as upcoming; it still appears under "All".
- A request approved or rejected from the workspace sends the same emails as one decided elsewhere (feature 003).
- The Approve and Reject actions are visible only in states where the state model allows them (Submitted).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The app MUST provide a coordinator workspace, reachable from the app menu, whose home page is the
  existing coordinator dashboard.
- **FR-002**: The workspace MUST provide four lists of travel requests: "Awaiting decision" (state Submitted),
  "Upcoming approved" (state Approved, ordered by departure date ascending), "Rejected" (state Rejected) and "All".
- **FR-003**: The workspace MUST be visible and usable only to users with the coordinator role. Users without it
  MUST NOT see it in the menu and MUST be refused when opening it directly.
- **FR-004**: Coordinators MUST be able to approve or reject a Submitted request from the workspace, using the
  existing transition rules. Feature 005 may later replace these actions.
- **FR-005**: The workspace MUST NOT show any field that the coordinator dashboard hides (feature 002 FR-017), except
  as stated in FR-008. No new personal-data field may be added.
- **FR-006**: The request state MUST be colour-coded in lists and on the request form: Draft grey, Submitted blue,
  Approved green, Rejected red. The state name MUST appear with the colour.
- **FR-007**: The colours MUST come from the platform's design tokens so they remain readable in light and dark
  themes.
- **FR-008**: The workspace's request record view MUST NOT show passport expiration date, business justification or
  estimated cost. Coordinators who need these fields open the standard request form, which is unchanged.
- **FR-009**: The app menu entry for Traveler MUST open the workspace for coordinators. Existing menu items for
  travelers MUST keep working.
- **FR-010**: No change to this feature may give any user read or write access to a request beyond what they have
  now, except the coordinator workspace itself for coordinators.

### Key Entities

- **Travel request**: The existing request record. The workspace only reads and decides these; no new table.
- **Coordinator role and Tour Coordinators group**: Existing from feature 003. Membership decides who sees the
  workspace.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A coordinator can open the workspace and reach the awaiting-decision list in no more than two clicks
  from the app menu.
- **SC-002**: A coordinator can approve or reject a submitted request from the workspace in one action on its
  record.
- **SC-003**: Every list shows the correct requests for its filter, verified by the feature's automated tests.
- **SC-004**: Users without the coordinator role never see the workspace, and direct access is refused in every test.
- **SC-005**: Requests in each of the four states show the agreed colour in both light and dark themes, checked by
  a manual review.

## Assumptions

- The coordinator dashboard from feature 002 is kept, with its permissions, and becomes the workspace home page.
- Approve and reject remain the existing transitions, guarded by the existing state model. Feature 005 replaces them
  with formal approvals.
- **Access:** the workspace does not add the platform's canvas user role. It is added only if a test shows the workspace cannot load without it (decided in clarification, 2026-12-18).
- Travelers keep their current request list and form; this feature does not change them.
- The colours are a presentation choice and do not affect any stored value.
