import { Role } from '@servicenow/sdk/core'

// Traveler user: can create travel requests and see the ones they submitted or travel on.
export const travelerUserRole = Role({
    name: 'x_2344505_traveler.user',
    description: 'Traveler user: submits travel requests and sees their own',
})

// Tour coordinator: sees every request and approves or rejects submitted ones.
export const travelerCoordinatorRole = Role({
    name: 'x_2344505_traveler.coordinator',
    description: 'Tour coordinator: reviews all travel requests and approves or rejects them',
    // `canvas_user` is the platform's role for Next Experience workspaces. The coordinator workspace needs it (feature
    // 004, research R3): the read rules on the list pages (sys_ux_list, sys_ux_list_category) name only this role, and a
    // coordinator without it saw the home page but no lists. It goes on the coordinator role only; the traveler user role
    // does not get it, so travelers still cannot open the workspace.
    // '8536f54bc713330072b211d4d8c26080' is the sys_id of `canvas_user` on the instance (read with `now-sdk query`; a role
    // the platform ships, so the id is the same on every instance). The name `'canvas_user'` made the build invent a
    // different id for a record it cannot see, which is why the id is written out.
    containsRoles: [travelerUserRole, '8536f54bc713330072b211d4d8c26080'],
})

// App admin: full access to travel requests. Can be granted to platform admins.
export const travelerAdminRole = Role({
    name: 'x_2344505_traveler.admin',
    description: 'App admin: full access to travel requests',
    containsRoles: [travelerCoordinatorRole],
})
