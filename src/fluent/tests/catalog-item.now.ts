import { Test } from '@servicenow/sdk/core'
import { travelerUserRole, travelerCoordinatorRole } from '../roles/roles.now'

// ATF tests for the "Request Tour Travel" Employee Center item (specs/002-coordinator-dashboard-catalog-item/
// contracts/catalog-item.md "Required tests"). Each test creates and impersonates its own users and never bypasses
// security. They run only from the instance UI with the Client Test Runner open (constitution Principle V).
//
// The catalog steps take variables as IO:<variable sys_id>=<value> joined with ^ and ending ^EQ. The variable
// sys_ids are the build-generated ones, tracked in src/fluent/generated/keys.ts, so they are stable. The Traveler
// variable defaults to the ordering user, so most orders leave it unset. They use the standard-UI catalog steps;
// whether Employee Center itself shows the item is a manual smoke check (verification register V7).
// Fluent files can't use helper functions or shorthand properties, so every step is written out in full.
const TABLE = 'x_2344505_traveler_request'

export const orderValidCarRentalTest = Test(
    {
        $id: Now.ID['atf-catalog-order-car-rental'],
        name: 'Request Tour Travel: a Traveler user orders a valid request and it ends up Submitted',
        description: 'Order a car-rental request; one request exists in Submitted with the ordering user as submitter (V5, V9)',
        failOnServerError: false,
    },
    (atf) => {
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-catalog-order-car-rental-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-order-car-rental-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-order-car-rental-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:48ba04ee60ed4a228f1f97d7e91e15c5=${orderer.user}^IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF catalog order^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^EQ`,
        })
        const placed = atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-order-car-rental-order-submit'] })
        atf.server.recordValidation({
            $id: Now.ID['atf-catalog-order-car-rental-validate'],
            table: TABLE,
            recordId: placed.record_id,
            fieldValues: 'state=submitted^submitted_byISNOTEMPTY^state_modelISNOTEMPTY^title=ATF catalog order^rental_car_size=mid_size',
        })
    }
)

export const orderWithCostTest = Test(
    {
        $id: Now.ID['atf-catalog-order-cost'],
        name: 'Request Tour Travel: an order with an estimated cost stores it',
        description: 'A plain amount typed into the order is stored in the currency column (V6)',
        failOnServerError: false,
    },
    (atf) => {
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-catalog-order-cost-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-order-cost-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-order-cost-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:48ba04ee60ed4a228f1f97d7e91e15c5=${orderer.user}^IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF catalog cost order^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^IO:63bac4d7b56f4753913bf310e51784f5=1250^EQ`,
        })
        const placed = atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-order-cost-order-submit'] })
        atf.server.recordValidation({
            $id: Now.ID['atf-catalog-order-cost-validate'],
            table: TABLE,
            recordId: placed.record_id,
            fieldValues: 'state=submitted^estimated_costISNOTEMPTY',
        })
    }
)

export const refusedOrderCreatesNothingTest = Test(
    {
        $id: Now.ID['atf-catalog-order-refused'],
        name: 'Request Tour Travel: an order that breaks a rule creates no request (INACTIVE)',
        description: 'Inactive: the table rule refuses this order after the submit, and ATF reports that as a failed submit step ("Target record was not generated"), with no assert to accept it. Proved by hand instead (quickstart section 4). Return before Departure is refused by the table rules and nothing is left behind (V4)',
        failOnServerError: false,
        active: false,
    },
    (atf) => {
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-catalog-order-refused-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-order-refused-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-order-refused-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:48ba04ee60ed4a228f1f97d7e91e15c5=${orderer.user}^IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF refused order^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-12^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-10^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^EQ`,
        })
        atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-order-refused-order-submit'] })
        atf.server.recordQuery({
            $id: Now.ID['atf-catalog-order-refused-none-created'],
            table: TABLE,
            fieldValues: 'title=ATF refused order',
            assert: 'no_records_match_query',
        })
    }
)

export const roleHolderSeesItemTest = Test(
    {
        $id: Now.ID['atf-catalog-visible-user'],
        name: 'Request Tour Travel: a Traveler user can see the item',
        description: 'Availability follows the Traveler users criteria (V8)',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-catalog-visible-user-user'],
            firstName: 'roleHolder',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-catalog-visible-user-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var item = new sn_sc.CatItem('28f167cede9247d6b2855fca96866333');
            assertEqual({ name: 'item visible to this user', shouldbe: true, value: item.canView() });
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

export const noRoleCannotSeeItemTest = Test(
    {
        $id: Now.ID['atf-catalog-hidden-no-role'],
        name: 'Request Tour Travel: a user with no app role cannot see the item',
        description: 'Availability follows the Traveler users criteria (V8)',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-catalog-hidden-no-role-user'],
            firstName: 'noRole',
            lastName: 'Tester',
            roles: [],
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-catalog-hidden-no-role-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var item = new sn_sc.CatItem('28f167cede9247d6b2855fca96866333');
            assertEqual({ name: 'item visible to this user', shouldbe: false, value: item.canView() });
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

export const orderFlightTest = Test(
    {
        $id: Now.ID['atf-catalog-order-flight'],
        name: 'Request Tour Travel: a flight order stores the class and ends up Submitted',
        description: 'Flight with a class: state submitted, class stored',
        failOnServerError: false,
    },
    (atf) => {
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-catalog-order-flight-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-order-flight-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-order-flight-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:48ba04ee60ed4a228f1f97d7e91e15c5=${orderer.user}^IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF catalog flight^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=flight^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^IO:9f20a6b5faa24dd58096300da2e2c227=business^EQ`,
        })
        const placed = atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-order-flight-order-submit'] })
        atf.server.recordValidation({
            $id: Now.ID['atf-catalog-order-flight-validate'],
            table: TABLE,
            recordId: placed.record_id,
            fieldValues: 'state=submitted^flight_class=business^rental_car_sizeISEMPTY',
        })
    }
)

export const orderPersonalVehicleTest = Test(
    {
        $id: Now.ID['atf-catalog-order-vehicle'],
        name: 'Request Tour Travel: a personal-vehicle order stores the mileage and ends up Submitted',
        description: 'Personal vehicle with a mileage estimate',
        failOnServerError: false,
    },
    (atf) => {
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-catalog-order-vehicle-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-order-vehicle-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-order-vehicle-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:48ba04ee60ed4a228f1f97d7e91e15c5=${orderer.user}^IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF catalog vehicle^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=personal_vehicle^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^IO:310397850a20458eaba2e08cc3eb9538=1200^EQ`,
        })
        const placed = atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-order-vehicle-order-submit'] })
        atf.server.recordValidation({
            $id: Now.ID['atf-catalog-order-vehicle-validate'],
            table: TABLE,
            recordId: placed.record_id,
            fieldValues: 'state=submitted^mileage_estimate=1200',
        })
    }
)

export const orderTourLegTest = Test(
    {
        $id: Now.ID['atf-catalog-order-tour-leg'],
        name: 'Request Tour Travel: a tour-leg order stores the tour name and show date',
        description: 'Tour Leg with a tour name and a show date inside the trip',
        failOnServerError: false,
    },
    (atf) => {
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-catalog-order-tour-leg-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-order-tour-leg-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-order-tour-leg-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:48ba04ee60ed4a228f1f97d7e91e15c5=${orderer.user}^IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF catalog tour leg^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=tour_leg^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^IO:36101c492b654cdda64d964b42a5dcd4=ATF Tour^IO:f7441a97a6fc41d096c54cc4c450b764=2027-03-11^EQ`,
        })
        const placed = atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-order-tour-leg-order-submit'] })
        atf.server.recordValidation({
            $id: Now.ID['atf-catalog-order-tour-leg-validate'],
            table: TABLE,
            recordId: placed.record_id,
            fieldValues: 'state=submitted^tour_name=ATF Tour',
        })
    }
)

export const orderInternationalTest = Test(
    {
        $id: Now.ID['atf-catalog-order-international'],
        name: 'Request Tour Travel: an international order stores the passport date and visa flag',
        description: 'International with a passport valid through the return date',
        failOnServerError: false,
    },
    (atf) => {
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-catalog-order-international-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-order-international-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-order-international-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:48ba04ee60ed4a228f1f97d7e91e15c5=${orderer.user}^IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF catalog international^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^IO:4e0da83c240342f49bd50900672e63a4=true^IO:8efb8f3f2948422692851beda03e1f36=2030-01-01^IO:26ce2e8d30f64705a6ea0b20c00b5099=true^EQ`,
        })
        const placed = atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-order-international-order-submit'] })
        atf.server.recordValidation({
            $id: Now.ID['atf-catalog-order-international-validate'],
            table: TABLE,
            recordId: placed.record_id,
            fieldValues: 'state=submitted^international=true^visa_required=true^passport_expirationISNOTEMPTY',
        })
    }
)

export const orderForSomeoneElseTest = Test(
    {
        $id: Now.ID['atf-catalog-order-for-other'],
        name: 'Request Tour Travel: an order naming another user as Traveler keeps the orderer as submitter',
        description: 'Traveler is the named user, submitted_by is the ordering user',
        failOnServerError: false,
    },
    (atf) => {
        const other = atf.server.createUser({
            $id: Now.ID['atf-catalog-order-for-other-other-user'],
            firstName: 'Other',
            lastName: 'Tester',
            roles: [travelerUserRole],
            impersonate: false,
        })
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-catalog-order-for-other-orderer-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-order-for-other-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-order-for-other-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF catalog for other^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^IO:48ba04ee60ed4a228f1f97d7e91e15c5=${other.user}^EQ`,
        })
        const placed = atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-order-for-other-order-submit'] })
        atf.server.recordValidation({
            $id: Now.ID['atf-catalog-order-for-other-validate'],
            table: TABLE,
            recordId: placed.record_id,
            fieldValues: `state=submitted^travelerISNOTEMPTY^submitted_byISNOTEMPTY^traveler!=${orderer.user}`,
        })
    }
)

export const orderStaleValueTest = Test(
    {
        $id: Now.ID['atf-catalog-order-stale'],
        name: 'Request Tour Travel: a value for a field that does not apply is stored blank (INACTIVE)',
        description: 'Inactive: the catalog form hides Flight class once Car Rental is chosen, so the step that sets it would fail in the browser. The clearing rule is a table rule that feature 001 tests; kept (not deleted) because it was already installed',
        failOnServerError: false,
        active: false,
    },
    (atf) => {
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-catalog-order-stale-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-order-stale-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-order-stale-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:48ba04ee60ed4a228f1f97d7e91e15c5=${orderer.user}^IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF catalog stale^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^IO:9f20a6b5faa24dd58096300da2e2c227=economy^EQ`,
        })
        const placed = atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-order-stale-order-submit'] })
        atf.server.recordValidation({
            $id: Now.ID['atf-catalog-order-stale-validate'],
            table: TABLE,
            recordId: placed.record_id,
            fieldValues: 'state=submitted^flight_classISEMPTY^rental_car_size=mid_size',
        })
    }
)

export const refusedFlightNoClassTest = Test(
    {
        $id: Now.ID['atf-catalog-refuse-flight'],
        name: 'Request Tour Travel: a flight with no class is refused',
        description: 'Required-when rule (V3): the catalog form stops it in the browser, nothing is created. The server rule itself is proven by feature 001\'s validation tests',
        failOnServerError: false,
    },
    (atf) => {
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-catalog-refuse-flight-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-refuse-flight-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-refuse-flight-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:48ba04ee60ed4a228f1f97d7e91e15c5=${orderer.user}^IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF refused flight^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=flight^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^EQ`,
        })
        atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-refuse-flight-order-submit'], assert: 'form_submission_cancelled_in_browser' })
        atf.server.recordQuery({
            $id: Now.ID['atf-catalog-refuse-flight-none-created'],
            table: TABLE,
            fieldValues: 'title=ATF refused flight',
            assert: 'no_records_match_query',
        })
    }
)

export const refusedTourNoTourNameTest = Test(
    {
        $id: Now.ID['atf-catalog-refuse-tour'],
        name: 'Request Tour Travel: a tour leg with no tour name or show date is refused',
        description: 'Required-when rule (V2a): the catalog form stops it in the browser, nothing is created. The server rule itself is proven by feature 001\'s validation tests',
        failOnServerError: false,
    },
    (atf) => {
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-catalog-refuse-tour-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-refuse-tour-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-refuse-tour-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:48ba04ee60ed4a228f1f97d7e91e15c5=${orderer.user}^IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF refused tour^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=tour_leg^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^EQ`,
        })
        atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-refuse-tour-order-submit'], assert: 'form_submission_cancelled_in_browser' })
        atf.server.recordQuery({
            $id: Now.ID['atf-catalog-refuse-tour-none-created'],
            table: TABLE,
            fieldValues: 'title=ATF refused tour',
            assert: 'no_records_match_query',
        })
    }
)

export const refusedInternationalNoPassportTest = Test(
    {
        $id: Now.ID['atf-catalog-refuse-passport'],
        name: 'Request Tour Travel: an international trip with no passport date is refused',
        description: 'Required-when rule (V4a): the catalog form stops it in the browser, nothing is created. The server rule itself is proven by feature 001\'s validation tests',
        failOnServerError: false,
    },
    (atf) => {
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-catalog-refuse-passport-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-refuse-passport-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-refuse-passport-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:48ba04ee60ed4a228f1f97d7e91e15c5=${orderer.user}^IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF refused passport^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^IO:4e0da83c240342f49bd50900672e63a4=true^EQ`,
        })
        atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-refuse-passport-order-submit'], assert: 'form_submission_cancelled_in_browser' })
        atf.server.recordQuery({
            $id: Now.ID['atf-catalog-refuse-passport-none-created'],
            table: TABLE,
            fieldValues: 'title=ATF refused passport',
            assert: 'no_records_match_query',
        })
    }
)

export const refusedNegativeMileageTest = Test(
    {
        $id: Now.ID['atf-catalog-refuse-mileage'],
        name: 'Request Tour Travel: a negative mileage estimate is refused (INACTIVE)',
        description: 'Inactive: the table rule refuses this order after the submit, and ATF reports that as a failed submit step ("Target record was not generated"), with no assert to accept it. Proved by hand instead (quickstart section 4). Mileage rule (V3b) holds on the catalog path',
        failOnServerError: false,
        active: false,
    },
    (atf) => {
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-catalog-refuse-mileage-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-refuse-mileage-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-refuse-mileage-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:48ba04ee60ed4a228f1f97d7e91e15c5=${orderer.user}^IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF refused mileage^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=personal_vehicle^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^IO:310397850a20458eaba2e08cc3eb9538=-5^EQ`,
        })
        atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-refuse-mileage-order-submit'] })
        atf.server.recordQuery({
            $id: Now.ID['atf-catalog-refuse-mileage-none-created'],
            table: TABLE,
            fieldValues: 'title=ATF refused mileage',
            assert: 'no_records_match_query',
        })
    }
)

export const refusedPassportTooEarlyTest = Test(
    {
        $id: Now.ID['atf-catalog-refuse-passport-early'],
        name: 'Request Tour Travel: a passport expiring before the return date is refused (INACTIVE)',
        description: 'Inactive: the table rule refuses this order after the submit, and ATF reports that as a failed submit step ("Target record was not generated"), with no assert to accept it. Proved by hand instead (quickstart section 4). Passport rule (V4b) holds on the catalog path',
        failOnServerError: false,
        active: false,
    },
    (atf) => {
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-catalog-refuse-passport-early-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-refuse-passport-early-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-refuse-passport-early-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:48ba04ee60ed4a228f1f97d7e91e15c5=${orderer.user}^IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF refused early passport^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^IO:4e0da83c240342f49bd50900672e63a4=true^IO:8efb8f3f2948422692851beda03e1f36=2027-03-11^EQ`,
        })
        atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-refuse-passport-early-order-submit'] })
        atf.server.recordQuery({
            $id: Now.ID['atf-catalog-refuse-passport-early-none-created'],
            table: TABLE,
            fieldValues: 'title=ATF refused early passport',
            assert: 'no_records_match_query',
        })
    }
)

export const refusedShowDateOutsideTripTest = Test(
    {
        $id: Now.ID['atf-catalog-refuse-show-date'],
        name: 'Request Tour Travel: a show date outside the trip is refused (INACTIVE)',
        description: 'Inactive: the table rule refuses this order after the submit, and ATF reports that as a failed submit step ("Target record was not generated"), with no assert to accept it. Proved by hand instead (quickstart section 4). Show-date rule (V2b) holds on the catalog path',
        failOnServerError: false,
        active: false,
    },
    (atf) => {
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-catalog-refuse-show-date-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-refuse-show-date-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-refuse-show-date-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:48ba04ee60ed4a228f1f97d7e91e15c5=${orderer.user}^IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF refused show date^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=tour_leg^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^IO:36101c492b654cdda64d964b42a5dcd4=ATF Tour^IO:f7441a97a6fc41d096c54cc4c450b764=2027-03-13^EQ`,
        })
        atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-refuse-show-date-order-submit'] })
        atf.server.recordQuery({
            $id: Now.ID['atf-catalog-refuse-show-date-none-created'],
            table: TABLE,
            fieldValues: 'title=ATF refused show date',
            assert: 'no_records_match_query',
        })
    }
)

export const createdRequestPrivacyTest = Test(
    {
        $id: Now.ID['atf-catalog-privacy'],
        name: 'Request Tour Travel: a created request is private to its submitter and named Traveler',
        description: 'A second user cannot see it; the named Traveler can read but not edit it',
        failOnServerError: false,
    },
    (atf) => {
        const trav = atf.server.createUser({
            $id: Now.ID['atf-catalog-privacy-trav-user'],
            firstName: 'Traveler',
            lastName: 'Tester',
            roles: [travelerUserRole],
            impersonate: false,
        })
        const third = atf.server.createUser({
            $id: Now.ID['atf-catalog-privacy-third-user'],
            firstName: 'Third',
            lastName: 'Tester',
            roles: [travelerUserRole],
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-catalog-privacy-orderer-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-privacy-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-privacy-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF catalog privacy^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^IO:48ba04ee60ed4a228f1f97d7e91e15c5=${trav.user}^EQ`,
        })
        const placed = atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-privacy-order-submit'] })
        atf.server.impersonate({ $id: Now.ID['atf-catalog-privacy-imp-third'], user: third.user })
        atf.server.recordValidation({
            $id: Now.ID['atf-catalog-privacy-third-blind'],
            table: TABLE,
            recordId: placed.record_id,
            fieldValues: 'titleISNOTEMPTY',
            assert: 'record_not_found',
        })
        atf.server.impersonate({ $id: Now.ID['atf-catalog-privacy-imp-trav'], user: trav.user })
        atf.server.recordValidation({
            $id: Now.ID['atf-catalog-privacy-trav-reads'],
            table: TABLE,
            recordId: placed.record_id,
            fieldValues: 'titleISNOTEMPTY',
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf-catalog-privacy-trav-no-edit'],
            table: TABLE,
            recordId: placed.record_id,
            fieldValues: { title: 'Changed by traveler' },
            assert: 'record_not_updated',
        })
    }
)

export const coordinatorApprovesCatalogRequestTest = Test(
    {
        $id: Now.ID['atf-catalog-approve'],
        name: 'Request Tour Travel: a coordinator approves a created request and the submitter cannot',
        description: 'Approve is offered to the coordinator, not to the submitter',
        failOnServerError: false,
    },
    (atf) => {
        const coord = atf.server.createUser({
            $id: Now.ID['atf-catalog-approve-coord-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-catalog-approve-orderer-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-approve-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-approve-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: 'IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF catalog approve^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^EQ',
        })
        const placed = atf.catalog.submitRecordProducer({ $id: Now.ID['atf-catalog-approve-order-submit'] })
        atf.form.openExistingRecord({ $id: Now.ID['atf-catalog-approve-open-orderer'], table: TABLE, recordId: placed.record_id })
        atf.form.uiActionVisibility({
            $id: Now.ID['atf-catalog-approve-hidden-from-submitter'],
            table: TABLE,
            notVisible: [Now.ref('sys_ui_action', 'travel-request-approve-action')],
        })
        atf.server.impersonate({ $id: Now.ID['atf-catalog-approve-imp-coord'], user: coord.user })
        atf.form.openExistingRecord({ $id: Now.ID['atf-catalog-approve-open-coord'], table: TABLE, recordId: placed.record_id })
        atf.form.clickUIAction({
            $id: Now.ID['atf-catalog-approve-click'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-approve-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-catalog-approve-validate'],
            table: TABLE,
            recordId: placed.record_id,
            fieldValues: 'state=approved',
        })
    }
)
