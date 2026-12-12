# Data Model: Tour Travel Requests

**Feature**: `001-tour-travel-requests` | **Plan**: [plan.md](plan.md) | **Research**: [research.md](research.md)

## Entity: Travel Request (`x_2344505_traveler_request`)

- **Table**: standalone, not extending another table. `audit: true`. `allowWebServiceAccess: true`.
  Display field: `title`.
- **Label**: "Travel Request" (plural "Travel Requests").
- **Ownership**: the columns are on a new table owned by this scope, so they need no prefix.

### Fields

The order matches FR-001 and the form layout. "Req." is the dictionary `mandatory` flag; conditional
requirements are listed under Validation.

| # | Column | Label | Type | Req. | Default / notes |
|---|---|---|---|---|---|
| **Trip Basics** | | | | | |
| 1 | `title` | Title | String (100) | Yes | |
| 2 | `state` | State | Choice | Yes | `draft`. Read-only on the form; changed only through UI actions (see the lifecycle contract) |
| 3 | `artist` | Artist/act | String (100) | Yes | |
| 4 | `traveler` | Traveler | Reference → `sys_user` | Yes | Defaults to the current user |
| 5 | `submitted_by` | Submitted by | Reference → `sys_user` | | Read-only. Set on the server at insert (R10). Only admins can change it (ACL A7) |
| 6 | `purpose` | Purpose | Choice | | |
| 7 | `tour_name` | Tour name | String (100) | | Conditional (V2) |
| 8 | `show_date` | Show date | Date | | Conditional (V2) |
| 9 | `destination_city` | Destination city | String (100) | | |
| 10 | `departure_date` | Departure date | Date | Yes | |
| 11 | `return_date` | Return date | Date | Yes | |
| **Travel Details** | | | | | |
| 12 | `transportation` | Transportation | Choice | Yes | |
| 13 | `flight_class` | Flight class | Choice | | Conditional (V3) |
| 14 | `rental_car_size` | Rental car size | Choice | | Conditional (V3) |
| 15 | `mileage_estimate` | Mileage estimate | Integer | | Conditional (V3). Must be ≥ 0 (V3b) |
| **International Travel** | | | | | |
| 16 | `international` | International trip | Boolean | | `false` |
| 17 | `passport_expiration` | Passport expiration date | Date | | Conditional (V4) |
| 18 | `visa_required` | Visa required | Boolean | | `false` |
| **Justification** | | | | | |
| 19 | `business_justification` | Business justification | Multi-line text (4000) | Yes | |
| 20 | `estimated_cost` | Estimated total cost | Currency (`GenericColumn`) | | Defaults to USD (R4) |
| **System (not on the form)** | | | | | |
| — | `state_model` | State model | Reference → `sttrm_model` | | Always set on the server at insert (R6). Only admins can change it (ACL A8) |

`submitted_by` is not in the PRD. It was added to the spec (FR-001, FR-006) as the way the system
identifies "the submitter" in FR-007 and FR-018 (R10).

**Set on every insert, overriding any supplied value** (the "Set defaults on insert" rule, then
"Assign state model"):
- `submitted_by` = the current user
- `state` = `draft` (FR-004)
- `state_model` = the active model for this table

### Choice values

Stored value → label:

| Field | Choices |
|---|---|
| `state` | `draft` → Draft, `submitted` → Submitted, `approved` → Approved, `rejected` → Rejected |
| `purpose` | `tour_leg` → Tour Leg, `festival` → Festival, `promo` → Promo Appearance, `recording` → Recording Session, `other` → Other |
| `transportation` | `flight` → Flight, `car_rental` → Car Rental, `personal_vehicle` → Personal Vehicle |
| `flight_class` | `economy` → Economy, `premium_economy` → Premium Economy, `business` → Business |
| `rental_car_size` | `compact` → Compact, `mid_size` → Mid-size, `full_size` → Full-size, `suv` → SUV |

**Tour-related**: `purpose IN tour_leg, festival`. This is the constitution v1.1.0 Principle IV
definition.

### Personal data (Principle III)

| Field | Justification |
|---|---|
| `traveler` | Identifies who the travel is booked for |
| `submitted_by` | Identifies the submitter, so access and edit rights can be enforced (spec FR-006) |
| `passport_expiration` | Confirms the passport is valid through the return date |

No other personal data is stored. These values MUST NOT appear in logs or in error-message text.

## Validation rules

Enforced on the server. "Mechanism" refers to [research.md](research.md).

| ID | Rule | Mechanism | Error message (FR-014) |
|---|---|---|---|
| V1 | `return_date` ≥ `departure_date` | Business rule `validateTravelRequest` (R9) | "Return date must be on or after the departure date." |
| V2a | If tour-related: `tour_name` and `show_date` are present | Data Policy (forms, REST, imports) and business rule `validateTravelRequest` (every path) | "Tour name and show date are required for tour-related purposes." |
| V2b | If tour-related: `departure_date` ≤ `show_date` ≤ `return_date` | Business rule `validateTravelRequest` | "Show date must fall between the departure and return dates." |
| V3 | `flight_class` is required for `flight`, `rental_car_size` for `car_rental`, `mileage_estimate` for `personal_vehicle` | Data Policy and business rule `validateTravelRequest` | \"Flight class is required for flights.\", \"Rental car size is required for car rentals.\" or \"Mileage estimate is required for personal vehicles.\" |
| V3b | `mileage_estimate` ≥ 0 | Business rule `validateTravelRequest` (the build doesn't write a column `min`) | "Mileage estimate can't be negative." |
| V4a | If `international`: `passport_expiration` is present | Data Policy and business rule `validateTravelRequest` | "Passport expiration date is required for international trips." |
| V4b | If `international`: `passport_expiration` ≥ `return_date` | Business rule `validateTravelRequest` | "Passport must be valid through the return date." |

**Clearing** (FR-013, business rule `clearInapplicableFields`, which runs before validation):

| When | Clear |
|---|---|
| `transportation` ≠ `flight` | `flight_class` |
| `transportation` ≠ `car_rental` | `rental_car_size` |
| `transportation` ≠ `personal_vehicle` | `mileage_estimate` |
| `international` = false | `passport_expiration`, `visa_required` (set to false) |
| Not tour-related | `tour_name`, `show_date` |

**Messages (FR-014)**: the platform's standard messages satisfy "names the rule that failed" in
two cases:
- Data-policy refusals on forms, REST and imports: the mandatory-field message names the missing field.
  The business rule repeats V2a, V3 and V4a with its own messages for every other path, because data
  policies don't fire for scripted inserts (first ATF run).
- State Model refusals: the blocked-transition message names the transition.

The three business-rule checks use the custom messages above.

**Edge cases**:
- `departure_date` = `return_date` passes V1.
- `passport_expiration` = `return_date` passes V4b.
- `show_date` equal to either end date passes V2b.

## State transitions

States: `draft` (initial), `submitted`, `approved`, `rejected`.

```
draft ──submit──▶ submitted ──approve──▶ approved
                    │   ▲
              reject│   │resubmit
                    ▼   │
                  rejected
```

| From | To | Allowed actor (condition script) |
|---|---|---|
| `draft` | `submitted` | `submitted_by` = current user, OR has `x_2344505_traveler.admin` |
| `rejected` | `submitted` | `submitted_by` = current user, OR has `x_2344505_traveler.admin` |
| `submitted` | `approved` | Has `x_2344505_traveler.coordinator`. The admin role contains coordinator |
| `submitted` | `rejected` | Has `x_2344505_traveler.coordinator`. The admin role contains coordinator |

**Creation**: every new request is saved as `draft`, whatever State was supplied. The "Set defaults
on insert" rule enforces this on every path, so a request can't be created already Submitted,
Approved or Rejected.

Every other change is refused by the State Model's enforcement rule (R6). This covers skipping states
(draft → approved), moving backward (approved → anything) and same-actor violations (a submitter
approving their own request).

The audit trail (FR-008) comes from the table's auditing: who changed which field, and when.

## Related entities

- **User (`sys_user`)**: existing platform records. Referenced by `traveler` and `submitted_by`. The
  demo data adds three made-up users (R12).

## Demo records

Business rules don't run when the app installs its package records. Each demo request must therefore
be complete and valid as written:

- `traveler` and `submitted_by` are both set to that act's demo user. Use the exported demo-user
  variable, never a sys_id.
- `state_model` is set to the exported `StateModel` variable.
- `state` is `draft`.
- Every value satisfies V1–V4 by construction. Fields the clearing rule would blank are left
  empty.

After the first install, confirm that `submitted_by` and `state_model` are populated on all seven
records.
- **Roles (`sys_user_role`)**: `x_2344505_traveler.user`, `.coordinator` and `.admin`, with containment
  (R11).
- **State Model (`sttrm_model` with its states, transitions and conditions)**: platform metadata created
  by `StateModel()` (R6).
