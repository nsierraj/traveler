import { Test } from '@servicenow/sdk/core'
import { travelerUserRole } from '../roles/roles.now'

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
            visible: ['Submit'],
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-lifecycle-submit-click'],
            table: TABLE,
            uiAction: 'Submit',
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
            fieldValues: 'state=draft^return_date=2027-03-12',
        })
    }
)
