# Contract: Access Control

**Covers**: FR-017 to FR-022, User Story 4 and Constitution Principle III. Design rationale is in
[research.md](../research.md) R10 and R11.

## Roles

| Role | Contains | Granted to |
|---|---|---|
| `x_2344505_traveler.user` | — | Artists and crew who submit travel |
| `x_2344505_traveler.coordinator` | `user` | Tour coordinators |
| `x_2344505_traveler.admin` | `coordinator` | App administrators. Platform admins can be given this role |

## Record ACLs on `x_2344505_traveler_request`

The record ACLs below are the whole access surface: no operation is left without an ACL. A user is
granted an operation if *any* allow rule for it passes; within a rule, the role AND the condition
must both pass.

| # | Operation | Role | Condition | Purpose |
|---|---|---|---|---|
| A1 | create | `user` | — | Any app user can create a request (FR-018) |
| A2 | read | `user` | `submitted_by` = me OR `traveler` = me | Users see only their own (FR-018) |
| A3 | read | `coordinator` | — | Coordinators see all (FR-019) |
| A4 | write | `user` | `submitted_by` = me AND `state` IN (draft, rejected) | Submitters edit only while Draft or Rejected (FR-018) |
| A5 | write | `admin` | — | Admins edit any request (FR-020) |
| A6 | delete | `admin` | — | Only admins delete (FR-020) |
| A7 | write, field `submitted_by` | `admin` | — | Ownership can't be reassigned by non-admins (FR-006, R10) |
| A8 | write, field `state_model` | `admin` | — | The lifecycle link can't be removed by non-admins (R6, R10) |

A7 and A8 are field-level ACLs. They narrow A4: a submitter can still edit their own Draft or
Rejected request, just not these two fields. The insert-time business rules set both fields on the
server, and business rules aren't subject to ACLs.

- "Me" is written as the dynamic current-user condition (`javascript:gs.getUserID()` or the platform's
  dynamic "is (dynamic) Me" operator). A user's own sys_id is never hard-coded.
- Users without any app role match no allow rule, so they can neither read nor create (FR-021).
- Coordinators have no write ACL. They approve and reject through UI actions. See
  [lifecycle.md](lifecycle.md).
- Field-level ACLs: none in v1. Visibility is the same for every field of a readable record.

## Field-level ACLs (`*`)

The table-level ACLs gate the record. The platform also needs a rule for the individual fields, otherwise
users get uneditable fields on a new form and coordinators read a record with blank values (found in the
first ATF run). These mirror A1 to A5 and apply to every field except `submitted_by` and `state_model`,
whose more specific ACLs (A7, A8) take precedence for writes.

| # | Operation | Role | Condition |
|---|---|---|---|
| A9 | create, field `*` | `user` | — |
| A10 | read, field `*` | `user` | `submitted_by` = me OR `traveler` = me |
| A11 | read, field `*` | `coordinator` | — |
| A12 | write, field `*` | `user` | `submitted_by` = me AND `state` IN (draft, rejected) |
| A13 | write, field `*` | `admin` | — |

## Row filtering (lists)

There is no data filter. An earlier design added a security data filter; it appeared to hide users' own
rows and was removed (owner-confirmed 2026-12-12). The record ACLs above are the whole enforcement, and lists
show only rows the user can read.

## Web service access

The table sets `allowWebServiceAccess: true`, so REST inserts and updates reach the data policies,
the business rules and the State Model. The ACLs above apply to REST the same way they apply to the
UI.

## Application access

- The application menu "Tour Travel" and the module "Travel Requests" are visible to
  `x_2344505_traveler.user`, which coordinators and admins inherit through containment.

## Required tests (Principle V)

Each test creates and impersonates its own users.

| Test | Expectation |
|---|---|
| User A creates a request, user B (`user` role) lists requests | B doesn't see A's request; opening it directly is refused |
| A submits a request naming B as Traveler | B can read it, but not edit it |
| A edits their own request in Draft, then in Rejected | Both edits succeed |
| A edits their own request in Submitted, then in Approved | Both edits are refused |
| A user with no app role | Can't read or create any request |
| A coordinator | Can read every request; can't edit fields directly |
| An app admin | Can read, edit and delete any request |
| Anyone other than an admin deletes a request | Refused |
| A user inserts a request with `submitted_by` set to another user | Saved with `submitted_by` = the caller ("Set defaults on insert", R10) |
| A submitter updates their own Draft, changing `submitted_by` or blanking `state_model` | Those field changes are refused; both values are unchanged (A7, A8) |
| A names user C (no app role) as Traveler | C can't see the request. After C is given `user`, C can read it |
