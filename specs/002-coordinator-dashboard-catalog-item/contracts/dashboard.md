# Contract: Coordinator Dashboard

**Covers**: FR-001 to FR-007, User Story 1, User Story 3 (dashboard scenarios), User Story 4, SC-001, SC-004
to SC-006. Design rationale is in [research.md](../research.md) R2 to R4 and R10.

## Dashboard

| Property | Value |
|---|---|
| Name | Tour Travel Coordinator Dashboard |
| Tab | one, "Overview" |
| Grid | 48 columns; widths authored in real 48-column units |
| Data | live from `x_2344505_traveler_request` every time it is opened (FR-005) |
| Changes data? | never (FR-004); it only reads and links |

## Widgets

Top row: five scores. Below: the two lists.

| # | Title | Component | Query / aggregate | Notes |
|---|---|---|---|---|
| W1 | Draft | `single-score` | COUNT, `state=draft` | `showZero: true` |
| W2 | Awaiting decision | `single-score` | COUNT, `state=submitted` | `showZero: true` |
| W3 | Approved | `single-score` | COUNT, `state=approved` | `showZero: true` |
| W4 | Rejected | `single-score` | COUNT, `state=rejected` | `showZero: true` |
| W5 | Open international trips | `single-score` | COUNT, `international=true^stateINdraft,submitted` | `showZero: true` |
| W6 | Awaiting a decision | `list-simple` | `state=submitted^ORDERBYdeparture_date`, limit 10 | columns: title, artist, traveler, destination_city, departure_date; links on; "view all" opens the Submitted list |
| W7 | Departing in the next 90 days | `list-simple` | `state=approved^departure_date>=javascript:gs.beginningOfToday()^departure_date<=javascript:gs.daysAgoEnd(-90)^ORDERBYdeparture_date` | same columns |

- `columns` is one comma-separated string (not an array), and sorting always names a field.
- Shows no passport value, no justification and no cost (FR-017).
- With no matching requests each score shows 0 and each list its empty message, never an error (FR-007).

## Access

| Subject | Access | How |
|---|---|---|
| Tour coordinator | Read | dashboard permission by role `x_2344505_traveler.coordinator` |
| App admin | Read | role containment (admin contains coordinator) |
| Traveler user, no-role user | None | no permission; the widgets also read through the viewer's own table access |

- The dashboard is read-only for everyone (`canWrite`, `canShare` off).
- Navigation: a module **Coordinator Dashboard** under the Tour Travel menu, visible to the coordinator role.

## Verification (research R11: V1, V2, V3)

These are proved at the early checkpoint, not assumed.

| Check | Method |
|---|---|
| Scores show 0 on an empty filter, and the counts match the Travel Requests list (SC-005) | Manual: compare each score with the list view as a coordinator |
| W7's date window includes today and 90 days out, and excludes beyond | Manual with demo data; adjust the expression if it fails |
| A coordinator, an app admin and a user with only the Traveler user role, and a user with no role | ATF visibility test per role, or a read-only query of the permission records if no ATF step fits |
| The module opens the dashboard | Manual: click it as a coordinator |
| A listed request opens, and its Approve/Reject buttons work | Manual |

## Required tests (Principle V)

| Test | Expectation |
|---|---|
| Visibility as each role (coordinator, app admin, Traveler user, no role) | Coordinator and admin can open it; the others cannot |
| With demo data, a coordinator opens the dashboard | Each of the four state scores is at least 1; W6 and W7 are not empty (SC-006) |
| A listed request is opened | It opens, showing the request |
