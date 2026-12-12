import { Test } from '@servicenow/sdk/core'
import { travelerUserRole, travelerCoordinatorRole, travelerAdminRole } from '../roles/roles.now'

// ATF tests for the request lifecycle (contracts/lifecycle.md "Required tests").
// Each test creates and impersonates its own users. Buttons are clicked with atf.form steps, not
// simulated with server updates, so they also prove the button shows for the acting role.
// Fluent files can't use helper functions or shorthand properties, so each insert spells out a valid
// domestic request (satisfies V1-V4) in full.
const TABLE = 'x_2344505_traveler_request'

// US1: a new request gets its state model and submitter on the server.
export const createdRequestDefaultsTest = Test(
    {
        $id: Now.ID['atf-lifecycle-created-defaults'],
        name: 'Travel Request lifecycle: new request gets submitter, Draft state and state model',
        description: 'The insert rules set submitted_by, state=draft and state_model on every created request',
        failOnServerError: true,
    },
    (atf) => {
        const tester = atf.server.createUser({
            $id: Now.ID['atf-lifecycle-created-user'],
            firstName: 'Lifecycle',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const inserted = atf.server.recordInsert({
            $id: Now.ID['atf-lifecycle-created-insert'],
            table: TABLE,
            fieldValues: {
                title: 'ATF Nashville run',
                artist: 'ATF Act',
                traveler: tester.user,
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated test request',
            },
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-lifecycle-created-validate'],
            table: TABLE,
            recordId: inserted.record_id,
            fieldValues: 'state=draft^submitted_byISNOTEMPTY^state_modelISNOTEMPTY',
        })
    }
)

// US1: the submitter submits a valid draft by clicking the real Submit button.
export const submitDraftTest = Test(
    {
        $id: Now.ID['atf-lifecycle-submit-draft'],
        name: 'Travel Request lifecycle: submitter submits a valid draft',
        description: 'Draft -> Submitted through the Submit button as the submitter',
        failOnServerError: true,
    },
    (atf) => {
        const tester = atf.server.createUser({
            $id: Now.ID['atf-lifecycle-submit-user'],
            firstName: 'Submit',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const inserted = atf.server.recordInsert({
            $id: Now.ID['atf-lifecycle-submit-insert'],
            table: TABLE,
            fieldValues: {
                title: 'ATF Nashville run',
                artist: 'ATF Act',
                traveler: tester.user,
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated test request',
            },
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-lifecycle-submit-open'],
            table: TABLE,
            recordId: inserted.record_id,
        })
        atf.form.uiActionVisibility({
            $id: Now.ID['atf-lifecycle-submit-visible'],
            table: TABLE,
            visible: [Now.ref('sys_ui_action', 'travel-request-submit-action')],
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-lifecycle-submit-click'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-lifecycle-submit-validate'],
            table: TABLE,
            recordId: inserted.record_id,
            fieldValues: 'state=submitted',
        })
    }
)

// US2: a request that breaks a validation rule can't be submitted. An invalid draft can't even be saved,
// so this attempts to move to Submitted in the same update as an invalid return date.
export const invalidSubmitRefusedTest = Test(
    {
        $id: Now.ID['atf-lifecycle-invalid-submit'],
        name: 'Travel Request lifecycle: submitting with an invalid date is refused',
        description: 'Submitting together with a return date before departure is refused and the request stays Draft',
        failOnServerError: false,
    },
    (atf) => {
        const tester = atf.server.createUser({
            $id: Now.ID['atf-lifecycle-invalid-user'],
            firstName: 'Invalid',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const inserted = atf.server.recordInsert({
            $id: Now.ID['atf-lifecycle-invalid-insert'],
            table: TABLE,
            fieldValues: {
                title: 'ATF Nashville run',
                artist: 'ATF Act',
                traveler: tester.user,
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated test request',
            },
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf-lifecycle-invalid-update'],
            table: TABLE,
            recordId: inserted.record_id,
            fieldValues: { state: 'submitted', return_date: '2027-03-01' },
            assert: 'record_not_updated',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-lifecycle-invalid-validate'],
            table: TABLE,
            recordId: inserted.record_id,
            fieldValues: 'state=draft',
        })
    }
)

// US3: coordinator decisions, resubmission, refused transitions and auditing (contracts/lifecycle.md).

export const coordinatorApprovesTest = Test(
    {
        $id: Now.ID['atf-lifecycle-approve'],
        name: 'Travel Request lifecycle: coordinator approves a submitted request',
        description: 'Submit as the submitter, then approve as a coordinator by clicking the button',
        failOnServerError: false,
    },
    (atf) => {
        const c = atf.server.createUser({
            $id: Now.ID['atf-lifecycle-approve-c-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
            impersonate: false,
        })
        const a = atf.server.createUser({
            $id: Now.ID['atf-lifecycle-approve-a-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-lifecycle-approve-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF lifecycle request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated lifecycle test',
            },
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-lifecycle-approve-submit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-lifecycle-approve-submit-click'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.impersonate({ $id: Now.ID['atf-lifecycle-approve-imp-c'], user: c.user })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-lifecycle-approve-approve-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-lifecycle-approve-approve-click'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-approve-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-lifecycle-approve-approved'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=approved',
        })
    }
)

export const rejectAndResubmitTest = Test(
    {
        $id: Now.ID['atf-lifecycle-reject-resubmit'],
        name: 'Travel Request lifecycle: rejected request can be fixed and resubmitted',
        description: 'Rejected -> Submitted by the submitter after editing',
        failOnServerError: false,
    },
    (atf) => {
        const c = atf.server.createUser({
            $id: Now.ID['atf-lifecycle-reject-resubmit-c-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
            impersonate: false,
        })
        const a = atf.server.createUser({
            $id: Now.ID['atf-lifecycle-reject-resubmit-a-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-lifecycle-reject-resubmit-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF lifecycle request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated lifecycle test',
            },
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-lifecycle-reject-resubmit-submit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-lifecycle-reject-resubmit-submit-click'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.impersonate({ $id: Now.ID['atf-lifecycle-reject-resubmit-imp-c'], user: c.user })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-lifecycle-reject-resubmit-reject-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-lifecycle-reject-resubmit-reject-click'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-reject-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-lifecycle-reject-resubmit-rejected'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=rejected',
        })
        atf.server.impersonate({ $id: Now.ID['atf-lifecycle-reject-resubmit-imp-a'], user: a.user })
        atf.server.recordUpdate({
            $id: Now.ID['atf-lifecycle-reject-resubmit-fix'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { title: 'Fixed after rejection' },
            assert: 'record_successfully_updated',
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-lifecycle-reject-resubmit-resubmit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-lifecycle-reject-resubmit-resubmit-click'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-lifecycle-reject-resubmit-resubmitted'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=submitted^title=Fixed after rejection',
        })
    }
)

export const skippedStepRefusedTest = Test(
    {
        $id: Now.ID['atf-lifecycle-skip-refused'],
        name: 'Travel Request lifecycle: Draft cannot jump to Approved or Rejected',
        description: 'Even an app admin cannot skip Submitted; no transition exists',
        failOnServerError: false,
    },
    (atf) => {
        const ad = atf.server.createUser({
            $id: Now.ID['atf-lifecycle-skip-refused-ad-user'],
            firstName: 'AppAdmin',
            lastName: 'Tester',
            roles: [travelerAdminRole],
            impersonate: false,
        })
        const a = atf.server.createUser({
            $id: Now.ID['atf-lifecycle-skip-refused-a-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-lifecycle-skip-refused-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF lifecycle request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated lifecycle test',
            },
        })
        atf.server.impersonate({ $id: Now.ID['atf-lifecycle-skip-refused-imp-admin'], user: ad.user })
        atf.server.recordUpdate({
            $id: Now.ID['atf-lifecycle-skip-refused-draft-to-approved'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { state: 'approved' },
            assert: 'record_not_updated',
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf-lifecycle-skip-refused-draft-to-rejected'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { state: 'rejected' },
            assert: 'record_not_updated',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-lifecycle-skip-refused-still-draft'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=draft',
        })
    }
)

export const selfApprovalRefusedTest = Test(
    {
        $id: Now.ID['atf-lifecycle-self-approval'],
        name: 'Travel Request lifecycle: submitter cannot approve their own request',
        description: 'A user-role submitter attempting Submitted -> Approved is refused',
        failOnServerError: false,
    },
    (atf) => {
        const a = atf.server.createUser({
            $id: Now.ID['atf-lifecycle-self-approval-a-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-lifecycle-self-approval-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF lifecycle request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated lifecycle test',
            },
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-lifecycle-self-approval-submit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-lifecycle-self-approval-submit-click'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf-lifecycle-self-approval-self-approve'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { state: 'approved' },
            assert: 'record_not_updated',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-lifecycle-self-approval-still-submitted'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=submitted',
        })
    }
)

export const submitSomeoneElsesDraftRefusedTest = Test(
    {
        $id: Now.ID['atf-lifecycle-submit-others-draft'],
        name: 'Travel Request lifecycle: another user cannot submit someone else\'s draft',
        description: 'User B cannot even see A\'s draft, so cannot submit it',
        failOnServerError: false,
    },
    (atf) => {
        const b = atf.server.createUser({
            $id: Now.ID['atf-lifecycle-submit-others-draft-b-user'],
            firstName: 'UserB',
            lastName: 'Tester',
            roles: [travelerUserRole],
            impersonate: false,
        })
        const a = atf.server.createUser({
            $id: Now.ID['atf-lifecycle-submit-others-draft-a-user'],
            firstName: 'UserA',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-lifecycle-submit-others-draft-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF lifecycle request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated lifecycle test',
            },
        })
        atf.server.impersonate({ $id: Now.ID['atf-lifecycle-submit-others-draft-imp-b'], user: b.user })
        atf.server.recordValidation({
            $id: Now.ID['atf-lifecycle-submit-others-draft-b-submits'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'titleISNOTEMPTY',
            assert: 'record_not_found',
        })
    }
)

export const createdAsApprovedSavesAsDraftTest = Test(
    {
        $id: Now.ID['atf-lifecycle-created-approved'],
        name: 'Travel Request lifecycle: a request created as Approved is saved as Draft',
        description: 'FR-004: whatever State is supplied at creation, the request starts in Draft',
        failOnServerError: false,
    },
    (atf) => {
        const a = atf.server.createUser({
            $id: Now.ID['atf-lifecycle-created-approved-a-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-lifecycle-created-approved-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF lifecycle request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated lifecycle test',
                state: 'approved',
            },
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-lifecycle-created-approved-is-draft'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=draft',
        })
    }
)

export const auditHistoryTest = Test(
    {
        $id: Now.ID['atf-lifecycle-audit-history'],
        name: 'Travel Request lifecycle: field changes are recorded in the audit history',
        description: 'An admin edit of a submitted request creates an audit entry (FR-008)',
        failOnServerError: false,
    },
    (atf) => {
        const ad = atf.server.createUser({
            $id: Now.ID['atf-lifecycle-audit-history-ad-user'],
            firstName: 'AppAdmin',
            lastName: 'Tester',
            roles: [travelerAdminRole],
            impersonate: false,
        })
        const a = atf.server.createUser({
            $id: Now.ID['atf-lifecycle-audit-history-a-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-lifecycle-audit-history-insert'],
            table: TABLE,
            fieldValues: {
                traveler: a.user,
                title: 'ATF lifecycle request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated lifecycle test',
            },
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-lifecycle-audit-history-submit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-lifecycle-audit-history-submit-click'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.impersonate({ $id: Now.ID['atf-lifecycle-audit-history-imp-admin'], user: ad.user })
        atf.server.recordUpdate({
            $id: Now.ID['atf-lifecycle-audit-history-admin-edit'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { title: 'Audited change' },
            assert: 'record_successfully_updated',
        })
        atf.server.recordQuery({
            $id: Now.ID['atf-lifecycle-audit-history-query'],
            table: 'sys_audit',
            fieldValues: `tablename=x_2344505_traveler_request^documentkey=${rec.record_id}^fieldname=title`,
        })
    }
)
