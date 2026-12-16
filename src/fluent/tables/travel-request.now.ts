import {
    Table,
    StringColumn,
    ChoiceColumn,
    ReferenceColumn,
    DateColumn,
    IntegerColumn,
    BooleanColumn,
    MultiLineTextColumn,
    GenericColumn,
} from '@servicenow/sdk/core'

// Field definitions follow specs/001-tour-travel-requests/data-model.md.
// The exported variable name MUST match the table name.
export const x_2344505_traveler_request = Table({
    name: 'x_2344505_traveler_request',
    label: 'Travel Request',
    display: 'title',
    audit: true,
    allowWebServiceAccess: true,
    schema: {
        // ---- Trip Basics ----
        title: StringColumn({ label: 'Title', maxLength: 100, mandatory: true }),
        state: ChoiceColumn({
            label: 'State',
            mandatory: true,
            readOnly: true,
            default: 'draft',
            choices: {
                draft: { label: 'Draft', sequence: 100 },
                submitted: { label: 'Submitted', sequence: 200 },
                approved: { label: 'Approved', sequence: 300 },
                rejected: { label: 'Rejected', sequence: 400 },
            },
        }),
        artist: StringColumn({ label: 'Artist/act', maxLength: 100, mandatory: true }),
        traveler: ReferenceColumn({
            label: 'Traveler',
            referenceTable: 'sys_user',
            mandatory: true,
            default: 'javascript:gs.getUserID()',
        }),
        submitted_by: ReferenceColumn({
            label: 'Submitted by',
            referenceTable: 'sys_user',
            readOnly: true,
        }),
        purpose: ChoiceColumn({
            label: 'Purpose',
            choices: {
                tour_leg: { label: 'Tour Leg', sequence: 100 },
                festival: { label: 'Festival', sequence: 200 },
                promo: { label: 'Promo Appearance', sequence: 300 },
                recording: { label: 'Recording Session', sequence: 400 },
                other: { label: 'Other', sequence: 500 },
            },
        }),
        tour_name: StringColumn({ label: 'Tour name', maxLength: 100 }),
        show_date: DateColumn({ label: 'Show date' }),
        destination_city: StringColumn({ label: 'Destination city', maxLength: 100 }),
        departure_date: DateColumn({ label: 'Departure date', mandatory: true }),
        return_date: DateColumn({ label: 'Return date', mandatory: true }),

        // ---- Travel Details ----
        transportation: ChoiceColumn({
            label: 'Transportation',
            mandatory: true,
            choices: {
                flight: { label: 'Flight', sequence: 100 },
                car_rental: { label: 'Car Rental', sequence: 200 },
                personal_vehicle: { label: 'Personal Vehicle', sequence: 300 },
            },
        }),
        flight_class: ChoiceColumn({
            label: 'Flight class',
            choices: {
                economy: { label: 'Economy', sequence: 100 },
                premium_economy: { label: 'Premium Economy', sequence: 200 },
                business: { label: 'Business', sequence: 300 },
            },
        }),
        rental_car_size: ChoiceColumn({
            label: 'Rental car size',
            choices: {
                compact: { label: 'Compact', sequence: 100 },
                mid_size: { label: 'Mid-size', sequence: 200 },
                full_size: { label: 'Full-size', sequence: 300 },
                suv: { label: 'SUV', sequence: 400 },
            },
        }),
        // A column-level `min` isn't written to the dictionary by the build, so "mileage >= 0" (V3b) is
        // enforced in the validation business rule (src/server/travel-request/validate-travel-request.ts).
        mileage_estimate: IntegerColumn({ label: 'Mileage estimate' }),

        // ---- International Travel ----
        international: BooleanColumn({ label: 'International trip', default: false }),
        passport_expiration: DateColumn({ label: 'Passport expiration date' }),
        visa_required: BooleanColumn({ label: 'Visa required', default: false }),

        // ---- Justification ----
        business_justification: MultiLineTextColumn({
            label: 'Business justification',
            maxLength: 4000,
            mandatory: true,
        }),
        // The SDK has no dedicated currency column type: GenericColumn is the documented escape hatch
        // (research.md R4). The first build must confirm this renders as a currency field.
        estimated_cost: GenericColumn({ label: 'Estimated total cost', columnType: 'currency' }),

        // ---- System (not placed on the form) ----
        state_model: ReferenceColumn({
            label: 'State model',
            referenceTable: 'sttrm_model',
        }),
        // Send-once markers for the daily checks (specs/003-email-notifications/data-model.md).
        reminder_sent_for: DateColumn({ label: 'Reminder sent for' }),
        escalation_sent: BooleanColumn({ label: 'Escalation sent', default: false }),
    },
})
