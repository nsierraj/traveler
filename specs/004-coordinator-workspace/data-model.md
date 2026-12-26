# Data Model: Coordinator Workspace

No new tables, columns or relationships. The workspace reads `x_2344505_traveler_request` (feature 001) and its
`state` and `departure_date` fields.

## Lists (the four workspace views)

| List | Condition | Order |
|---|---|---|
| Awaiting decision | `state=submitted` | as the platform default |
| Upcoming approved | `state=approved` | `departure_date` ascending |
| Rejected | `state=rejected` | as the platform default |
| All | none | as the platform default |

## Fields shown

- In lists: title, artist, traveler, destination city, departure and return dates, state.
- In the record view: the same, without passport expiration, business justification or estimated cost (FR-008).
