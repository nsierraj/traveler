import { Record } from '@servicenow/sdk/core'

// Audience of the "Request Tour Travel" item: holders of the Traveler user role (coordinators and admins hold it
// through role containment). Catalog visibility is controlled with user criteria, never the item's `roles`
// property (SDK guidance). `active` MUST be set explicitly: the Record API applies no defaults, and an unset flag
// makes the criteria silently skipped.
export const travelerUsersCriteria = Record({
    $id: Now.ID['traveler-users-criteria'],
    table: 'user_criteria',
    data: {
        name: 'Traveler users',
        active: true,
        role: Now.ref('sys_user_role', { name: 'x_2344505_traveler.user' }),
    },
})
