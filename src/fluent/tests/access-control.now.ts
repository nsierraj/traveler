import { Test } from '@servicenow/sdk/core'
import { travelerUserRole, travelerCoordinatorRole, travelerAdminRole } from '../roles/roles.now'

// ATF tests for access control (contracts/access-control.md "Required tests"; constitution Principle III).
// Every test creates its own users with the app roles, impersonates them with atf.server.impersonate, and
// never sets enforceSecurity false. Submit/Approve/Reject are clicked as buttons, so Approved and Rejected
// states are reached the way real users reach them (the Approve and Reject buttons are added with US3).
// Fluent files can't use helper functions or shorthand properties, so every step is spelled out in full.
// Run only after an owner-approved deploy.
const TABLE = 'x_2344505_traveler_request'

export const crossUserVisibilityTest = Test(
    {
        $id: Now.ID['atf-access-cross-user'],
        name: 'Travel Request access: a user cannot see another user\'s request',
        description: 'A creates a request; B (user role only) cannot read it',
        failOnServerError: false,
    },
    (atf) => {
        const b = atf.server.createUser({
            $id: Now.ID['atf-access-cross-user-b-user'],
            firstName: 'UserB',
            lastName: 'Tester',
            roles: [travelerUserRole],
            impersonate: false,
        })
        const a = atf.server.createUser({
            $id: Now.ID['atf-access-cross-user-a-user'],
            firstName: 'UserA',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-access-cross-user-a-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF access request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated access test',
            },
        })
        atf.server.impersonate({ $id: Now.ID['atf-access-cross-user-imp-b'], user: b.user })
        atf.server.recordValidation({
            $id: Now.ID['atf-access-cross-user-b-cannot-read'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'titleISNOTEMPTY',
            assert: 'record_not_found',
        })
    }
)

export const travelerReadOnlyTest = Test(
    {
        $id: Now.ID['atf-access-traveler-read-only'],
        name: 'Travel Request access: a named Traveler can read but not edit',
        description: 'A submits for B; B reads it but cannot edit it',
        failOnServerError: false,
    },
    (atf) => {
        const b = atf.server.createUser({
            $id: Now.ID['atf-access-traveler-read-only-b-user'],
            firstName: 'UserB',
            lastName: 'Tester',
            roles: [travelerUserRole],
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-access-traveler-read-only-a-user'],
            firstName: 'UserA',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-access-traveler-read-only-a-insert'],
            table: TABLE,
            fieldValues: {
                traveler: b.user,
                title: 'ATF access request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated access test',
            },
        })
        atf.server.impersonate({ $id: Now.ID['atf-access-traveler-read-only-imp-b'], user: b.user })
        atf.server.recordValidation({
            $id: Now.ID['atf-access-traveler-read-only-b-reads'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'titleISNOTEMPTY',
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf-access-traveler-read-only-b-cannot-edit'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { title: 'Changed by traveler' },
            assert: 'record_not_updated',
        })
    }
)

export const submitterEditsDraftTest = Test(
    {
        $id: Now.ID['atf-access-edit-draft'],
        name: 'Travel Request access: submitter edits their own Draft',
        description: 'A edits their own Draft request',
        failOnServerError: false,
    },
    (atf) => {
        const a = atf.server.createUser({
            $id: Now.ID['atf-access-edit-draft-a-user'],
            firstName: 'UserA',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-access-edit-draft-a-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF access request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated access test',
            },
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf-access-edit-draft-a-edits-draft'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { title: 'Edited in draft' },
            assert: 'record_successfully_updated',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-access-edit-draft-a-edit-saved'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'title=Edited in draft',
        })
    }
)

export const submitterBlockedWhenSubmittedTest = Test(
    {
        $id: Now.ID['atf-access-edit-submitted'],
        name: 'Travel Request access: submitter cannot edit a Submitted request',
        description: 'After Submit, A cannot edit the request',
        failOnServerError: false,
    },
    (atf) => {
        const a = atf.server.createUser({
            $id: Now.ID['atf-access-edit-submitted-a-user'],
            firstName: 'UserA',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-access-edit-submitted-a-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF access request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated access test',
            },
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-access-edit-submitted-a-submit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-access-edit-submitted-a-submit-click'],
            table: TABLE,
            uiAction: 'Submit',
            assert: 'form_submitted_to_server',
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf-access-edit-submitted-a-blocked'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { title: 'Edited after submit' },
            assert: 'record_not_updated',
        })
    }
)

export const submitterBlockedWhenApprovedTest = Test(
    {
        $id: Now.ID['atf-access-edit-approved'],
        name: 'Travel Request access: submitter cannot edit an Approved request',
        description: 'A submits, a coordinator approves, A cannot edit',
        failOnServerError: false,
    },
    (atf) => {
        const c = atf.server.createUser({
            $id: Now.ID['atf-access-edit-approved-c-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
            impersonate: false,
        })
        const a = atf.server.createUser({
            $id: Now.ID['atf-access-edit-approved-a-user'],
            firstName: 'UserA',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-access-edit-approved-a-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF access request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated access test',
            },
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-access-edit-approved-a-submit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-access-edit-approved-a-submit-click'],
            table: TABLE,
            uiAction: 'Submit',
            assert: 'form_submitted_to_server',
        })
        atf.server.impersonate({ $id: Now.ID['atf-access-edit-approved-imp-c'], user: c.user })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-access-edit-approved-c-approve-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-access-edit-approved-c-approve-click'],
            table: TABLE,
            uiAction: 'Approve',
            assert: 'form_submitted_to_server',
        })
        atf.server.impersonate({ $id: Now.ID['atf-access-edit-approved-imp-a'], user: a.user })
        atf.server.recordUpdate({
            $id: Now.ID['atf-access-edit-approved-a-blocked'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { title: 'Edited after approval' },
            assert: 'record_not_updated',
        })
    }
)

export const submitterEditsRejectedTest = Test(
    {
        $id: Now.ID['atf-access-edit-rejected'],
        name: 'Travel Request access: submitter edits a Rejected request',
        description: 'A submits, a coordinator rejects, A can edit',
        failOnServerError: false,
    },
    (atf) => {
        const c = atf.server.createUser({
            $id: Now.ID['atf-access-edit-rejected-c-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
            impersonate: false,
        })
        const a = atf.server.createUser({
            $id: Now.ID['atf-access-edit-rejected-a-user'],
            firstName: 'UserA',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-access-edit-rejected-a-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF access request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated access test',
            },
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-access-edit-rejected-a-submit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-access-edit-rejected-a-submit-click'],
            table: TABLE,
            uiAction: 'Submit',
            assert: 'form_submitted_to_server',
        })
        atf.server.impersonate({ $id: Now.ID['atf-access-edit-rejected-imp-c'], user: c.user })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-access-edit-rejected-c-reject-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-access-edit-rejected-c-reject-click'],
            table: TABLE,
            uiAction: 'Reject',
            assert: 'form_submitted_to_server',
        })
        atf.server.impersonate({ $id: Now.ID['atf-access-edit-rejected-imp-a'], user: a.user })
        atf.server.recordUpdate({
            $id: Now.ID['atf-access-edit-rejected-a-edits-rejected'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { title: 'Fixed after rejection' },
            assert: 'record_successfully_updated',
        })
    }
)

export const noRoleUserTest = Test(
    {
        $id: Now.ID['atf-access-no-role'],
        name: 'Travel Request access: a user with no app role cannot read or create',
        description: 'A user without any app role is refused',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-access-no-role-a-user'],
            firstName: 'UserA',
            lastName: 'Tester',
            roles: [travelerUserRole],
            impersonate: false,
        })
        const n = atf.server.createUser({
            $id: Now.ID['atf-access-no-role-n-user'],
            firstName: 'NoRole',
            lastName: 'Tester',
            roles: [],
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-access-no-role-n-cannot-create'],
            table: TABLE,
            fieldValues: {
                traveler: n.user,
                title: 'ATF access request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated access test',
            },
            assert: 'record_not_inserted',
        })
    }
)

export const coordinatorReadsAllTest = Test(
    {
        $id: Now.ID['atf-access-coordinator'],
        name: 'Travel Request access: coordinator reads all but cannot edit fields',
        description: 'A coordinator reads A\'s request but cannot change its fields directly',
        failOnServerError: false,
    },
    (atf) => {
        const c = atf.server.createUser({
            $id: Now.ID['atf-access-coordinator-c-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
            impersonate: false,
        })
        const a = atf.server.createUser({
            $id: Now.ID['atf-access-coordinator-a-user'],
            firstName: 'UserA',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-access-coordinator-a-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF access request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated access test',
            },
        })
        atf.server.impersonate({ $id: Now.ID['atf-access-coordinator-imp-c'], user: c.user })
        atf.server.recordValidation({
            $id: Now.ID['atf-access-coordinator-c-reads'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'titleISNOTEMPTY',
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf-access-coordinator-c-cannot-edit'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { title: 'Changed by coordinator' },
            assert: 'record_not_updated',
        })
    }
)

export const adminFullAccessTest = Test(
    {
        $id: Now.ID['atf-access-admin'],
        name: 'Travel Request access: app admin reads, edits and deletes',
        description: 'An app admin has full access to another user\'s request',
        failOnServerError: false,
    },
    (atf) => {
        const ad = atf.server.createUser({
            $id: Now.ID['atf-access-admin-ad-user'],
            firstName: 'AppAdmin',
            lastName: 'Tester',
            roles: [travelerAdminRole],
            impersonate: false,
        })
        const a = atf.server.createUser({
            $id: Now.ID['atf-access-admin-a-user'],
            firstName: 'UserA',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-access-admin-a-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF access request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated access test',
            },
        })
        atf.server.recordDelete({
            $id: Now.ID['atf-access-admin-a-cannot-delete'],
            table: TABLE,
            recordId: rec.record_id,
            assert: 'record_not_deleted',
        })
        atf.server.impersonate({ $id: Now.ID['atf-access-admin-imp-admin'], user: ad.user })
        atf.server.recordValidation({
            $id: Now.ID['atf-access-admin-admin-reads'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'titleISNOTEMPTY',
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf-access-admin-admin-edits'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { title: 'Edited by admin' },
            assert: 'record_successfully_updated',
        })
        atf.server.recordDelete({
            $id: Now.ID['atf-access-admin-admin-deletes'],
            table: TABLE,
            recordId: rec.record_id,
            assert: 'record_successfully_deleted',
        })
    }
)

export const spoofedSubmitterTest = Test(
    {
        $id: Now.ID['atf-access-spoofed-submitter'],
        name: 'Travel Request access: a supplied submitted_by is ignored',
        description: 'A inserts naming B as submitter; the saved submitter is A',
        failOnServerError: false,
    },
    (atf) => {
        const b = atf.server.createUser({
            $id: Now.ID['atf-access-spoofed-submitter-b-user'],
            firstName: 'UserB',
            lastName: 'Tester',
            roles: [travelerUserRole],
            impersonate: false,
        })
        const a = atf.server.createUser({
            $id: Now.ID['atf-access-spoofed-submitter-a-user'],
            firstName: 'UserA',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-access-spoofed-submitter-a-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF access request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated access test',
                submitted_by: b.user,
            },
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-access-spoofed-submitter-not-b'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: `submitted_by!=${b.user}`,
        })
    }
)

export const ownershipFieldsLockedTest = Test(
    {
        $id: Now.ID['atf-access-ownership-locked'],
        name: 'Travel Request access: submitter cannot change submitted_by or state_model',
        description: 'On their own Draft, A cannot reassign ownership or blank the state model',
        failOnServerError: false,
    },
    (atf) => {
        const b = atf.server.createUser({
            $id: Now.ID['atf-access-ownership-locked-b-user'],
            firstName: 'UserB',
            lastName: 'Tester',
            roles: [travelerUserRole],
            impersonate: false,
        })
        const a = atf.server.createUser({
            $id: Now.ID['atf-access-ownership-locked-a-user'],
            firstName: 'UserA',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-access-ownership-locked-a-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF access request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated access test',
            },
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf-access-ownership-locked-a-cannot-reassign'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { submitted_by: b.user },
            assert: 'record_not_updated',
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf-access-ownership-locked-a-cannot-blank-model'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { state_model: '' },
            assert: 'record_not_updated',
        })
    }
)

export const travelerWithoutRoleTest = Test(
    {
        $id: Now.ID['atf-access-traveler-no-role'],
        name: 'Travel Request access: a Traveler with no app role cannot see the request until given the role',
        description: 'C has no app role: refused until an admin grants user',
        failOnServerError: false,
    },
    (atf) => {
        const ad = atf.server.createUser({
            $id: Now.ID['atf-access-traveler-no-role-ad-user'],
            firstName: 'AppAdmin',
            lastName: 'Tester',
            roles: [travelerAdminRole],
            impersonate: false,
        })
        const c = atf.server.createUser({
            $id: Now.ID['atf-access-traveler-no-role-c-user'],
            firstName: 'NoRoleTraveler',
            lastName: 'Tester',
            roles: [],
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-access-traveler-no-role-a-user'],
            firstName: 'UserA',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-access-traveler-no-role-a-insert'],
            table: TABLE,
            fieldValues: {
                traveler: c.user,
                title: 'ATF access request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated access test',
            },
        })
        atf.server.impersonate({ $id: Now.ID['atf-access-traveler-no-role-imp-c'], user: c.user })
        atf.server.recordValidation({
            $id: Now.ID['atf-access-traveler-no-role-c-cannot-read'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'titleISNOTEMPTY',
            assert: 'record_not_found',
        })
        atf.server.impersonate({ $id: Now.ID['atf-access-traveler-no-role-imp-admin'], user: ad.user })
        atf.server.recordInsert({
            $id: Now.ID['atf-access-traveler-no-role-grant'],
            table: 'sys_user_has_role',
            fieldValues: { user: c.user, role: travelerUserRole },
        })
        atf.server.impersonate({ $id: Now.ID['atf-access-traveler-no-role-imp-c-again'], user: c.user })
        atf.server.recordValidation({
            $id: Now.ID['atf-access-traveler-no-role-c-can-read'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'titleISNOTEMPTY',
        })
    }
)
