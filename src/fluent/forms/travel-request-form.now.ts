import { Form, default_view } from '@servicenow/sdk/core'

// Default view form: four sections in FR-001 order, plus the activity (history) formatter below them.
// `state_model` is deliberately not placed on the form. See contracts/form-behavior.md.
export const travelRequestForm = Form({
    table: 'x_2344505_traveler_request',
    view: default_view,
    sections: [
        {
            caption: 'Trip Basics',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'title', type: 'table_field' },
                        { field: 'state', type: 'table_field' },
                        { field: 'artist', type: 'table_field' },
                        { field: 'traveler', type: 'table_field' },
                        { field: 'submitted_by', type: 'table_field' },
                        { field: 'purpose', type: 'table_field' },
                        { field: 'tour_name', type: 'table_field' },
                        { field: 'show_date', type: 'table_field' },
                        { field: 'destination_city', type: 'table_field' },
                        { field: 'departure_date', type: 'table_field' },
                        { field: 'return_date', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Travel Details',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'transportation', type: 'table_field' },
                        { field: 'flight_class', type: 'table_field' },
                        { field: 'rental_car_size', type: 'table_field' },
                        { field: 'mileage_estimate', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'International Travel',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'international', type: 'table_field' },
                        { field: 'passport_expiration', type: 'table_field' },
                        { field: 'visa_required', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Justification',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'business_justification', type: 'table_field' },
                        { field: 'estimated_cost', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Activity',
            content: [
                {
                    layout: 'one-column',
                    elements: [{ type: 'formatter', formatterRef: 'Activities_Filtered' }],
                },
            ],
        },
    ],
})
