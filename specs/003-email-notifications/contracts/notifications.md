# Contract: Traveler notifications

All are on `x_2344505_traveler_request`, category "Traveler", with a link from the request-link mail script.

| Notification | Trigger | To | Subject (fixed text) | Can turn off |
|---|---|---|---|---|
| Needs review | update, state changes to submitted | Tour Coordinators group | A travel request needs your review | No |
| Approved | update, state changes to approved | `submitted_by`, `traveler` | A travel request was approved | Yes |
| Rejected | update, state changes to rejected | `submitted_by`, `traveler` | A travel request was rejected | Yes |
| Trip reminder | event `x_2344505_traveler.trip.reminder` | `traveler` | Reminder: your trip is coming up | Yes |
| Still waiting | event `x_2344505_traveler.review.overdue` | Tour Coordinators group | A travel request is still waiting for a decision | No |

## Body rules

- Allowed: title, act, traveler name, destination, departure and return dates, state.
- Never: passport expiration, visa required, business justification, estimated cost.
- "Rejected" also says the person who submitted the request can fix and resubmit it.
- Every body makes sense without opening the link.

## Build notes

- Write `\${field}` in `.now.ts` template literals.
- Avoid apostrophes in subject and body strings.
