import { Form, Record } from '@servicenow/sdk/core'

// Record view of the coordinator workspace (feature 004, FR-008): the request fields WITHOUT passport expiration,
// business justification or estimated cost. The standard (default view) form is unchanged for coordinators who need them.
//
// The workspace's record page reads its view from a page property. The SDK would write it as 'workspace-<id>', which
// cannot be a view name here (the SDK allows only letters and digits), so the workspace overrides the property with this
// name (workspace.now.ts). If the two names ever differ, the record page falls back to the default form, which shows
// the three fields. Unlike the other workspaces on the instance, which share the view 'workspace', this one is its own.
export const travelRequestWorkspaceView = Record({
    $id: Now.ID['travel-request-workspace-view'],
    table: 'sys_ui_view',
    data: {
        name: 'travelerworkspace',
        title: 'Traveler workspace',
    },
})

export const travelRequestWorkspaceForm = Form({
    table: 'x_2344505_traveler_request',
    view: travelRequestWorkspaceView,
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
            // No passport expiration date here (FR-008).
            caption: 'International Travel',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'international', type: 'table_field' },
                        { field: 'visa_required', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
