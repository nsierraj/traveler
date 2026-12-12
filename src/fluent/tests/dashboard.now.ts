import { Test } from '@servicenow/sdk/core'
import { travelerUserRole, travelerCoordinatorRole, travelerAdminRole } from '../roles/roles.now'

// ATF tests for the coordinator dashboard (specs/002-coordinator-dashboard-catalog-item/
// contracts/dashboard.md "Required tests"). Each test creates and impersonates its own users and never bypasses
// security. They run only from the instance UI with the Client Test Runner open (constitution Principle V).
//
// No ATF step reads a Platform Analytics dashboard's contents, so access is checked by having each impersonated role
// try to read the dashboard record; rendering is a manual smoke check (verification V1).
const TABLE = 'x_2344505_traveler_request'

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

export const dashboardDataTest = Test(
    {
        $id: Now.ID['atf-dashboard-data'],
        name: 'Coordinator dashboard: every state, the awaiting list and the 90-day window have data',
        description: 'With the demo data, a coordinator can read at least one request per state, plus the awaiting-decision and 90-day-window queries (SC-006, W6, W7). The 90-day window uses fixed demo dates, so it only holds near install time',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-dashboard-data-coord-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
        })
        atf.server.recordQuery({
            $id: Now.ID['atf-dashboard-data-draft'],
            table: TABLE,
            fieldValues: 'state=draft',
            assert: 'records_match_query',
            enforceSecurity: true,
        })
        atf.server.recordQuery({
            $id: Now.ID['atf-dashboard-data-submitted'],
            table: TABLE,
            fieldValues: 'state=submitted',
            assert: 'records_match_query',
            enforceSecurity: true,
        })
        atf.server.recordQuery({
            $id: Now.ID['atf-dashboard-data-approved'],
            table: TABLE,
            fieldValues: 'state=approved',
            assert: 'records_match_query',
            enforceSecurity: true,
        })
        atf.server.recordQuery({
            $id: Now.ID['atf-dashboard-data-rejected'],
            table: TABLE,
            fieldValues: 'state=rejected',
            assert: 'records_match_query',
            enforceSecurity: true,
        })
        atf.server.recordQuery({
            $id: Now.ID['atf-dashboard-data-w6-awaiting'],
            table: TABLE,
            fieldValues: 'state=submitted^ORDERBYdeparture_date',
            assert: 'records_match_query',
            enforceSecurity: true,
        })
        atf.server.recordQuery({
            $id: Now.ID['atf-dashboard-data-w7-window'],
            table: TABLE,
            fieldValues: 'state=approved^departure_date>=javascript:gs.beginningOfToday()^departure_date<=javascript:gs.daysAgoEnd(-90)^ORDERBYdeparture_date',
            assert: 'records_match_query',
            enforceSecurity: true,
        })
    }
)

export const openAwaitingRequestTest = Test(
    {
        $id: Now.ID['atf-dashboard-open-request'],
        name: 'Coordinator dashboard: a listed request opens with Approve and Reject available',
        description: 'A coordinator opens the first awaiting-decision request and sees the Approve and Reject buttons (User Story 1 scenario 2)',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-dashboard-open-request-coord-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
        })
        const first = atf.server.recordQuery({
            $id: Now.ID['atf-dashboard-open-request-first'],
            table: TABLE,
            fieldValues: 'state=submitted^ORDERBYdeparture_date',
            assert: 'records_match_query',
            enforceSecurity: true,
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-dashboard-open-request-open'],
            table: TABLE,
            recordId: first.first_record,
        })
        atf.form.uiActionVisibility({
            $id: Now.ID['atf-dashboard-open-request-buttons'],
            table: TABLE,
            visible: [Now.ref('sys_ui_action', 'travel-request-approve-action'), Now.ref('sys_ui_action', 'travel-request-reject-action')],
        })
    }
)
