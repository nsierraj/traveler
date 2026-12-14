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

// Coordinator Dashboard (feature 002). Opens the Platform Analytics dashboard in the Platform Analytics workspace,
// using the same direct-link pattern the platform's own modules use (for example "CSDM Data Foundations Dashboard":
// /now/platform-analytics-workspace/dashboards/params/edit/false/sys-id/<dashboard sys_id>).
// The sys_id is this app's own dashboard, from the build-generated src/fluent/generated/keys.ts
// ('coordinator-dashboard'). A link can't interpolate a Now.ID key, so it is written out; it only changes if that
// key is ever deleted and recreated (see specs/002-coordinator-dashboard-catalog-item/decisions.md).
export const coordinatorDashboardModule = Record({
    $id: Now.ID['coordinator-dashboard-module'],
    table: 'sys_app_module',
    data: {
        title: 'Coordinator Dashboard',
        application: tourTravelMenu,
        link_type: 'DIRECT',
        query: '/now/platform-analytics-workspace/dashboards/params/edit/false/sys-id/f7dd19a32a8a4aa7ba139f27b41ed8f0',
        hint: 'Requests awaiting a decision, counts by state and upcoming trips',
        roles: ['x_2344505_traveler.coordinator'],
        active: true,
        order: 200,
    },
})
