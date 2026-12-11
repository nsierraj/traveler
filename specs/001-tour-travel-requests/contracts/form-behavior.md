# Contract: Form, Policies and Navigation

**Covers**: FR-013, FR-015, FR-016, FR-023, User Story 1, and SC-005. Design rationale is in
[research.md](../research.md) R8 and R12. Fields and validation are in
[data-model.md](../data-model.md).

## Form layout (default view)

| Section | Fields, in order |
|---|---|
| Trip Basics | Title, State (read-only), Artist/act, Traveler, Submitted by (read-only), Purpose, Tour name, Show date, Destination city, Departure date, Return date |
| Travel Details | Transportation, Flight class, Rental car size, Mileage estimate |
| International Travel | International trip, Passport expiration date, Visa required |
| Justification | Business justification, Estimated total cost |

- `state_model` is not placed on the form.
- Below the Justification section is the platform activity (history) formatter, which shows the
  audit history (FR-008). Read `form-formatters-guide` for its formatter name.

## UI policies (client side)

Each policy controls only its own fields. When its condition is true it shows them (and makes
them mandatory where noted). With **reverse if false** and **on load** turned on, the same policy
hides them again when the condition is false. No two policies touch the same field, so the outcome
doesn't depend on evaluation order.

| # | Condition | Fields controlled (shown when true, hidden when false) | Mandatory when shown |
|---|---|---|---|
| P1 | `transportation` = flight | Flight class | Yes |
| P2 | `transportation` = car_rental | Rental car size | Yes |
| P3 | `transportation` = personal_vehicle | Mileage estimate | Yes |
| P4 | `international` = true | Passport expiration date, Visa required | Passport only |
| P5 | `purpose` IN (tour_leg, festival) | Tour name, Show date | Yes |

With Transportation empty, P1–P3 are all false, so all three detail fields are hidden. The policies
cover all 3 transportation types × 2 international settings (SC-005).

## Data policies (server side)

These enforce the mandatory part of the policies above on forms, imports and web services.

| # | Condition | Mandatory |
|---|---|---|
| D1 | `transportation=flight` | `flight_class` |
| D2 | `transportation=car_rental` | `rental_car_size` |
| D3 | `transportation=personal_vehicle` | `mileage_estimate` |
| D4 | `international=true` | `passport_expiration` |
| D5 | `purpose=tour_leg^ORpurpose=festival` | `tour_name`, `show_date` |

## Navigation

| Element | Value |
|---|---|
| Application menu | **Tour Travel**, available to `x_2344505_traveler.user` |
| Module | **Travel Requests**: list of `x_2344505_traveler_request`, default view, sorted by Departure date ascending |

## Required tests (Principle V)

| Test | Expectation |
|---|---|
UI policies are tested through the form (`atf.form` steps). Data policies are tested through REST,
because on the form the UI policy blocks the save in the browser before the server is reached.

| Test | Path | Expectation |
|---|---|---|
| On a new form, set each Transportation value in turn, then clear it | Form | Only the matching detail field is visible and mandatory; none is visible when empty (P1 to P3) |
| Toggle International trip | Form | Passport and Visa appear and disappear; Passport is mandatory when shown (P4) |
| Set Purpose to Tour Leg, then Recording Session | Form | Tour fields appear (mandatory), then hide (P5) |
| Insert Flight with no Flight class; Car Rental with no size; Personal Vehicle with no mileage | REST | Each insert is refused (D1 to D3) |
| Insert with International = true and no passport date | REST | Refused (D4) |
| Insert a Tour Leg with no tour name or show date | REST | Refused (D5) |
| Save Flight with a class, switch to Car Rental with a size, save | Form | Flight class is cleared (FR-013) |
| Open Tour Travel › Travel Requests as a user | List | The list shows only the user's own requests |
