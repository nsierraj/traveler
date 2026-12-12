import { Test } from '@servicenow/sdk/core'
import { travelerUserRole } from '../roles/roles.now'

// ATF tests for the form: UI policies P1-P5 and form defaults
// (specs/001-tour-travel-requests/contracts/form-behavior.md "Required tests").
// Each test creates and impersonates its own user with the app role. Run them only after an
// owner-approved deploy (constitution Principle V).
const TABLE = 'x_2344505_traveler_request'

// P1-P3: Transportation drives which one detail field is shown and required.
export const transportationFieldsTest = Test(
    {
        $id: Now.ID['atf-form-transportation-fields'],
        name: 'Travel Request form: transportation shows only the matching detail field',
        description: 'UI policies P1-P3: Flight, Car Rental and Personal Vehicle each show one required field; empty shows none',
        failOnServerError: true,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-form-transportation-user'],
            firstName: 'Form',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.form.openNewForm({ $id: Now.ID['atf-form-transportation-open'], table: TABLE })

        // Empty transportation: none of the three detail fields is visible.
        atf.form.fieldStateValidation({
            $id: Now.ID['atf-form-transportation-empty'],
            table: TABLE,
            notVisible: ['flight_class', 'rental_car_size', 'mileage_estimate'],
        })

        atf.form.setFieldValue({
            $id: Now.ID['atf-form-transportation-set-flight'],
            table: TABLE,
            fieldValues: { transportation: 'flight' },
        })
        atf.form.fieldStateValidation({
            $id: Now.ID['atf-form-transportation-flight'],
            table: TABLE,
            visible: ['flight_class'],
            mandatory: ['flight_class'],
            notVisible: ['rental_car_size', 'mileage_estimate'],
        })

        atf.form.setFieldValue({
            $id: Now.ID['atf-form-transportation-set-car'],
            table: TABLE,
            fieldValues: { transportation: 'car_rental' },
        })
        atf.form.fieldStateValidation({
            $id: Now.ID['atf-form-transportation-car'],
            table: TABLE,
            visible: ['rental_car_size'],
            mandatory: ['rental_car_size'],
            notVisible: ['flight_class', 'mileage_estimate'],
        })

        atf.form.setFieldValue({
            $id: Now.ID['atf-form-transportation-set-vehicle'],
            table: TABLE,
            fieldValues: { transportation: 'personal_vehicle' },
        })
        atf.form.fieldStateValidation({
            $id: Now.ID['atf-form-transportation-vehicle'],
            table: TABLE,
            visible: ['mileage_estimate'],
            mandatory: ['mileage_estimate'],
            notVisible: ['flight_class', 'rental_car_size'],
        })
    }
)

// P4: International trip toggles the passport and visa fields.
export const internationalFieldsTest = Test(
    {
        $id: Now.ID['atf-form-international-fields'],
        name: 'Travel Request form: international trip shows passport and visa fields',
        description: 'UI policy P4: passport date (required) and visa appear for international trips and hide otherwise',
        failOnServerError: true,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-form-international-user'],
            firstName: 'Form',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.form.openNewForm({ $id: Now.ID['atf-form-international-open'], table: TABLE })
        atf.form.fieldStateValidation({
            $id: Now.ID['atf-form-international-default'],
            table: TABLE,
            notVisible: ['passport_expiration', 'visa_required'],
        })
        atf.form.setFieldValue({
            $id: Now.ID['atf-form-international-set-true'],
            table: TABLE,
            fieldValues: { international: true },
        })
        atf.form.fieldStateValidation({
            $id: Now.ID['atf-form-international-true'],
            table: TABLE,
            visible: ['passport_expiration', 'visa_required'],
            mandatory: ['passport_expiration'],
            notMandatory: ['visa_required'],
        })
        atf.form.setFieldValue({
            $id: Now.ID['atf-form-international-set-false'],
            table: TABLE,
            fieldValues: { international: false },
        })
        atf.form.fieldStateValidation({
            $id: Now.ID['atf-form-international-false'],
            table: TABLE,
            notVisible: ['passport_expiration', 'visa_required'],
        })
    }
)

// P5: tour-related purposes show the tour fields (constitution Principle IV).
export const tourFieldsTest = Test(
    {
        $id: Now.ID['atf-form-tour-fields'],
        name: 'Travel Request form: tour-related purposes show tour name and show date',
        description: 'UI policy P5: Tour Leg shows tour name and show date (required); Recording Session hides them',
        failOnServerError: true,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-form-tour-user'],
            firstName: 'Form',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.form.openNewForm({ $id: Now.ID['atf-form-tour-open'], table: TABLE })
        atf.form.setFieldValue({
            $id: Now.ID['atf-form-tour-set-leg'],
            table: TABLE,
            fieldValues: { purpose: 'tour_leg' },
        })
        atf.form.fieldStateValidation({
            $id: Now.ID['atf-form-tour-leg'],
            table: TABLE,
            visible: ['tour_name', 'show_date'],
            mandatory: ['tour_name', 'show_date'],
        })
        atf.form.setFieldValue({
            $id: Now.ID['atf-form-tour-set-recording'],
            table: TABLE,
            fieldValues: { purpose: 'recording' },
        })
        atf.form.fieldStateValidation({
            $id: Now.ID['atf-form-tour-recording'],
            table: TABLE,
            notVisible: ['tour_name', 'show_date'],
        })
    }
)

// US1 scenario 7: a new request starts as Draft with the signed-in user as Traveler.
export const newRequestDefaultsTest = Test(
    {
        $id: Now.ID['atf-form-new-request-defaults'],
        name: 'Travel Request form: new request defaults',
        description: 'A new request opens in Draft; State is read-only',
        failOnServerError: true,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-form-defaults-user'],
            firstName: 'Form',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.form.openNewForm({ $id: Now.ID['atf-form-defaults-open'], table: TABLE })
        atf.form.fieldValueValidation({
            $id: Now.ID['atf-form-defaults-state'],
            table: TABLE,
            conditions: 'state=draft',
        })
        atf.form.fieldStateValidation({
            $id: Now.ID['atf-form-defaults-readonly'],
            table: TABLE,
            readOnly: ['state', 'submitted_by'],
            notVisible: ['state_model'],
        })
    }
)

// US4 / SC-003: opening Tour Travel > Travel Requests lists only the signed-in user's own requests.
export const ownRequestsOnlyListTest = Test(
    {
        $id: Now.ID['atf-list-own-requests-only'],
        name: 'Travel Request list: a user sees only their own requests',
        description: 'The Travel Requests module shows the user\'s own request and hides another user\'s',
        failOnServerError: true,
    },
    (atf) => {
        const otherUser = atf.server.createUser({
            $id: Now.ID['atf-list-other-user'],
            firstName: 'Other',
            lastName: 'Tester',
            roles: [travelerUserRole],
            impersonate: false,
        })
        const mainUser = atf.server.createUser({
            $id: Now.ID['atf-list-main-user'],
            firstName: 'Main',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const mine = atf.server.recordInsert({
            $id: Now.ID['atf-list-insert-mine'],
            table: TABLE,
            fieldValues: {
                title: 'ATF my own request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Austin',
                departure_date: '2027-04-10',
                return_date: '2027-04-12',
                transportation: 'car_rental',
                rental_car_size: 'compact',
                business_justification: 'Automated list test',
            },
        })
        atf.server.impersonate({ $id: Now.ID['atf-list-impersonate-other'], user: otherUser.user })
        const theirs = atf.server.recordInsert({
            $id: Now.ID['atf-list-insert-theirs'],
            table: TABLE,
            fieldValues: {
                title: 'ATF their request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Seattle',
                departure_date: '2027-05-10',
                return_date: '2027-05-12',
                transportation: 'car_rental',
                rental_car_size: 'compact',
                business_justification: 'Automated list test',
            },
        })
        atf.server.impersonate({ $id: Now.ID['atf-list-impersonate-main'], user: mainUser.user })
        atf.applicationNavigator.navigateToModule({ $id: Now.ID['atf-list-navigate'], module: Now.ref('sys_app_module', 'travel-requests-module') })
        atf.list.recordPresentInList({
            $id: Now.ID['atf-list-mine-present'],
            table: TABLE,
            listType: 'list',
            relatedList: '',
            relatedListTable: TABLE,
            recordId: mine.record_id,
            assert: 'record_present',
        })
        atf.list.recordPresentInList({
            $id: Now.ID['atf-list-theirs-absent'],
            table: TABLE,
            listType: 'list',
            relatedList: '',
            relatedListTable: TABLE,
            recordId: theirs.record_id,
            assert: 'no_record_present',
        })
    }
)
