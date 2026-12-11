import { Record } from '@servicenow/sdk/core'
import { travelerUserRole } from '../roles/roles.now'

// Three made-up demo users, one per act, installed only with demo data (FR-025). Names and addresses are
// fictitious and use the reserved example.com domain. Each is given the Traveler user role so the demo
// requests are readable by the person they name.
export const querystringUser = Record({
    $id: Now.ID['demo-user-querystring'],
    $meta: { installMethod: 'demo' },
    table: 'sys_user',
    data: {
        user_name: 'demo.querystring',
        first_name: 'Querystring',
        last_name: 'Demo',
        email: 'demo.querystring@example.com',
        active: true,
    },
})

export const rollbacksUser = Record({
    $id: Now.ID['demo-user-rollbacks'],
    $meta: { installMethod: 'demo' },
    table: 'sys_user',
    data: {
        user_name: 'demo.rollbacks',
        first_name: 'The Rollbacks',
        last_name: 'Demo',
        email: 'demo.rollbacks@example.com',
        active: true,
    },
})

export const majorOutageUser = Record({
    $id: Now.ID['demo-user-major-outage'],
    $meta: { installMethod: 'demo' },
    table: 'sys_user',
    data: {
        user_name: 'demo.majoroutage',
        first_name: 'Major Outage',
        last_name: 'Demo',
        email: 'demo.majoroutage@example.com',
        active: true,
    },
})

export const querystringRole = Record({
    $id: Now.ID['demo-role-querystring'],
    $meta: { installMethod: 'demo' },
    table: 'sys_user_has_role',
    data: { user: querystringUser, role: travelerUserRole },
})

export const rollbacksRole = Record({
    $id: Now.ID['demo-role-rollbacks'],
    $meta: { installMethod: 'demo' },
    table: 'sys_user_has_role',
    data: { user: rollbacksUser, role: travelerUserRole },
})

export const majorOutageRole = Record({
    $id: Now.ID['demo-role-major-outage'],
    $meta: { installMethod: 'demo' },
    table: 'sys_user_has_role',
    data: { user: majorOutageUser, role: travelerUserRole },
})
