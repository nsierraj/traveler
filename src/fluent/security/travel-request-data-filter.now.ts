import { Record } from '@servicenow/sdk/core'

// Row-level filtering for lists and reports (contracts/access-control.md "Row filtering").
// The ACLs (A1-A8) are the enforcement; this removes other people's rows from lists for users who
// aren't coordinators, so those users don't see "rows removed by security constraints" counts.
//
// A Security Data Filter works as: rows matching `filter` are restricted `unless` the user satisfies the
// security attribute. So the filter matches rows that are NOT the user's own, and coordinators (and
// admins, whose role contains coordinator) satisfy the attribute and see everything.

export const hasCoordinatorRole = Record({
    $id: Now.ID['travel-request-has-coordinator-role'],
    table: 'sys_security_attribute',
    data: {
        name: 'x_2344505_traveler_HasCoordinatorRole',
        type: 'compound',
        label: 'Has Travel Coordinator Role',
        description: 'The current user has the Traveler tour coordinator role (admins contain it)',
        condition: 'Role=x_2344505_traveler.coordinator',
        is_dynamic: false,
    },
})

export const travelRequestRowFilter = Record({
    $id: Now.ID['travel-request-row-filter'],
    table: 'sys_security_data_filter',
    data: {
        description: 'Hide travel requests that are not the user\'s own unless they are a tour coordinator',
        table_name: 'x_2344505_traveler_request',
        mode: 'unless',
        security_attribute: hasCoordinatorRole,
        filter: 'submitted_by!=javascript:gs.getUserID()^traveler!=javascript:gs.getUserID()',
        active: true,
    },
})
