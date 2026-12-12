import { Record } from '@servicenow/sdk/core'

// Where "Request Tour Travel" sits in the catalog and in Employee Center. The existing categories and topics
// are all IT-oriented, so this feature adds its own (research.md R5).
// The Service Catalog's sys_id is an out-of-box value returned by `now-sdk query sc_catalog`
// (recorded in specs/002-coordinator-dashboard-catalog-item/decisions.md).
export const SERVICE_CATALOG = 'e0d08b13c3330100c8b837659bba8fb4'
// The one Employee Center taxonomy on the instance, "Employee" (also from `now-sdk query taxonomy`); the existing
// topics all belong to it.
const EMPLOYEE_TAXONOMY = '1f5d5a40c3203010069aec4b7d40dd93'

export const tourTravelCategory = Record({
    $id: Now.ID['tour-travel-category'],
    table: 'sc_category',
    data: {
        title: 'Tour Travel',
        sc_catalog: SERVICE_CATALOG,
        description: 'Travel for Glide Records Music tours, festivals and appearances',
        active: true,
    },
})

export const travelTopic = Record({
    $id: Now.ID['travel-topic'],
    table: 'topic',
    data: {
        name: 'Travel',
        taxonomy: EMPLOYEE_TAXONOMY,
        active: true,
    },
})
