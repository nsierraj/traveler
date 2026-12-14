# Data Model: Coordinator Dashboard and Employee Center Request Item

**Feature**: `002-coordinator-dashboard-catalog-item` | **Plan**: [plan.md](plan.md) | **Research**: [research.md](research.md)

## Schema changes

**None.** This feature adds no table, column or choice. Both entry points use the `x_2344505_traveler_request`
table from feature 001 as it is: the dashboard reads it, and the catalog item creates records in it. Every field,
choice value and validation rule is defined in
[feature 001's data-model.md](../001-tour-travel-requests/data-model.md) and is unchanged.

## Personal data (Principle III)

No new personal data is collected or stored (FR-017). The dashboard shows `artist`, `traveler` and dates that
coordinators can already read. It shows no passport value and no justification text.

## Catalog variables to Travel Request fields

One variable per field. The variable's choice values MUST be the stored values below (they match feature 001's
"Choice values").

| # | Variable | Type | Required | Maps to `Travel Request.<field>` | Notes |
|---|---|---|---|---|---|
| 1 | `title` | Single-line text | Yes | `title` | |
| 2 | `artist` | Single-line text | Yes | `artist` | |
| 3 | `traveler` | Reference to User | Yes | `traveler` | Defaults to the person ordering |
| 4 | `purpose` | Select box | | `purpose` | `tour_leg`, `festival`, `promo`, `recording`, `other` |
| 5 | `tour_name` | Single-line text | When tour-related | `tour_name` | Shown by policy P5 |
| 6 | `show_date` | Date | When tour-related | `show_date` | Shown by policy P5 |
| 7 | `destination_city` | Single-line text | | `destination_city` | |
| 8 | `departure_date` | Date | Yes | `departure_date` | |
| 9 | `return_date` | Date | Yes | `return_date` | |
| 10 | `transportation` | Select box | Yes | `transportation` | `flight`, `car_rental`, `personal_vehicle` |
| 11 | `flight_class` | Select box | When Flight | `flight_class` | Shown by policy P1. `economy`, `premium_economy`, `business` |
| 12 | `rental_car_size` | Select box | When Car Rental | `rental_car_size` | Shown by policy P2. `compact`, `mid_size`, `full_size`, `suv` |
| 13 | `mileage_estimate` | Single-line text (whole number) | When Personal Vehicle | `mileage_estimate` | Shown by policy P3 |
| 14 | `international` | Checkbox | | `international` | |
| 15 | `passport_expiration` | Date | When international | `passport_expiration` | Shown by policy P4 |
| 16 | `visa_required` | Checkbox | | `visa_required` | Shown by policy P4 |
| 17 | `business_justification` | Multi-line text | Yes | `business_justification` | |
| 18 | `estimated_cost` | Single-line text (amount) | | `estimated_cost` | Currency column; conversion in the pre-insert script `prepareOrder` (research R7, V6) |

The producer does **not** map `state`, `submitted_by` or `state_model`. The table's insert rules set them
(feature 001), so a forged value can't reach the record (spec User Story 3, scenario 4).

## Catalog UI policies

Five, mirroring feature 001's form UI policies P1 to P5. Each controls only its own variables and reverses when
its condition is false.

| Policy | Condition | Variables shown (and required) |
|---|---|---|
| C1 | `transportation = flight` | `flight_class` (required) |
| C2 | `transportation = car_rental` | `rental_car_size` (required) |
| C3 | `transportation = personal_vehicle` | `mileage_estimate` (required) |
| C4 | `international` checked | `passport_expiration` (required), `visa_required` |
| C5 | `purpose` in (`tour_leg`, `festival`) | `tour_name` (required), `show_date` (required) |

These are a convenience. The same rules are enforced by the table's business rules on every path.

## Dashboard data sources

All against `x_2344505_traveler_request`. Fields used: `state`, `international`, `title`, `artist`, `traveler`,
`destination_city`, `departure_date`. See [contracts/dashboard.md](contracts/dashboard.md) for the exact queries.

## Platform records this feature creates

| Record | Table | Purpose |
|---|---|---|
| Traveler users (user criteria) | `user_criteria` | Audience of the catalog item: holders of `x_2344505_traveler.user` |
| Tour Travel (category) | `sc_category` | Where the item sits in the Service Catalog |
| Travel (topic) | `topic` | Makes the item discoverable in Employee Center |
| Coordinator Dashboard | `par_dashboard` | The dashboard |
| Coordinator Dashboard (module) | `sys_app_module` | Navigation entry under Tour Travel |
| Request Tour Travel | `sc_cat_item_producer` | The record producer |

## Demo data (FR-018)

Five new demo requests (research R10), in addition to feature 001's seven (all Draft). Built like the existing
ones: fictitious acts, the existing three demo users as Traveler and submitter, valid under every rule, with
`state` set explicitly.

| Act | Destination | Purpose | State | Departs (approx.) |
|---|---|---|---|---|
| Querystring | Denver | Tour Leg | Submitted | 2027-02-04 |
| The Rollbacks | Portland | Festival | Submitted | 2027-02-18 |
| Major Outage | Miami | Tour Leg | Approved | 2027-01-21 |
| Querystring | Boston | Promo Appearance | Approved | 2027-02-09 |
| The Rollbacks | Atlanta | Recording Session | Rejected | 2027-03-02 |

Dates are fixed, so the "departing within 90 days" entries age. They are illustrative.
