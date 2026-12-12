import { Test } from '@servicenow/sdk/core'
import { travelerUserRole } from '../roles/roles.now'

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
        atf.server.createUser({
            $id: Now.ID['atf-catalog-order-car-rental-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-order-car-rental-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-order-car-rental-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: 'IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF catalog order^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^EQ',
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
        atf.server.createUser({
            $id: Now.ID['atf-catalog-order-cost-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-order-cost-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-order-cost-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: 'IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF catalog cost order^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^IO:63bac4d7b56f4753913bf310e51784f5=1250^EQ',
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
        name: 'Request Tour Travel: an order that breaks a rule creates no request',
        description: 'Return before Departure is refused by the table rules and nothing is left behind (V4)',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-catalog-order-refused-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-catalog-order-refused-order-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-catalog-order-refused-order-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: 'IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF refused order^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2027-03-12^IO:fc514bd73bb745a496b00d8bf54e13a2=2027-03-10^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Automated catalog test^EQ',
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
