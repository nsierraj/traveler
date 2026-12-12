import { ApplicationMenu, Record } from '@servicenow/sdk/core'
import { travelerUserRole } from '../roles/roles.now'

// "Tour Travel" menu with one module, "Travel Requests" (FR-023).
// Coordinators and admins see it too: their roles contain `user`.
export const tourTravelMenu = ApplicationMenu({
    $id: Now.ID['tour-travel-menu'],
    title: 'Tour Travel',
    hint: 'Submit and review tour travel requests',
    description: 'Travel requests for Glide Records Music artists and crew',
    roles: [travelerUserRole],
    active: true,
    order: 100,
})

export const travelRequestsModule = Record({
    $id: Now.ID['travel-requests-module'],
    table: 'sys_app_module',
    data: {
        title: 'Travel Requests',
        application: tourTravelMenu,
        link_type: 'LIST',
        name: 'x_2344505_traveler_request',
        // Sorted by departure date, soonest first (contracts/form-behavior.md "Navigation").
        filter: 'ORDERBYdeparture_date',
        hint: 'Travel requests you can see',
        roles: ['x_2344505_traveler.user'],
        active: true,
        order: 100,
    },
})
