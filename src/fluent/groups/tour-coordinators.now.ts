import { Record } from '@servicenow/sdk/core'

// The team that receives coordinator emails. Membership is how a person gets the coordinator role (spec 003
// FR-006, FR-018). Members are real people, so they are added on the instance and never kept in source.
export const tourCoordinatorsGroup = Record({
    $id: Now.ID['group-tour-coordinators'],
    table: 'sys_user_group',
    data: {
        name: 'Tour Coordinators',
        description: 'Reviews travel requests. Members get the Traveler coordinator role and its emails.',
        active: true,
    },
})

export const tourCoordinatorsRoleGrant = Record({
    $id: Now.ID['group-tour-coordinators-coordinator-role'],
    table: 'sys_group_has_role',
    data: {
        group: tourCoordinatorsGroup,
        role: Now.ref('sys_user_role', { name: 'x_2344505_traveler.coordinator' }),
        inherits: true,
    },
})
