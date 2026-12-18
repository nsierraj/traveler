# Quickstart: validating email notifications

## Prerequisites

- `npm run build` passes and `keys.ts` is committed.
- Owner approval to deploy. ATF enabled (`sn_atf.runner.enabled`).
- Check results in **System Logs > Emails**. The tests were run with sending on, so emails really go out;
  they have not been tried with sending off.

## Setup

1. `npm run deploy`
2. Add yourself, or a test user with a fictitious address, to **Tour Coordinators**.

## Automated (ATF, "Traveler Regression")

Test users need an email address at `example.org`. Coordinator test users are added to the group.

| Scenario | Expected |
|---|---|
| Added to group / removed from group | gains and loses read access and coordinator emails |
| Submit, reject, resubmit | "needs review" each submission; "rejected" once |
| Approve, submitter ≠ traveler | both are recipients |
| Submitter = traveler | listed once |
| Save as draft, or save without a state change | no email |
| Daily checks run twice (2031 dates) | one reminder, one escalation |
| Draft, rejected, or departed requests | neither |
| Traveler turns off Approved; a coordinator tries to turn off "needs review" | traveler gets none, submitter does; coordinator still gets it |
| Existing 001 and 002 tests | still pass |

## Manual

| Check | Expected |
|---|---|
| Order from Employee Center | "needs review" generated |
| Read each subject and body | matches [contracts/notifications.md](contracts/notifications.md) |
| Open the link as a coordinator and as a user with no role | opens; refused |
| A user who has already received an Approved email opens Notification Preferences, finds Approved under "Traveler", switches it off and then back on; a coordinator tries the same with Needs review | Approved is listed and can be switched off and on; Needs review cannot be switched off |
| Demo install | no email generated |
| Real delivery (optional) | see [email-setup.md](email-setup.md) |
