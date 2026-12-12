import { Test } from '@servicenow/sdk/core'
import { travelerUserRole, travelerCoordinatorRole, travelerAdminRole } from '../roles/roles.now'

// ATF tests for the coordinator dashboard (specs/002-coordinator-dashboard-catalog-item/
// contracts/dashboard.md "Required tests"). Each test creates and impersonates its own users and never bypasses
// security. They run only from the instance UI with the Client Test Runner open (constitution Principle V).
//
// No ATF step reads a Platform Analytics dashboard's contents, so access is checked by having each impersonated role
// try to read the dashboard record; rendering and the date window are manual smoke checks (verification V1).

export const dashboardReadableByRoleTest = Test(
    {
        $id: Now.ID['atf-dashboard-role-access'],
        name: 'Coordinator dashboard: only coordinators and app admins can read it',
        description: 'Each role tries to read the dashboard record; the permission is by coordinator role and admin contains it (V2)',
        failOnServerError: false,
    },
    (atf) => {
        const coord = atf.server.createUser({
            $id: Now.ID['atf-dashboard-role-access-coord-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
            impersonate: false,
        })
        const adm = atf.server.createUser({
            $id: Now.ID['atf-dashboard-role-access-adm-user'],
            firstName: 'AppAdmin',
            lastName: 'Tester',
            roles: [travelerAdminRole],
            impersonate: false,
        })
        const usr = atf.server.createUser({
            $id: Now.ID['atf-dashboard-role-access-usr-user'],
            firstName: 'Traveler',
            lastName: 'Tester',
            roles: [travelerUserRole],
            impersonate: false,
        })
        const nor = atf.server.createUser({
            $id: Now.ID['atf-dashboard-role-access-nor-user'],
            firstName: 'NoRole',
            lastName: 'Tester',
            roles: [],
            impersonate: false,
        })
        atf.server.impersonate({ $id: Now.ID['atf-dashboard-role-access-coord-imp'], user: coord.user })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-dashboard-role-access-coord-read'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var gr = new GlideRecordSecure('par_dashboard');
            assertEqual({ name: 'dashboard readable by this role', shouldbe: true, value: gr.get('f7dd19a32a8a4aa7ba139f27b41ed8f0') });
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        atf.server.impersonate({ $id: Now.ID['atf-dashboard-role-access-adm-imp'], user: adm.user })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-dashboard-role-access-adm-read'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var gr = new GlideRecordSecure('par_dashboard');
            assertEqual({ name: 'dashboard readable by this role', shouldbe: true, value: gr.get('f7dd19a32a8a4aa7ba139f27b41ed8f0') });
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        atf.server.impersonate({ $id: Now.ID['atf-dashboard-role-access-usr-imp'], user: usr.user })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-dashboard-role-access-usr-read'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var gr = new GlideRecordSecure('par_dashboard');
            assertEqual({ name: 'dashboard readable by this role', shouldbe: false, value: gr.get('f7dd19a32a8a4aa7ba139f27b41ed8f0') });
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        atf.server.impersonate({ $id: Now.ID['atf-dashboard-role-access-nor-imp'], user: nor.user })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-dashboard-role-access-nor-read'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var gr = new GlideRecordSecure('par_dashboard');
            assertEqual({ name: 'dashboard readable by this role', shouldbe: false, value: gr.get('f7dd19a32a8a4aa7ba139f27b41ed8f0') });
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)
