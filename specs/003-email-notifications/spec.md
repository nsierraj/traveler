# Feature Specification: Travel Request Email Notifications

**Feature Branch**: `003-email-notifications`

**Created**: 2026-12-16

**Status**: Draft

**Input**: User description: "Email notifications for Traveler (feature 003). Today nobody is told about
anything. Email only; no chat or SMS.
- When a travel request is submitted (including resubmission after rejection), tour coordinators are told a
  request needs review.
- When a request is approved or rejected, the submitter and the traveler are told the decision.
- Before departure, the traveler of an approved request gets a pre-trip reminder.
- Requests still awaiting a decision close to departure are escalated to coordinators.
- Users can manage their subscription to Traveler notifications.

Privacy: no personal data in email subjects (constitution Principle III). Links to records must point to the
current instance. Open question to settle: coordinators hold the coordinator role directly today, but email
recipients accept groups, not roles. A 'Tour Coordinators' group is proposed; decide whether it becomes the
only way to grant the role and who maintains its members. This brings notifications, which feature 001 listed
as out of scope, into scope. A later feature (005) will add formal platform approvals, which will replace the
coordinator 'needs review' email but not the decision emails."

## Clarifications

### Session 2026-12-16

- Q: Who receives the "needs review" and escalation emails? → A: A Tour Coordinators team. Membership in it
  becomes the only way a person is given the coordinator role, and a platform administrator maintains it.
- Q: Which emails can't people turn off? → A: The coordinator emails ("needs review" and escalation).
  Submitters and travelers can turn off decision and reminder emails.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Hear the decision (Priority: P1)

A person who submitted a travel request, and the person who will travel, get an email when a coordinator
approves or rejects it. They no longer have to keep opening the app to find out.

**Why this priority**: It's the most felt gap. A rejected request that nobody notices means a missed trip.

**Independent Test**: As a coordinator, approve one Submitted request and reject another, where the
submitter and traveler are different people. Confirm both people receive one email for each decision.

**Acceptance Scenarios**:

1. **Given** a Submitted request whose submitter and traveler are different people, **When** a coordinator
   approves it, **Then** each of them receives one email saying it was approved, with a link to the request.
2. **Given** a Submitted request, **When** a coordinator rejects it, **Then** each of them receives one email
   saying it was rejected, and the submitter is told they can fix and resubmit it.
3. **Given** a request where the submitter is also the traveler, **When** it is decided, **Then** that
   person receives one email, not two.
4. **Given** a change that leaves the state as it was, **When** the request is saved, **Then** no decision
   email is sent.

---

### User Story 2 - Coordinators learn a request needs review (Priority: P1)

A tour coordinator gets an email when a request is submitted, so it doesn't sit unnoticed.

**Why this priority**: Without it, decisions depend on coordinators remembering to check the queue.

**Independent Test**: Submit a request as a traveler user and confirm each coordinator receives one email
and no other user does. Reject it, resubmit it, and confirm coordinators are told again.

**Acceptance Scenarios**:

1. **Given** a Draft request, **When** it is submitted, **Then** every member of the Tour Coordinators team
   receives an email that a request needs review, with a link to it.
2. **Given** a Rejected request, **When** it is resubmitted, **Then** coordinators are told again.
3. **Given** a request created as Submitted from Employee Center, **When** it is created, **Then**
   coordinators are told, the same as for any other submission.
4. **Given** a request saved as Draft, **When** it is saved, **Then** nobody is told.
5. **Given** a person added to the Tour Coordinators team, **When** they open Travel Requests, **Then** they
   can read all requests and decide Submitted ones, and they receive later coordinator emails.
6. **Given** a person removed from the team who holds no other app role that includes coordinator access,
   **When** they open Travel Requests, **Then** they can no longer read other people's requests or decide
   them, and they receive no coordinator emails.

---

### User Story 3 - Pre-trip reminder (Priority: P2)

A traveler with an approved trip gets a reminder a few days before departure, with the destination and
dates.

**Why this priority**: Useful, but the traveler already heard about the approval.

**Independent Test**: With an approved request departing in 3 days, run the daily check twice and confirm
the traveler receives exactly one reminder. Confirm requests in other states get none.

**Acceptance Scenarios**:

1. **Given** an Approved request departing in 3 days, **When** the daily check runs, **Then** the traveler
   receives one reminder.
2. **Given** that reminder was sent, **When** the check runs again, **Then** no second reminder is sent.
3. **Given** a Draft, Submitted or Rejected request departing in 3 days, **When** the check runs, **Then** no
   reminder is sent.

---

### User Story 4 - Escalate undecided requests near departure (Priority: P2)

Coordinators are warned about requests that are still waiting for a decision when departure is close.

**Why this priority**: A safety net for the cases where the first email was missed.

**Independent Test**: With a Submitted request departing within 7 days, run the daily check and confirm
coordinators receive an escalation. Approve it, run the check again and confirm no further escalation.

**Acceptance Scenarios**:

1. **Given** a Submitted request departing within 7 days, **When** the daily check runs, **Then**
   coordinators receive an escalation email for it.
2. **Given** an escalated request that has since been approved or rejected, **When** the check runs,
   **Then** it is not escalated again.
3. **Given** a Submitted request whose departure date has passed, **When** the check runs, **Then** it is not
   escalated.

---

### User Story 5 - Manage what you receive (Priority: P3)

A user can see that Traveler sends them email and turn notifications off or on in their own preferences.

**Why this priority**: Expected of any notification, but the app delivers its value without it.

**Independent Test**: Turn a Traveler notification off for one user, trigger it, and confirm that user
receives nothing while other recipients still do.

**Acceptance Scenarios**:

1. **Given** a submitter or traveler who turned off decision or reminder emails, **When** one is triggered,
   **Then** they don't receive it and other recipients still do.
2. **Given** a coordinator, **When** they open their notification preferences, **Then** they can't turn off
   the "needs review" or escalation emails.
3. **Given** a user's notification preferences, **When** they open them, **Then** Traveler notifications are
   grouped under a recognisable Traveler heading.

---

### Edge Cases

- **Recipient without an email address, or inactive**: they are skipped. The request still saves and other
  recipients are still emailed.
- **Email can't be generated or delivered**: the save that triggered it still succeeds.
- **Traveler without an app role**: they are emailed, but can't open the request. The email therefore carries
  the decision, destination and dates, and doesn't depend on the link.
- **Coordinator submits their own request**: they receive the "needs review" email like any coordinator.
- **Request approved after that day's daily check, 3 days or fewer before departure**: no separate reminder.
  The decision email covers it.
- **Departure date changed on an approved request**: the reminder follows the new date, and is sent at most
  once for each departure date.
- **Submitted when already within 7 days of departure**: coordinators get the "needs review" email at once
  and the escalation at the next daily check.
- **Demo data**: installing it sends no email, and demo recipients never receive real mail.
- **Empty coordinator team**: requests still save, and no coordinator email is sent. Setup instructions must
  say to add members.
- **Role given outside the team**: that person can review requests but gets no coordinator emails.
- **App admins**: they hold coordinator access through the admin role. They receive coordinator emails only if
  they are also members of the team.

## Requirements *(mandatory)*

### Functional Requirements

**Events and recipients**

- **FR-001**: When a request enters Submitted (first submission, resubmission, or creation as Submitted
  from Employee Center), the system MUST email the tour coordinators that it needs review.
- **FR-002**: When a request becomes Approved or Rejected, the system MUST email the submitter and the
  traveler the decision.
- **FR-003**: The system MUST email the traveler one reminder 3 days before the departure date of an
  Approved request.
- **FR-004**: The system MUST email coordinators an escalation for each request that is still Submitted and
  departs today or within the next 7 days, at most once each time the request is submitted.
- **FR-005**: A person who qualifies twice for the same event MUST receive one email.
- **FR-006**: The system MUST provide a **Tour Coordinators** team. Its members are the recipients of
  coordinator emails, and each member has the coordinator role through their membership.
- **FR-007**: No event other than those in FR-001 to FR-004 sends a Traveler email.

**Content and privacy**

- **FR-008**: Email subjects MUST contain only fixed text about the event. They MUST NOT contain any value
  from the request, including title, act, traveler, destination or dates.
- **FR-009**: Email bodies MAY contain the title, act, traveler name, destination, departure and return
  dates and state. They MUST NOT contain passport expiration date, visa requirement, business justification
  or estimated cost.
- **FR-010**: Every email MUST link to the request on the instance that sent it. No instance address is kept
  in the app's source.
- **FR-011**: An email MUST NOT grant any access. Opening the link is subject to the existing access rules.
- **FR-012**: The system MUST NOT write recipient addresses or request values to logs or error messages.
- **FR-013**: The feature collects no new personal data. It uses the email address already on each user's
  account, for the sole purpose of delivering these notifications.

**Preferences**

- **FR-014**: Users MUST be able to turn decision and reminder emails off and on in their notification
  preferences. Coordinators MUST NOT be able to turn off "needs review" or escalation emails.

**Coordinator team**

- **FR-018**: Apart from the app admin role, which includes it, team membership MUST be the only way the
  label gives someone the coordinator role. People who hold it directly today MUST be moved into the team. A platform administrator maintains the membership,
  because an app admin can't grant roles. This is an operating rule: a platform administrator can still
  grant the role directly.

**Reliability**

- **FR-015**: A failure to generate or deliver an email MUST NOT block or change a save.
- **FR-016**: Emails MUST be triggered the same way however the request was saved (form, Employee Center or
  any other entry path).
- **FR-017**: Installing the app or its demo data MUST NOT send email.

### Key Entities

- **Travel Request**: the existing record. Its state and departure date decide which emails are due.
- **Submitter and Traveler**: existing users named on the request; recipients of decisions and, for the
  Traveler, reminders.
- **Tour coordinators**: the people who review requests; recipients of review and escalation emails.
- **Notification preference**: a user's choice about which Traveler emails they receive.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Recipients' emails are generated within 5 minutes of a submission or decision.
- **SC-002**: In testing, every trip already Approved at the daily check 3 days before departure produces
  exactly one reminder, and no trip in another state produces one.
- **SC-003**: In testing, every request still undecided 7 days or less before departure is escalated by the
  next daily check.
- **SC-004**: In testing, no email subject contains any value from a request, and no email body contains a
  passport date, justification or cost.
- **SC-005**: In testing, no person who is not a named recipient receives a Traveler email.
- **SC-006**: A save that triggers email succeeds in 100% of tests, including when a recipient has no
  address.

## Assumptions

- **Timing**: the reminder is 3 days before departure and escalation starts 7 days before. The daily check
  runs once a day, and days are counted by calendar date in the instance's time zone.
- **Email delivery is not required to accept this feature**: the project runs on a personal developer
  instance, so acceptance is checked against the emails the instance generates. Real delivery is an optional
  manual check. Turning sending on affects the whole instance and needs the owner's say-so. See
  [email-setup.md](email-setup.md).
- **Format**: one email per event per request, in English. No digests.
- **Feature 005**: formal approvals are expected to replace the "needs review" email of FR-001. The decision,
  reminder and escalation emails stay.
- **Out of scope**: chat, SMS and push notifications; approving or rejecting by replying to an email; users
  choosing their own reminder timing; booking.
- **Changes earlier scope**: feature 001 listed notifications as out of scope for v1. This feature brings
  them into scope.
