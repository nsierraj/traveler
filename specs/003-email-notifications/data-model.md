# Data Model: Travel Request Email Notifications

## Travel Request: new columns (system, not on the form)

| Column | Type | Default | Meaning |
|---|---|---|---|
| `reminder_sent_for` | Date | empty | Departure date the reminder was last sent for |
| `escalation_sent` | True/False | false | Escalated since the last submission |

- The existing field-level `*` ACLs cover both. No new ACLs.
- A submitter could set a marker on their own Draft, for example through REST. This is harmless: submitting
  resets both, and suppressing your own reminder affects only you.
- Neither is personal data.
- A before-update rule, **Travel Request: Reset notification markers** (order 70,
  `stateCHANGESTOsubmitted`), empties `reminder_sent_for` and sets `escalation_sent` to false.
- The daily job writes a marker with a normal `update()`, so the change stays in the audit history
  (Principle IV). `setWorkflow(false)` would turn auditing off. Notifications react only to state changes, so
  the write sends nothing else.

## Tour Coordinators group

| Record | Values |
|---|---|
| `sys_user_group` | name `Tour Coordinators` |
| `sys_group_has_role` | that group, role `x_2344505_traveler.coordinator` |

Members (`sys_user_grmember`) are added on the instance by a platform administrator. They are not in source.

## State transitions

Unchanged from feature 001. Notifications only react to them.
