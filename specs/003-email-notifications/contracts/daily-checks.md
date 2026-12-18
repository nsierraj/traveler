# Contract: daily checks

`runDailyChecks(today)`: `today` is `yyyy-MM-dd`, a calendar date in the instance time zone.

| Check | Selects | Then |
|---|---|---|
| Reminder | `state=approved`, `departure_date` = today + 3, `reminder_sent_for` ≠ `departure_date` | set `reminder_sent_for` = `departure_date`, then queue `trip.reminder` |
| Escalation | `state=submitted`, `departure_date` from today to today + 7, `escalation_sent` false | set `escalation_sent` = true, then queue `review.overdue` |

- Running it twice with the same `today` queues nothing the second time.
- An event is queued only if the marker update succeeds, so a refused update cannot repeat an email daily.
- One failing request does not stop the others. Log its sys_id and the error, never its values.
- Date arithmetic is calendar arithmetic on the date string (`addDaysUTC`, then
  `getDate().getByFormat('yyyy-MM-dd')`).
- The scheduled script imports a module function that passes
  `new GlideDateTime().getLocalDate().getByFormat('yyyy-MM-dd')`.
- ATF calls the same function through the wrapper with dates in 2031, so no other request matches.
- The insert rule forces Draft, so a test cannot insert a Submitted or Approved request. It inserts a Draft,
  then updates it to Submitted and on to Approved, as users the state model allows.
