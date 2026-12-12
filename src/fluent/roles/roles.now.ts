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
    containsRoles: [travelerUserRole],
})

// App admin: full access to travel requests. Can be granted to platform admins.
export const travelerAdminRole = Role({
    name: 'x_2344505_traveler.admin',
    description: 'App admin: full access to travel requests',
    containsRoles: [travelerCoordinatorRole],
})
