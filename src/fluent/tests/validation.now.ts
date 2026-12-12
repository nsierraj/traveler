import { Test } from '@servicenow/sdk/core'
import { travelerUserRole } from '../roles/roles.now'

// ATF tests for server-side validation and clearing (contracts/form-behavior.md and data-model.md).
// Generated-style, fully spelled-out inserts: Fluent files can't use helper functions or shorthand
// properties. Each test creates and impersonates its own user with the app role and never bypasses
// security. They run only after an owner-approved deploy (constitution Principle V).
//
// Data policies (D1-D5) are exercised through server inserts made as the impersonated user. If the
// first run shows server inserts do NOT trigger data policies, the alternative is a REST step that needs
// a stored basic-auth profile: do not commit credentials; stop and ask the project owner instead.
const TABLE = 'x_2344505_traveler_request'

export const validationRulesRefuseTest = Test(
    {
        $id: Now.ID['atf-validation-rules-refuse'],
        name: 'Travel Request validation: rule-breaking saves are refused',
        description: 'V1 return before departure, V2b show date outside the trip, V3b negative mileage, V4b passport expires before return',
        failOnServerError: false,
    },
    (atf) => {
        const tester = atf.server.createUser({
            $id: Now.ID['atf-validation-rules-refuse-user'],
            firstName: 'Validation',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-v1-return-before-departure'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-12',
                return_date: '2027-03-10',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated validation test',
            },
            assert: 'record_not_inserted',
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-v2b-show-before-departure'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'tour_leg',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated validation test',
                tour_name: 'ATF Tour',
                show_date: '2027-03-09',
            },
            assert: 'record_not_inserted',
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-v2b-show-after-return'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'tour_leg',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated validation test',
                tour_name: 'ATF Tour',
                show_date: '2027-03-13',
            },
            assert: 'record_not_inserted',
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-v3b-negative-mileage'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'personal_vehicle',
                business_justification: 'Automated validation test',
                mileage_estimate: -5,
            },
            assert: 'record_not_inserted',
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-v4b-passport-expires-early'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated validation test',
                international: true,
                passport_expiration: '2027-03-11',
            },
            assert: 'record_not_inserted',
        })
    }
)

export const validationEdgeCasesAcceptedTest = Test(
    {
        $id: Now.ID['atf-validation-edge-cases-accepted'],
        name: 'Travel Request validation: boundary values are accepted',
        description: 'Same-day trip, passport expiring on the return date, and show date on either end of the trip',
        failOnServerError: false,
    },
    (atf) => {
        const tester = atf.server.createUser({
            $id: Now.ID['atf-validation-edge-cases-accepted-user'],
            firstName: 'Validation',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-edge-same-day-trip'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-10',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated validation test',
            },
            assert: 'record_successfully_inserted',
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-edge-passport-on-return-date'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated validation test',
                international: true,
                passport_expiration: '2027-03-12',
            },
            assert: 'record_successfully_inserted',
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-edge-show-on-departure'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'tour_leg',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated validation test',
                tour_name: 'ATF Tour',
                show_date: '2027-03-10',
            },
            assert: 'record_successfully_inserted',
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-edge-show-on-return'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'tour_leg',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated validation test',
                tour_name: 'ATF Tour',
                show_date: '2027-03-12',
            },
            assert: 'record_successfully_inserted',
        })
    }
)

export const dataPoliciesRefuseTest = Test(
    {
        $id: Now.ID['atf-data-policies-refuse'],
        name: 'Travel Request data policies: missing conditional fields are refused',
        description: 'D1 flight without class, D2 car rental without size, D3 personal vehicle without mileage, D4 international without passport date, D5 tour leg without tour name or show date',
        failOnServerError: false,
    },
    (atf) => {
        const tester = atf.server.createUser({
            $id: Now.ID['atf-data-policies-refuse-user'],
            firstName: 'Validation',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-d1-flight-no-class'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'flight',
                business_justification: 'Automated validation test',
            },
            assert: 'record_not_inserted',
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-d2-car-rental-no-size'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                business_justification: 'Automated validation test',
            },
            assert: 'record_not_inserted',
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-d3-vehicle-no-mileage'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'personal_vehicle',
                business_justification: 'Automated validation test',
            },
            assert: 'record_not_inserted',
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-d4-international-no-passport'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated validation test',
                international: true,
            },
            assert: 'record_not_inserted',
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-d5-tour-leg-no-tour-name'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'tour_leg',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated validation test',
            },
            assert: 'record_not_inserted',
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-d5-festival-no-show-date'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'festival',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated validation test',
                tour_name: 'ATF Tour',
            },
            assert: 'record_not_inserted',
        })
    }
)

export const clearingTest = Test(
    {
        $id: Now.ID['atf-clearing'],
        name: 'Travel Request validation: inapplicable values are cleared on save',
        description: 'FR-013: stale flight class and mileage (car rental), passport/visa (domestic) and tour fields (promo) are blanked',
        failOnServerError: false,
    },
    (atf) => {
        const tester = atf.server.createUser({
            $id: Now.ID['atf-clearing-user'],
            firstName: 'Validation',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const stale = atf.server.recordInsert({
            $id: Now.ID['atf-clear-insert'],
            table: TABLE,
            fieldValues: {
                traveler: tester.user,
                title: 'ATF validation request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated validation test',
                flight_class: 'economy',
                mileage_estimate: 100,
                international: false,
                passport_expiration: '2030-01-01',
                visa_required: true,
                tour_name: 'Stale Tour',
                show_date: '2027-03-11',
            },
            assert: 'record_successfully_inserted',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-clear-validate'],
            table: TABLE,
            recordId: stale.record_id,
            fieldValues:
                'rental_car_size=mid_size^flight_classISEMPTY^mileage_estimateISEMPTY^passport_expirationISEMPTY^visa_required=false^tour_nameISEMPTY^show_dateISEMPTY',
        })
    }
)
