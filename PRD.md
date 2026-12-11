# Tour Travel Request App: Product Requirements

Build out a tour travel request app for Glide Records Music, an independent record label, so crew and
artists can submit travel for tour dates. Create everything below inside the Traveler app
(`x_2344505_traveler`).

## Data model

Create one table called **Travel Request** with these fields:

### Trip basics

| Field | Type | Required |
|---|---|---|
| Title | String | Yes |
| State | Choice: Draft, Submitted, Approved, Rejected (default Draft) | Yes |
| Artist/act | String (e.g. "Querystring") | Yes |
| Traveler | Reference to User (defaults to the submitter) | Yes |
| Purpose | Choice: Tour Leg, Festival, Promo Appearance, Recording Session, Other | |
| Tour name | String | When Purpose is Tour Leg or Festival |
| Show date | Date | When Purpose is Tour Leg or Festival |
| Destination city | String | |
| Departure date | Date | Yes |
| Return date | Date | Yes |

### Travel details

| Field | Type | Required |
|---|---|---|
| Transportation | Choice: Flight, Car Rental, Personal Vehicle | Yes |
| Flight class | Choice: Economy, Premium Economy, Business | When Transportation is Flight |
| Rental car size | Choice: Compact, Mid-size, Full-size, SUV | When Transportation is Car Rental |
| Mileage estimate | Integer | When Transportation is Personal Vehicle |

### International travel

| Field | Type | Required |
|---|---|---|
| International trip | True/False | |
| Passport expiration date | Date | When International trip is true |
| Visa required | True/False | |

### Justification

| Field | Type | Required |
|---|---|---|
| Business justification | Long text | Yes |
| Estimated total cost | Currency | |

One request covers one traveler. Crew can submit a request on someone else's behalf by setting Traveler.

### Personal data justification

- **Traveler** identifies who the travel is booked for.
- **Passport expiration date** confirms the passport is still valid for the whole trip before an
  international request is approved.
- No other personal data (date of birth, passport number, loyalty numbers) is collected.

## Request lifecycle

Requests move through these states. The server enforces the transitions, so no other changes are allowed:

| From | To | Who |
|---|---|---|
| Draft | Submitted | Submitter or app admin |
| Rejected | Submitted | Submitter or app admin (resubmission after fixes) |
| Submitted | Approved | Any tour coordinator or app admin |
| Submitted | Rejected | Any tour coordinator or app admin |

## Validation

These rules run on the server, on insert and update:

- Return date must be on or after Departure date.
- Tour name and Show date are required when Purpose is Tour Leg or Festival, and Show date must fall
  between Departure date and Return date (inclusive).
- Transportation-specific required fields follow the table above.
- When International trip is true, Passport expiration date is required and must be on or after Return date.
- Detail fields that don't apply to the chosen Transportation are cleared, as are the passport and visa
  fields when International trip is false.

## Form layout

Display fields on the form in exactly the same order they appear in the data model above, grouped into
form sections matching the headings:

1. Trip Basics
2. Travel Details
3. International Travel
4. Justification

## UI policies

- When Transportation is **Flight**, show and require Flight class. Hide Rental car size and Mileage
  estimate.
- When Transportation is **Car Rental**, show and require Rental car size. Hide Flight class and Mileage
  estimate.
- When Transportation is **Personal Vehicle**, show and require Mileage estimate. Hide Flight class and
  Rental car size.
- When International trip is **true**, show Passport expiration date (required) and Visa required. When
  **false**, hide both.
- When Purpose is **Tour Leg** or **Festival**, show and require Tour name and Show date. Otherwise hide
  both.

UI policies are for convenience only. The server enforces the same rules (see Validation).

## Access control

All roles are scoped to the app:

| Role | Access |
|---|---|
| `x_2344505_traveler.user` | Create requests. Read requests they submitted or where they are the Traveler. Edit requests they submitted while they are Draft or Rejected. |
| `x_2344505_traveler.coordinator` | Includes `user`. Read all requests; approve or reject submitted requests. |
| `x_2344505_traveler.admin` | Includes `coordinator`. Full create, read, write and delete on all requests. Can be granted to platform admins. |

Every operation (create, read, write, delete) has an explicit ACL. No access depends on the platform
`admin` role.

## Application menu

Create an Application Menu called **Tour Travel** with one module called **Travel Requests** showing the
list view.

## Demo data

Create 7 sample travel requests for Glide Records Music artists, installed as demo data. All people,
dates and amounts are made up:

| Artist/act | Destination | Purpose | Scope | Transportation | Details |
|---|---|---|---|---|---|
| Querystring | Berlin | Festival | International | Flight | Business class; passport expiration date set; visa required |
| The Rollbacks | Austin | Tour Leg | Domestic | Personal Vehicle | Mileage estimate included |
| Major Outage | London | Tour Leg | International | Car Rental | Full-size; passport expiration date set; visa required |
| The Rollbacks | Nashville | Tour Leg | Domestic | Car Rental | Mid-size |
| Querystring | Chicago | Festival | Domestic | Personal Vehicle | Mileage estimate included |
| Major Outage | Los Angeles | Recording Session | Domestic | Flight | Premium Economy |
| Querystring | Seattle | Promo Appearance | Domestic | Flight | Economy |

Each demo request fills every required field (Title, Tour name and Show date where needed, dates,
Business justification) with made-up values.

The demo data also installs one made-up demo user per act, with the `x_2344505_traveler.user` role.
These users are the Travelers on the demo requests.

## Constitution dependency

Tour context is required only for Tour Leg and Festival requests. This relies on constitution v1.1.0,
which narrowed Principle IV accordingly (PR #3).

## Resolved questions

Settled with the project owner on 2026-12-11. The detailed spec is
`specs/001-tour-travel-requests/spec.md`.

- **Who approves**: any tour coordinator can approve or reject any submitted request.
- **Editing after Draft**: submitters can edit only while a request is Draft or Rejected. A rejected
  request can be fixed and resubmitted.
- **Show date window**: Show date must fall between Departure date and Return date, inclusive.
- **Demo Traveler**: made-up demo users, one per act.
