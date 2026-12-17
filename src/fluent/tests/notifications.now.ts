import { Test } from '@servicenow/sdk/core'
import { travelerUserRole, travelerCoordinatorRole, travelerAdminRole } from '../roles/roles.now'
import { tourCoordinatorsGroup } from '../groups/tour-coordinators.now'

// ATF tests for the email notifications (specs/003-email-notifications/tasks.md, Conventions). Test users use
// reserved example.org addresses. Every request is international with a distinctive justification, passport
// date 2033-11-23 and cost 48213.57, so TravelerMailChecks can show none of them reach an email. Each test
// runs the ATF email step first and then checks every email of the request.
//
// A request for someone else is inserted with the submitter as traveler and then updated: the ATF Record Insert
// step refuses an international request that names another traveler, although the form accepts it
// (specs/003-email-notifications/decisions.md).
const TABLE = 'x_2344505_traveler_request'

// Foundational smoke test: the team membership gives the role and receives "needs review", including a member
// who turned notifications off.
export const notifyTeamMemberTest = Test(
    {
        $id: Now.ID['atf-notify-team-member'],
        name: 'Traveler email: team members get the role and hear about a submission',
        description: 'Submit a request; both team members are recipients, one of them with notifications disabled',
        failOnServerError: false,
    },
    (atf) => {
        const member = atf.server.createUser({
            $id: Now.ID['atf-notify-team-member-user'],
            firstName: 'Member',
            lastName: 'Tester',
            groups: [tourCoordinatorsGroup],
            fieldValues: { email: 'atf.notify.member@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-team-muted-user'],
            firstName: 'Muted',
            lastName: 'Tester',
            groups: [tourCoordinatorsGroup],
            fieldValues: { email: 'atf.notify.muted@example.org', notification: 1 },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-team-unrelated-user'],
            firstName: 'Unrelated',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.unrelated@example.org' },
            impersonate: false,
        })
        const submitter = atf.server.createUser({
            $id: Now.ID['atf-notify-team-submitter-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.submitter@example.org' },
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-notify-team-insert'],
            table: TABLE,
            fieldValues: {
                title: 'ATF notify submit',
                artist: 'ATF Act',
                traveler: submitter.user,
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2031-03-10',
                return_date: '2031-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                international: true,
                passport_expiration: '2033-11-23',
                estimated_cost: '48213.57',
                business_justification: 'Zebra quartz justification for the mail check',
            },
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-notify-team-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-notify-team-submit'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-notify-team-submitted'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=submitted',
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-team-email'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-needs-review'),
            table: TABLE,
            conditions: 'recipientsLIKEatf.notify.member@example.org^EQ',
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-team-mail-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var problems = new x_2344505_traveler.TravelerMailChecks().check('ATF notify submit', {
                subject: 'A travel request needs your review',
                to: ['atf.notify.member@example.org', 'atf.notify.muted@example.org'],
                team: true,
                unrelated: 'atf.notify.unrelated@example.org',
            });
            stepResult.setOutputMessage(problems || 'emails as expected');
            assertEqual({ name: 'email problems', shouldbe: '', value: problems });
            return problems === '';
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        atf.server.impersonate({ $id: Now.ID['atf-notify-team-imp-member'], user: member.user })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-team-role-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var has = gs.hasRole('x_2344505_traveler.coordinator');
            assertEqual({ name: 'team member has the coordinator role', shouldbe: true, value: has });
            return has;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// Foundational smoke test: the Employee Center route submits with a second save, which must notify too.
export const notifyCatalogOrderTest = Test(
    {
        $id: Now.ID['atf-notify-catalog-order'],
        name: 'Traveler email: an Employee Center order tells the team',
        description: 'Order an international trip; the team member gets one "needs review" email',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-notify-catalog-member-user'],
            firstName: 'Member',
            lastName: 'Tester',
            groups: [tourCoordinatorsGroup],
            fieldValues: { email: 'atf.notify.member@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-catalog-unrelated-user'],
            firstName: 'Unrelated',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.unrelated@example.org' },
            impersonate: false,
        })
        const orderer = atf.server.createUser({
            $id: Now.ID['atf-notify-catalog-orderer-user'],
            firstName: 'Orderer',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.orderer@example.org' },
        })
        atf.catalog.openRecordProducer({ $id: Now.ID['atf-notify-catalog-open'], catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel') })
        atf.catalog.setVariableValue({
            $id: Now.ID['atf-notify-catalog-vars'],
            catalogItem: Now.ref('sc_cat_item_producer', 'request-tour-travel'),
            variableValues: `IO:48ba04ee60ed4a228f1f97d7e91e15c5=${orderer.user}^IO:9b3e0ef7cfa54e70b65e82f41a43d6da=ATF notify order^IO:1bae610529a444d2bc7351810331596b=ATF Act^IO:0283a00023214e72b17c260fc11c9f52=promo^IO:b6e9f320a5154fb5a55a4caba6b77f21=Nashville^IO:f08d3e683094426b98a620236054851f=2031-03-10^IO:fc514bd73bb745a496b00d8bf54e13a2=2031-03-12^IO:24cd8fc75bb3452f9a0a27f1e41d93b9=car_rental^IO:2f9d9d34ee3e45a7b7f317bd52de9985=mid_size^IO:41540d0873ee412e969358d9c9ddb5ad=Zebra quartz justification for the mail check^IO:4e0da83c240342f49bd50900672e63a4=true^IO:8efb8f3f2948422692851beda03e1f36=2033-11-23^IO:63bac4d7b56f4753913bf310e51784f5=48213.57^EQ`,
        })
        const placed = atf.catalog.submitRecordProducer({ $id: Now.ID['atf-notify-catalog-submit'] })
        atf.server.recordValidation({
            $id: Now.ID['atf-notify-catalog-submitted'],
            table: TABLE,
            recordId: placed.record_id,
            fieldValues: 'state=submitted',
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-catalog-email'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-needs-review'),
            table: TABLE,
            conditions: 'recipientsLIKEatf.notify.member@example.org^EQ',
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-catalog-mail-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var problems = new x_2344505_traveler.TravelerMailChecks().check('ATF notify order', {
                subject: 'A travel request needs your review',
                to: ['atf.notify.member@example.org'],
                team: true,
                unrelated: 'atf.notify.unrelated@example.org',
            });
            stepResult.setOutputMessage(problems || 'emails as expected');
            assertEqual({ name: 'email problems', shouldbe: '', value: problems });
            return problems === '';
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// Foundational smoke test: a queued event sends the reminder to the traveler.
export const notifyReminderEventTest = Test(
    {
        $id: Now.ID['atf-notify-reminder-event'],
        name: 'Traveler email: a queued reminder event emails the traveler',
        description: 'Queue trip.reminder from a server script; only the traveler gets the reminder',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-notify-event-unrelated-user'],
            firstName: 'Unrelated',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.unrelated@example.org' },
            impersonate: false,
        })
        const traveler = atf.server.createUser({
            $id: Now.ID['atf-notify-event-traveler-user'],
            firstName: 'Traveler',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.traveler@example.org' },
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-notify-event-insert'],
            table: TABLE,
            fieldValues: {
                title: 'ATF notify event',
                artist: 'ATF Act',
                traveler: traveler.user,
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2031-03-10',
                return_date: '2031-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                international: true,
                passport_expiration: '2033-11-23',
                estimated_cost: '48213.57',
                business_justification: 'Zebra quartz justification for the mail check',
            },
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-event-queue'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var request = new GlideRecord('x_2344505_traveler_request');
            request.addQuery('title', 'ATF notify event');
            request.query();
            var found = request.next();
            if (found) {
                gs.eventQueue('x_2344505_traveler.trip.reminder', request);
            }
            assertEqual({ name: 'request found', shouldbe: true, value: found });
            return found;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-event-email'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-trip-reminder'),
            table: TABLE,
            conditions: 'recipientsLIKEatf.notify.traveler@example.org^EQ',
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-event-mail-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var problems = new x_2344505_traveler.TravelerMailChecks().check('ATF notify event', {
                subject: 'Reminder: your trip is coming up',
                to: ['atf.notify.traveler@example.org'],
                unrelated: 'atf.notify.unrelated@example.org',
            });
            stepResult.setOutputMessage(problems || 'emails as expected');
            assertEqual({ name: 'email problems', shouldbe: '', value: problems });
            return problems === '';
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// Foundational smoke test: ATF can run the daily checks through the wrapper (research.md R3).
export const notifyDailyChecksRunTest = Test(
    {
        $id: Now.ID['atf-notify-daily-run'],
        name: 'Traveler email: the daily checks can be run for a given date',
        description: 'The wrapper loads the module and runs it without error',
        failOnServerError: true,
    },
    (atf) => {
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-daily-run-script'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            new x_2344505_traveler.TravelerDailyChecks().run('2031-03-01');
            stepResult.setOutputMessage('daily checks ran');
            return true;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// US1 scenarios 1 and 4. The traveler has no app role, and still gets the email.
export const notifyApprovedTest = Test(
    {
        $id: Now.ID['atf-notify-approved'],
        name: 'Traveler email: an approval tells the submitter and the traveler',
        description: 'Approve a request; both get one email, and a later save without a state change sends no more',
        failOnServerError: false,
    },
    (atf) => {
        const coordinator = atf.server.createUser({
            $id: Now.ID['atf-notify-approved-coordinator-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
            fieldValues: { email: 'atf.notify.coordinator@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-approved-unrelated-user'],
            firstName: 'Unrelated',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.unrelated@example.org' },
            impersonate: false,
        })
        const appAdmin = atf.server.createUser({
            $id: Now.ID['atf-notify-approved-admin-user'],
            firstName: 'AppAdmin',
            lastName: 'Tester',
            roles: [travelerAdminRole],
            fieldValues: { email: 'atf.notify.admin@example.org' },
            impersonate: false,
        })
        const traveler = atf.server.createUser({
            $id: Now.ID['atf-notify-approved-traveler-user'],
            firstName: 'Traveler',
            lastName: 'Tester',
            fieldValues: { email: 'atf.notify.traveler@example.org' },
            impersonate: false,
        })
        const submitter = atf.server.createUser({
            $id: Now.ID['atf-notify-approved-submitter-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.submitter@example.org' },
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-notify-approved-insert'],
            table: TABLE,
            fieldValues: {
                title: 'ATF notify approved',
                artist: 'ATF Act',
                traveler: submitter.user,
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2031-03-10',
                return_date: '2031-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                international: true,
                passport_expiration: '2033-11-23',
                estimated_cost: '48213.57',
                business_justification: 'Zebra quartz justification for the mail check',
            },
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf-notify-approved-set-traveler'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { traveler: traveler.user },
            assert: 'record_successfully_updated',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-notify-approved-stored'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: `traveler=${traveler.user}^international=true^passport_expirationISNOTEMPTY^departure_dateISNOTEMPTY`,
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-notify-approved-submit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-notify-approved-submit'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.impersonate({ $id: Now.ID['atf-notify-approved-imp-coordinator'], user: coordinator.user })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-notify-approved-decide-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-notify-approved-decide'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-approve-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-notify-approved-decided'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=approved',
        })
        atf.server.impersonate({ $id: Now.ID['atf-notify-approved-imp-admin'], user: appAdmin.user })
        atf.server.recordUpdate({
            $id: Now.ID['atf-notify-approved-resave'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { destination_city: 'Memphis' },
            assert: 'record_successfully_updated',
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-approved-email'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-approved'),
            table: TABLE,
            conditions: 'recipientsLIKEatf.notify.submitter@example.org^EQ',
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-approved-mail-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var checks = new x_2344505_traveler.TravelerMailChecks();
            var problems = checks.check('ATF notify approved', {
                subject: 'A travel request was approved',
                to: ['atf.notify.submitter@example.org', 'atf.notify.traveler@example.org'],
                unrelated: 'atf.notify.unrelated@example.org',
            });
            var other = checks.count('ATF notify approved', 'A travel request was rejected');
            stepResult.setOutputMessage(problems || 'emails as expected');
            assertEqual({ name: 'email problems', shouldbe: '', value: problems });
            assertEqual({ name: 'emails about the other decision', shouldbe: 0, value: other });
            return problems === '' && other === 0;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// US1 scenario 2.
export const notifyRejectedTest = Test(
    {
        $id: Now.ID['atf-notify-rejected'],
        name: 'Traveler email: a rejection tells both and says it can be resubmitted',
        description: 'Reject a request; both get one email that says the submitter can resubmit',
        failOnServerError: false,
    },
    (atf) => {
        const coordinator = atf.server.createUser({
            $id: Now.ID['atf-notify-rejected-coordinator-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
            fieldValues: { email: 'atf.notify.coordinator@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-rejected-unrelated-user'],
            firstName: 'Unrelated',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.unrelated@example.org' },
            impersonate: false,
        })
        const traveler = atf.server.createUser({
            $id: Now.ID['atf-notify-rejected-traveler-user'],
            firstName: 'Traveler',
            lastName: 'Tester',
            fieldValues: { email: 'atf.notify.traveler@example.org' },
            impersonate: false,
        })
        const submitter = atf.server.createUser({
            $id: Now.ID['atf-notify-rejected-submitter-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.submitter@example.org' },
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-notify-rejected-insert'],
            table: TABLE,
            fieldValues: {
                title: 'ATF notify rejected',
                artist: 'ATF Act',
                traveler: submitter.user,
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2031-03-10',
                return_date: '2031-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                international: true,
                passport_expiration: '2033-11-23',
                estimated_cost: '48213.57',
                business_justification: 'Zebra quartz justification for the mail check',
            },
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf-notify-rejected-set-traveler'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { traveler: traveler.user },
            assert: 'record_successfully_updated',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-notify-rejected-stored'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: `traveler=${traveler.user}^international=true^passport_expirationISNOTEMPTY^departure_dateISNOTEMPTY`,
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-notify-rejected-submit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-notify-rejected-submit'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.impersonate({ $id: Now.ID['atf-notify-rejected-imp-coordinator'], user: coordinator.user })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-notify-rejected-decide-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-notify-rejected-decide'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-reject-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-notify-rejected-decided'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=rejected',
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-rejected-email'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-rejected'),
            table: TABLE,
            conditions: 'recipientsLIKEatf.notify.submitter@example.org^EQ',
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-rejected-mail-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var checks = new x_2344505_traveler.TravelerMailChecks();
            var problems = checks.check('ATF notify rejected', {
                subject: 'A travel request was rejected',
                to: ['atf.notify.submitter@example.org', 'atf.notify.traveler@example.org'],
                unrelated: 'atf.notify.unrelated@example.org',
                says: 'can fix and resubmit it',
            });
            var other = checks.count('ATF notify rejected', 'A travel request was approved');
            stepResult.setOutputMessage(problems || 'emails as expected');
            assertEqual({ name: 'email problems', shouldbe: '', value: problems });
            assertEqual({ name: 'emails about the other decision', shouldbe: 0, value: other });
            return problems === '' && other === 0;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// US1 scenario 3.
export const notifySelfTravelTest = Test(
    {
        $id: Now.ID['atf-notify-self'],
        name: 'Traveler email: a submitter who is the traveler gets one email',
        description: 'Approve a request the submitter travels on; one email, not two',
        failOnServerError: false,
    },
    (atf) => {
        const coordinator = atf.server.createUser({
            $id: Now.ID['atf-notify-self-coordinator-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
            fieldValues: { email: 'atf.notify.coordinator@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-self-unrelated-user'],
            firstName: 'Unrelated',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.unrelated@example.org' },
            impersonate: false,
        })
        const submitter = atf.server.createUser({
            $id: Now.ID['atf-notify-self-submitter-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.submitter@example.org' },
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-notify-self-insert'],
            table: TABLE,
            fieldValues: {
                title: 'ATF notify self',
                artist: 'ATF Act',
                traveler: submitter.user,
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2031-03-10',
                return_date: '2031-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                international: true,
                passport_expiration: '2033-11-23',
                estimated_cost: '48213.57',
                business_justification: 'Zebra quartz justification for the mail check',
            },
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-notify-self-submit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-notify-self-submit'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.impersonate({ $id: Now.ID['atf-notify-self-imp-coordinator'], user: coordinator.user })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-notify-self-decide-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-notify-self-decide'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-approve-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-notify-self-decided'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=approved',
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-self-email'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-approved'),
            table: TABLE,
            conditions: 'recipientsLIKEatf.notify.submitter@example.org^EQ',
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-self-mail-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var checks = new x_2344505_traveler.TravelerMailChecks();
            var problems = checks.check('ATF notify self', {
                subject: 'A travel request was approved',
                to: ['atf.notify.submitter@example.org'],
                unrelated: 'atf.notify.unrelated@example.org',
            });
            var other = checks.count('ATF notify self', 'A travel request was rejected');
            stepResult.setOutputMessage(problems || 'emails as expected');
            assertEqual({ name: 'email problems', shouldbe: '', value: problems });
            assertEqual({ name: 'emails about the other decision', shouldbe: 0, value: other });
            return problems === '' && other === 0;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// FR-015 and SC-006: a recipient with no address is skipped.
export const notifyNoAddressTest = Test(
    {
        $id: Now.ID['atf-notify-no-address'],
        name: 'Traveler email: a traveler without an address does not block the decision',
        description: 'Approve a request whose traveler has no email; the save succeeds and the submitter is told',
        failOnServerError: false,
    },
    (atf) => {
        const coordinator = atf.server.createUser({
            $id: Now.ID['atf-notify-no-address-coordinator-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
            fieldValues: { email: 'atf.notify.coordinator@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-no-address-unrelated-user'],
            firstName: 'Unrelated',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.unrelated@example.org' },
            impersonate: false,
        })
        const traveler = atf.server.createUser({
            $id: Now.ID['atf-notify-no-address-traveler-user'],
            firstName: 'Traveler',
            lastName: 'Tester',
            impersonate: false,
        })
        const submitter = atf.server.createUser({
            $id: Now.ID['atf-notify-no-address-submitter-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.submitter@example.org' },
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-notify-no-address-insert'],
            table: TABLE,
            fieldValues: {
                title: 'ATF notify no address',
                artist: 'ATF Act',
                traveler: submitter.user,
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2031-03-10',
                return_date: '2031-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                international: true,
                passport_expiration: '2033-11-23',
                estimated_cost: '48213.57',
                business_justification: 'Zebra quartz justification for the mail check',
            },
        })
        atf.server.recordUpdate({
            $id: Now.ID['atf-notify-no-address-set-traveler'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { traveler: traveler.user },
            assert: 'record_successfully_updated',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-notify-no-address-stored'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: `traveler=${traveler.user}^international=true^passport_expirationISNOTEMPTY^departure_dateISNOTEMPTY`,
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-notify-no-address-submit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-notify-no-address-submit'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.impersonate({ $id: Now.ID['atf-notify-no-address-imp-coordinator'], user: coordinator.user })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-notify-no-address-decide-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-notify-no-address-decide'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-approve-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-notify-no-address-decided'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=approved',
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-no-address-email'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-approved'),
            table: TABLE,
            conditions: 'recipientsLIKEatf.notify.submitter@example.org^EQ',
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-no-address-mail-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var checks = new x_2344505_traveler.TravelerMailChecks();
            var problems = checks.check('ATF notify no address', {
                subject: 'A travel request was approved',
                to: ['atf.notify.submitter@example.org'],
                unrelated: 'atf.notify.unrelated@example.org',
            });
            var other = checks.count('ATF notify no address', 'A travel request was rejected');
            stepResult.setOutputMessage(problems || 'emails as expected');
            assertEqual({ name: 'email problems', shouldbe: '', value: problems });
            assertEqual({ name: 'emails about the other decision', shouldbe: 0, value: other });
            return problems === '' && other === 0;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// US2 scenarios 1, 2 and 4.
export const notifyResubmitTest = Test(
    {
        $id: Now.ID['atf-notify-resubmit'],
        name: 'Traveler email: each submission tells the team, a draft save does not',
        description: 'Save a draft, submit, reject and resubmit; the team member gets exactly two emails',
        failOnServerError: false,
    },
    (atf) => {
        const member = atf.server.createUser({
            $id: Now.ID['atf-notify-resubmit-member-user'],
            firstName: 'Member',
            lastName: 'Tester',
            groups: [tourCoordinatorsGroup],
            fieldValues: { email: 'atf.notify.member@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-resubmit-unrelated-user'],
            firstName: 'Unrelated',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.unrelated@example.org' },
            impersonate: false,
        })
        const submitter = atf.server.createUser({
            $id: Now.ID['atf-notify-resubmit-submitter-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.submitter@example.org' },
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-notify-resubmit-insert'],
            table: TABLE,
            fieldValues: {
                title: 'ATF notify resubmit',
                artist: 'ATF Act',
                traveler: submitter.user,
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2031-03-10',
                return_date: '2031-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                international: true,
                passport_expiration: '2033-11-23',
                estimated_cost: '48213.57',
                business_justification: 'Zebra quartz justification for the mail check',
            },
        })
        // A Draft save tells nobody: the exact count at the end would include an email from this save.
        atf.server.recordUpdate({
            $id: Now.ID['atf-notify-resubmit-draft-save'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { destination_city: 'Knoxville' },
            assert: 'record_successfully_updated',
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-notify-resubmit-submit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-notify-resubmit-submit'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-notify-resubmit-submitted'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=submitted',
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-resubmit-email'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-needs-review'),
            table: TABLE,
            conditions: `instance=${rec.record_id}^recipientsLIKEatf.notify.member@example.org^bodyLIKEKnoxville^EQ`,
        })
        atf.server.impersonate({ $id: Now.ID['atf-notify-resubmit-imp-member'], user: member.user })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-notify-resubmit-reject-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-notify-resubmit-reject'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-reject-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-notify-resubmit-rejected'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=rejected',
        })
        atf.server.impersonate({ $id: Now.ID['atf-notify-resubmit-imp-submitter'], user: submitter.user })
        atf.server.recordUpdate({
            $id: Now.ID['atf-notify-resubmit-fix'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: { destination_city: 'Memphis' },
            assert: 'record_successfully_updated',
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-notify-resubmit-again-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-notify-resubmit-again'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-notify-resubmit-resubmitted'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=submitted',
        })
        // Waits for the second email: only it has the corrected city.
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-resubmit-email-again'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-needs-review'),
            table: TABLE,
            conditions: `instance=${rec.record_id}^recipientsLIKEatf.notify.member@example.org^bodyLIKEMemphis^EQ`,
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-resubmit-mail-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var problems = new x_2344505_traveler.TravelerMailChecks().check('ATF notify resubmit', {
                subject: 'A travel request needs your review',
                to: ['atf.notify.member@example.org'],
                times: 2,
                team: true,
                unrelated: 'atf.notify.unrelated@example.org',
            });
            stepResult.setOutputMessage(problems || 'emails as expected');
            assertEqual({ name: 'email problems', shouldbe: '', value: problems });
            return problems === '';
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)


// US2 scenario 5.
export const notifyJoinTeamTest = Test(
    {
        $id: Now.ID['atf-notify-join'],
        name: 'Traveler email: joining the team gives access and emails',
        description: 'Add a user to the team; the user gets the email, reads the request and approves it',
        failOnServerError: false,
    },
    (atf) => {
        const joiner = atf.server.createUser({
            $id: Now.ID['atf-notify-join-joiner-user'],
            firstName: 'Joiner',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.joiner@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-join-unrelated-user'],
            firstName: 'Unrelated',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.unrelated@example.org' },
            impersonate: false,
        })
        atf.server.recordInsert({
            $id: Now.ID['atf-notify-join-add'],
            table: 'sys_user_grmember',
            fieldValues: { user: joiner.user, group: tourCoordinatorsGroup.$id },
            enforceSecurity: false,
        })
        const submitter = atf.server.createUser({
            $id: Now.ID['atf-notify-join-submitter-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.submitter@example.org' },
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-notify-join-insert'],
            table: TABLE,
            fieldValues: {
                title: 'ATF notify joined',
                artist: 'ATF Act',
                traveler: submitter.user,
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2031-03-10',
                return_date: '2031-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                international: true,
                passport_expiration: '2033-11-23',
                estimated_cost: '48213.57',
                business_justification: 'Zebra quartz justification for the mail check',
            },
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-notify-join-submit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-notify-join-submit'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-join-email'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-needs-review'),
            table: TABLE,
            conditions: `instance=${rec.record_id}^recipientsLIKEatf.notify.joiner@example.org^EQ`,
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-join-mail-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var problems = new x_2344505_traveler.TravelerMailChecks().check('ATF notify joined', {
                subject: 'A travel request needs your review',
                to: ['atf.notify.joiner@example.org'],
                team: true,
                unrelated: 'atf.notify.unrelated@example.org',
            });
            stepResult.setOutputMessage(problems || 'emails as expected');
            assertEqual({ name: 'email problems', shouldbe: '', value: problems });
            return problems === '';
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        // Added to the team: can read a request of someone else and decide it.
        atf.server.impersonate({ $id: Now.ID['atf-notify-join-imp'], user: joiner.user })
        atf.server.recordValidation({
            $id: Now.ID['atf-notify-join-can-read'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'titleISNOTEMPTY',
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-notify-join-approve-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-notify-join-approve'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-approve-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-notify-join-approved'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=approved',
        })
    }
)

// US2 scenario 6.
export const notifyLeaveTeamTest = Test(
    {
        $id: Now.ID['atf-notify-leave'],
        name: 'Traveler email: leaving the team removes access and emails',
        description: 'Add and remove a user; the user gets no email and cannot read or change the request',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-notify-leave-stayer-user'],
            firstName: 'Stayer',
            lastName: 'Tester',
            groups: [tourCoordinatorsGroup],
            fieldValues: { email: 'atf.notify.stayer@example.org' },
            impersonate: false,
        })
        const leaver = atf.server.createUser({
            $id: Now.ID['atf-notify-leave-leaver-user'],
            firstName: 'Leaver',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.leaver@example.org' },
            impersonate: false,
        })
        // Added and removed before any impersonation, so the runner does both. The app cannot do either.
        const membership = atf.server.recordInsert({
            $id: Now.ID['atf-notify-leave-add'],
            table: 'sys_user_grmember',
            fieldValues: { user: leaver.user, group: tourCoordinatorsGroup.$id },
            enforceSecurity: false,
        })
        atf.server.recordDelete({
            $id: Now.ID['atf-notify-leave-remove'],
            table: 'sys_user_grmember',
            recordId: membership.record_id,
            enforceSecurity: false,
            assert: 'record_successfully_deleted',
        })
        const submitter = atf.server.createUser({
            $id: Now.ID['atf-notify-leave-submitter-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.submitter@example.org' },
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-notify-leave-insert'],
            table: TABLE,
            fieldValues: {
                title: 'ATF notify after leaving',
                artist: 'ATF Act',
                traveler: submitter.user,
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2031-03-10',
                return_date: '2031-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                international: true,
                passport_expiration: '2033-11-23',
                estimated_cost: '48213.57',
                business_justification: 'Zebra quartz justification for the mail check',
            },
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-notify-leave-submit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-notify-leave-submit'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-leave-email'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-needs-review'),
            table: TABLE,
            conditions: `instance=${rec.record_id}^recipientsLIKEatf.notify.stayer@example.org^EQ`,
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-leave-mail-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var problems = new x_2344505_traveler.TravelerMailChecks().check('ATF notify after leaving', {
                subject: 'A travel request needs your review',
                to: ['atf.notify.stayer@example.org'],
                team: true,
                unrelated: 'atf.notify.leaver@example.org',
            });
            stepResult.setOutputMessage(problems || 'emails as expected');
            assertEqual({ name: 'email problems', shouldbe: '', value: problems });
            return problems === '';
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        // Removed from the team: no longer reads or changes a request of someone else.
        atf.server.impersonate({ $id: Now.ID['atf-notify-leave-imp'], user: leaver.user })
        atf.server.recordValidation({
            $id: Now.ID['atf-notify-leave-cannot-read'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'titleISNOTEMPTY',
            assert: 'record_not_found',
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-leave-cannot-change'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var has = gs.hasRole('x_2344505_traveler.coordinator');
            assertEqual({ name: 'former member has the coordinator role', shouldbe: false, value: has });
            return !has;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// US3 scenarios 1, 2 and 3.
export const notifyReminderTest = Test(
    {
        $id: Now.ID['atf-notify-reminder'],
        name: 'Traveler email: an approved trip gets one reminder three days before',
        description: 'Run the checks twice; only the approved trip departing in three days is reminded, once',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-notify-reminder-traveler-user'],
            firstName: 'Traveler',
            lastName: 'Tester',
            fieldValues: { email: 'atf.notify.traveler@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-reminder-unrelated-user'],
            firstName: 'Unrelated',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.unrelated@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-reminder-member-user'],
            firstName: 'Member',
            lastName: 'Tester',
            groups: [tourCoordinatorsGroup],
            fieldValues: { email: 'atf.notify.member@example.org' },
            impersonate: false,
        })
        // An app admin may both submit and approve, so the scripts below can reach every state.
        atf.server.createUser({
            $id: Now.ID['atf-notify-reminder-admin-user'],
            firstName: 'Admin',
            lastName: 'Tester',
            roles: [travelerAdminRole],
            fieldValues: { email: 'atf.notify.admin@example.org' },
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-reminder-setup'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var ok = true;
            function expect(name, wanted, got) {
                assertEqual({ name: name, shouldbe: wanted, value: got });
                ok = ok && String(got) === String(wanted);
            }
            var table = 'x_2344505_traveler_request';
            var traveler = new GlideRecord('sys_user');
            traveler.addQuery('email', 'atf.notify.traveler@example.org');
            traveler.orderByDesc('sys_created_on');
            traveler.query();
            traveler.next();
            // Stop here on a wrong lookup, or the requests would name someone else.
            expect('traveler found', 'atf.notify.traveler@example.org', traveler.getValue('email'));
            if (!ok) {
                return false;
            }
            function create(title, departure, states) {
                var request = new GlideRecord(table);
                request.initialize();
                request.setValue('title', title);
                request.setValue('artist', 'ATF Act');
                request.setValue('traveler', traveler.getUniqueValue());
                request.setValue('purpose', 'promo');
                request.setValue('destination_city', 'Nashville');
                request.setValue('departure_date', departure);
                request.setValue('return_date', '2031-03-24');
                request.setValue('transportation', 'car_rental');
                request.setValue('rental_car_size', 'mid_size');
                request.setValue('international', true);
                request.setValue('passport_expiration', '2033-11-23');
                request.setValue('estimated_cost', '48213.57');
                request.setValue('business_justification', 'Zebra quartz justification for the mail check');
                var id = request.insert();
                for (var i = 0; i < states.length; i++) {
                    request.get(id);
                    request.setValue('state', states[i]);
                    request.update();
                }
                request.get(id);
                expect(title + ' state', states.length ? states[states.length - 1] : 'draft', request.getValue('state'));
                return id;
            }
            create('ATF reminder due', '2031-03-10', ['submitted', 'approved']);
            create('ATF reminder draft', '2031-03-10', []);
            create('ATF reminder submitted', '2031-03-10', ['submitted']);
            create('ATF reminder rejected', '2031-03-10', ['submitted', 'rejected']);
            create('ATF reminder two days', '2031-03-09', ['submitted', 'approved']);
            create('ATF reminder four days', '2031-03-11', ['submitted', 'approved']);
            create('ATF reminder last', '2031-03-20', ['submitted', 'approved']);
            return ok;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        const run = atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-reminder-run'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var ok = true;
            function expect(name, wanted, got) {
                assertEqual({ name: name, shouldbe: wanted, value: got });
                ok = ok && String(got) === String(wanted);
            }
            var checks = new x_2344505_traveler.TravelerDailyChecks();
            checks.run('2031-03-07');
            checks.run('2031-03-07');
            function marker(title) {
                var request = new GlideRecord('x_2344505_traveler_request');
                request.addQuery('title', title);
                request.query();
                request.next();
                return request.getValue('reminder_sent_for') || 'none';
            }
            expect('due: marker', '2031-03-10', marker('ATF reminder due'));
            expect('draft: marker', 'none', marker('ATF reminder draft'));
            expect('submitted: marker', 'none', marker('ATF reminder submitted'));
            expect('rejected: marker', 'none', marker('ATF reminder rejected'));
            expect('two days: marker', 'none', marker('ATF reminder two days'));
            expect('four days: marker', 'none', marker('ATF reminder four days'));
            // Queue one more reminder. Once its email exists, every earlier event has been handled.
            checks.run('2031-03-17');
            expect('last: marker', '2031-03-20', marker('ATF reminder last'));
            var last = new GlideRecord('x_2344505_traveler_request');
            last.addQuery('title', 'ATF reminder last');
            last.query();
            last.next();
            outputs.table = 'x_2344505_traveler_request';
            outputs.record_id = last.getUniqueValue();
            return ok;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-reminder-email'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-trip-reminder'),
            table: TABLE,
            conditions: `instance=${run.record_id}^recipientsLIKEatf.notify.traveler@example.org^EQ`,
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-reminder-mail-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var ok = true;
            function expect(name, wanted, got) {
                assertEqual({ name: name, shouldbe: wanted, value: got });
                ok = ok && String(got) === String(wanted);
            }
            var checks = new x_2344505_traveler.TravelerMailChecks();
            var problems = checks.check('ATF reminder due', {
                subject: 'Reminder: your trip is coming up',
                to: ['atf.notify.traveler@example.org'],
                unrelated: 'atf.notify.unrelated@example.org',
            });
            stepResult.setOutputMessage(problems || 'emails as expected');
            expect('email problems', '', problems);
            var others = ['draft', 'submitted', 'rejected', 'two days', 'four days'];
            for (var i = 0; i < others.length; i++) {
                expect(others[i] + ': reminder emails', 0, checks.count('ATF reminder ' + others[i], 'Reminder: your trip is coming up'));
            }
            // The daily run saves the request. That save must not send any other email again.
            expect('needs review emails', 1, checks.count('ATF reminder due', 'A travel request needs your review'));
            expect('approved emails', 1, checks.count('ATF reminder due', 'A travel request was approved'));
            expect('rejected emails', 0, checks.count('ATF reminder due', 'A travel request was rejected'));
            return ok && problems === '';
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// US3 edge case: departure date changed on an approved request.
export const notifyReminderMovedTest = Test(
    {
        $id: Now.ID['atf-notify-moved'],
        name: 'Traveler email: a changed departure date gets a new reminder',
        description: 'Move an approved trip after its reminder; the new date is reminded once',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-notify-moved-traveler-user'],
            firstName: 'Traveler',
            lastName: 'Tester',
            fieldValues: { email: 'atf.notify.traveler@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-moved-unrelated-user'],
            firstName: 'Unrelated',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.unrelated@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-moved-admin-user'],
            firstName: 'Admin',
            lastName: 'Tester',
            roles: [travelerAdminRole],
            fieldValues: { email: 'atf.notify.admin@example.org' },
        })
        const setup = atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-moved-setup'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var ok = true;
            function expect(name, wanted, got) {
                assertEqual({ name: name, shouldbe: wanted, value: got });
                ok = ok && String(got) === String(wanted);
            }
            var table = 'x_2344505_traveler_request';
            var traveler = new GlideRecord('sys_user');
            traveler.addQuery('email', 'atf.notify.traveler@example.org');
            traveler.orderByDesc('sys_created_on');
            traveler.query();
            traveler.next();
            // Stop here on a wrong lookup, or the requests would name someone else.
            expect('traveler found', 'atf.notify.traveler@example.org', traveler.getValue('email'));
            if (!ok) {
                return false;
            }
            function create(title, departure, states) {
                var request = new GlideRecord(table);
                request.initialize();
                request.setValue('title', title);
                request.setValue('artist', 'ATF Act');
                request.setValue('traveler', traveler.getUniqueValue());
                request.setValue('purpose', 'promo');
                request.setValue('destination_city', 'Nashville');
                request.setValue('departure_date', departure);
                request.setValue('return_date', '2031-03-24');
                request.setValue('transportation', 'car_rental');
                request.setValue('rental_car_size', 'mid_size');
                request.setValue('international', true);
                request.setValue('passport_expiration', '2033-11-23');
                request.setValue('estimated_cost', '48213.57');
                request.setValue('business_justification', 'Zebra quartz justification for the mail check');
                var id = request.insert();
                for (var i = 0; i < states.length; i++) {
                    request.get(id);
                    request.setValue('state', states[i]);
                    request.update();
                }
                request.get(id);
                expect(title + ' state', states.length ? states[states.length - 1] : 'draft', request.getValue('state'));
                return id;
            }
            outputs.table = table;
            outputs.record_id = create('ATF reminder moved', '2031-03-10', ['submitted', 'approved']);
            var checks = new x_2344505_traveler.TravelerDailyChecks();
            checks.run('2031-03-07');
            checks.run('2031-03-07');
            function marker(title) {
                var request = new GlideRecord('x_2344505_traveler_request');
                request.addQuery('title', title);
                request.query();
                request.next();
                return request.getValue('reminder_sent_for') || 'none';
            }
            expect('first date: marker', '2031-03-10', marker('ATF reminder moved'));
            return ok;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        // The first email must exist before the trip changes, or both would show the new destination.
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-moved-email'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-trip-reminder'),
            table: TABLE,
            conditions: `instance=${setup.record_id}^recipientsLIKEatf.notify.traveler@example.org^EQ`,
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-moved-change'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var ok = true;
            function expect(name, wanted, got) {
                assertEqual({ name: name, shouldbe: wanted, value: got });
                ok = ok && String(got) === String(wanted);
            }
            var request = new GlideRecord('x_2344505_traveler_request');
            request.addQuery('title', 'ATF reminder moved');
            request.query();
            request.next();
            request.setValue('departure_date', '2031-03-12');
            request.setValue('destination_city', 'Memphis');
            request.update();
            var checks = new x_2344505_traveler.TravelerDailyChecks();
            function marker(title) {
                var request = new GlideRecord('x_2344505_traveler_request');
                request.addQuery('title', title);
                request.query();
                request.next();
                return request.getValue('reminder_sent_for') || 'none';
            }
            checks.run('2031-03-07');
            expect('five days before the new date', '2031-03-10', marker('ATF reminder moved'));
            checks.run('2031-03-09');
            checks.run('2031-03-09');
            expect('three days before the new date', '2031-03-12', marker('ATF reminder moved'));
            return ok;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-moved-email-again'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-trip-reminder'),
            table: TABLE,
            conditions: `instance=${setup.record_id}^recipientsLIKEatf.notify.traveler@example.org^bodyLIKEMemphis^EQ`,
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-moved-mail-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var ok = true;
            function expect(name, wanted, got) {
                assertEqual({ name: name, shouldbe: wanted, value: got });
                ok = ok && String(got) === String(wanted);
            }
            var problems = new x_2344505_traveler.TravelerMailChecks().check('ATF reminder moved', {
                subject: 'Reminder: your trip is coming up',
                to: ['atf.notify.traveler@example.org'],
                times: 2,
                unrelated: 'atf.notify.unrelated@example.org',
            });
            stepResult.setOutputMessage(problems || 'emails as expected');
            expect('email problems', '', problems);
            return ok && problems === '';
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// US4 scenarios 1, 2 and 3.
export const notifyEscalateTest = Test(
    {
        $id: Now.ID['atf-notify-escalate'],
        name: 'Traveler email: an undecided request close to departure is escalated once',
        description: 'Run the checks twice; only submitted requests departing within seven days are escalated, once',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-notify-escalate-traveler-user'],
            firstName: 'Traveler',
            lastName: 'Tester',
            fieldValues: { email: 'atf.notify.traveler@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-escalate-unrelated-user'],
            firstName: 'Unrelated',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.unrelated@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-escalate-member-user'],
            firstName: 'Member',
            lastName: 'Tester',
            groups: [tourCoordinatorsGroup],
            fieldValues: { email: 'atf.notify.member@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-escalate-admin-user'],
            firstName: 'Admin',
            lastName: 'Tester',
            roles: [travelerAdminRole],
            fieldValues: { email: 'atf.notify.admin@example.org' },
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-escalate-setup'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var ok = true;
            function expect(name, wanted, got) {
                assertEqual({ name: name, shouldbe: wanted, value: got });
                ok = ok && String(got) === String(wanted);
            }
            var table = 'x_2344505_traveler_request';
            var traveler = new GlideRecord('sys_user');
            traveler.addQuery('email', 'atf.notify.traveler@example.org');
            traveler.orderByDesc('sys_created_on');
            traveler.query();
            traveler.next();
            // Stop here on a wrong lookup, or the requests would name someone else.
            expect('traveler found', 'atf.notify.traveler@example.org', traveler.getValue('email'));
            if (!ok) {
                return false;
            }
            function create(title, departure, states) {
                var request = new GlideRecord(table);
                request.initialize();
                request.setValue('title', title);
                request.setValue('artist', 'ATF Act');
                request.setValue('traveler', traveler.getUniqueValue());
                request.setValue('purpose', 'promo');
                request.setValue('destination_city', 'Nashville');
                request.setValue('departure_date', departure);
                request.setValue('return_date', '2031-03-24');
                request.setValue('transportation', 'car_rental');
                request.setValue('rental_car_size', 'mid_size');
                request.setValue('international', true);
                request.setValue('passport_expiration', '2033-11-23');
                request.setValue('estimated_cost', '48213.57');
                request.setValue('business_justification', 'Zebra quartz justification for the mail check');
                var id = request.insert();
                for (var i = 0; i < states.length; i++) {
                    request.get(id);
                    request.setValue('state', states[i]);
                    request.update();
                }
                request.get(id);
                expect(title + ' state', states.length ? states[states.length - 1] : 'draft', request.getValue('state'));
                return id;
            }
            create('ATF escalate today', '2031-03-01', ['submitted']);
            create('ATF escalate seven', '2031-03-08', ['submitted']);
            create('ATF escalate eight', '2031-03-09', ['submitted']);
            create('ATF escalate past', '2031-02-28', ['submitted']);
            create('ATF escalate draft', '2031-03-05', []);
            create('ATF escalate approved', '2031-03-05', ['submitted', 'approved']);
            create('ATF escalate rejected', '2031-03-05', ['submitted', 'rejected']);
            create('ATF escalate last', '2031-03-22', ['submitted']);
            return ok;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        const run = atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-escalate-run'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var ok = true;
            function expect(name, wanted, got) {
                assertEqual({ name: name, shouldbe: wanted, value: got });
                ok = ok && String(got) === String(wanted);
            }
            var checks = new x_2344505_traveler.TravelerDailyChecks();
            checks.run('2031-03-01');
            checks.run('2031-03-01');
            function request(title) {
                var found = new GlideRecord('x_2344505_traveler_request');
                found.addQuery('title', title);
                found.query();
                found.next();
                return found;
            }
            function escalated(title) {
                var value = request(title).getValue('escalation_sent');
                return value == '1' || value == 'true' ? 'yes' : 'no';
            }
            expect('today: escalated', 'yes', escalated('ATF escalate today'));
            expect('seven days: escalated', 'yes', escalated('ATF escalate seven'));
            expect('eight days: escalated', 'no', escalated('ATF escalate eight'));
            expect('past: escalated', 'no', escalated('ATF escalate past'));
            expect('draft: escalated', 'no', escalated('ATF escalate draft'));
            expect('approved: escalated', 'no', escalated('ATF escalate approved'));
            expect('rejected: escalated', 'no', escalated('ATF escalate rejected'));
            // Queue one more escalation. Once its email exists, every earlier event has been handled.
            checks.run('2031-03-21');
            expect('last: escalated', 'yes', escalated('ATF escalate last'));
            outputs.table = 'x_2344505_traveler_request';
            outputs.record_id = request('ATF escalate last').getUniqueValue();
            return ok;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-escalate-email'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-still-waiting'),
            table: TABLE,
            conditions: `instance=${run.record_id}^recipientsLIKEatf.notify.member@example.org^EQ`,
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-escalate-mail-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var ok = true;
            function expect(name, wanted, got) {
                assertEqual({ name: name, shouldbe: wanted, value: got });
                ok = ok && String(got) === String(wanted);
            }
            var checks = new x_2344505_traveler.TravelerMailChecks();
            var due = ['today', 'seven'];
            for (var i = 0; i < due.length; i++) {
                var problems = checks.check('ATF escalate ' + due[i], {
                    subject: 'A travel request is still waiting for a decision',
                    to: ['atf.notify.member@example.org'],
                    team: true,
                    unrelated: 'atf.notify.unrelated@example.org',
                });
                expect(due[i] + ': email problems', '', problems);
                // The daily run saves the request. That save must not send any other email again.
                expect(due[i] + ': needs review emails', 1, checks.count('ATF escalate ' + due[i], 'A travel request needs your review'));
                expect(due[i] + ': approved emails', 0, checks.count('ATF escalate ' + due[i], 'A travel request was approved'));
                expect(due[i] + ': rejected emails', 0, checks.count('ATF escalate ' + due[i], 'A travel request was rejected'));
            }
            var others = ['eight', 'past', 'draft', 'approved', 'rejected'];
            for (var j = 0; j < others.length; j++) {
                expect(others[j] + ': escalation emails', 0, checks.count('ATF escalate ' + others[j], 'A travel request is still waiting for a decision'));
            }
            return ok;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// US4: reject and resubmit allows one more.
export const notifyEscalateAgainTest = Test(
    {
        $id: Now.ID['atf-notify-again'],
        name: 'Traveler email: a resubmitted request can be escalated once more',
        description: 'Escalate, reject, resubmit and run again; a second escalation follows the resubmission',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-notify-again-traveler-user'],
            firstName: 'Traveler',
            lastName: 'Tester',
            fieldValues: { email: 'atf.notify.traveler@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-again-unrelated-user'],
            firstName: 'Unrelated',
            lastName: 'Tester',
            roles: [travelerUserRole],
            fieldValues: { email: 'atf.notify.unrelated@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-again-member-user'],
            firstName: 'Member',
            lastName: 'Tester',
            groups: [tourCoordinatorsGroup],
            fieldValues: { email: 'atf.notify.member@example.org' },
            impersonate: false,
        })
        atf.server.createUser({
            $id: Now.ID['atf-notify-again-admin-user'],
            firstName: 'Admin',
            lastName: 'Tester',
            roles: [travelerAdminRole],
            fieldValues: { email: 'atf.notify.admin@example.org' },
        })
        const setup = atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-again-setup'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var ok = true;
            function expect(name, wanted, got) {
                assertEqual({ name: name, shouldbe: wanted, value: got });
                ok = ok && String(got) === String(wanted);
            }
            var table = 'x_2344505_traveler_request';
            var traveler = new GlideRecord('sys_user');
            traveler.addQuery('email', 'atf.notify.traveler@example.org');
            traveler.orderByDesc('sys_created_on');
            traveler.query();
            traveler.next();
            // Stop here on a wrong lookup, or the requests would name someone else.
            expect('traveler found', 'atf.notify.traveler@example.org', traveler.getValue('email'));
            if (!ok) {
                return false;
            }
            function create(title, departure, states) {
                var request = new GlideRecord(table);
                request.initialize();
                request.setValue('title', title);
                request.setValue('artist', 'ATF Act');
                request.setValue('traveler', traveler.getUniqueValue());
                request.setValue('purpose', 'promo');
                request.setValue('destination_city', 'Nashville');
                request.setValue('departure_date', departure);
                request.setValue('return_date', '2031-03-24');
                request.setValue('transportation', 'car_rental');
                request.setValue('rental_car_size', 'mid_size');
                request.setValue('international', true);
                request.setValue('passport_expiration', '2033-11-23');
                request.setValue('estimated_cost', '48213.57');
                request.setValue('business_justification', 'Zebra quartz justification for the mail check');
                var id = request.insert();
                for (var i = 0; i < states.length; i++) {
                    request.get(id);
                    request.setValue('state', states[i]);
                    request.update();
                }
                request.get(id);
                expect(title + ' state', states.length ? states[states.length - 1] : 'draft', request.getValue('state'));
                return id;
            }
            outputs.table = table;
            outputs.record_id = create('ATF escalate again', '2031-03-05', ['submitted']);
            var checks = new x_2344505_traveler.TravelerDailyChecks();
            checks.run('2031-03-01');
            checks.run('2031-03-01');
            function request(title) {
                var found = new GlideRecord('x_2344505_traveler_request');
                found.addQuery('title', title);
                found.query();
                found.next();
                return found;
            }
            function escalated(title) {
                var value = request(title).getValue('escalation_sent');
                return value == '1' || value == 'true' ? 'yes' : 'no';
            }
            expect('first submission: escalated', 'yes', escalated('ATF escalate again'));
            return ok;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        // The first email must exist before the request changes, or both would show the new destination.
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-again-email'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-still-waiting'),
            table: TABLE,
            conditions: `instance=${setup.record_id}^recipientsLIKEatf.notify.member@example.org^EQ`,
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-again-change'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var ok = true;
            function expect(name, wanted, got) {
                assertEqual({ name: name, shouldbe: wanted, value: got });
                ok = ok && String(got) === String(wanted);
            }
            var checks = new x_2344505_traveler.TravelerDailyChecks();
            function request(title) {
                var found = new GlideRecord('x_2344505_traveler_request');
                found.addQuery('title', title);
                found.query();
                found.next();
                return found;
            }
            function escalated(title) {
                var value = request(title).getValue('escalation_sent');
                return value == '1' || value == 'true' ? 'yes' : 'no';
            }
            var again = request('ATF escalate again');
            again.setValue('state', 'rejected');
            again.update();
            checks.run('2031-03-02');
            expect('after the decision: state', 'rejected', request('ATF escalate again').getValue('state'));
            again = request('ATF escalate again');
            again.setValue('destination_city', 'Memphis');
            again.update();
            again = request('ATF escalate again');
            again.setValue('state', 'submitted');
            again.update();
            expect('resubmitted: state', 'submitted', request('ATF escalate again').getValue('state'));
            expect('resubmitted: marker cleared', 'no', escalated('ATF escalate again'));
            checks.run('2031-03-02');
            checks.run('2031-03-02');
            expect('second submission: escalated', 'yes', escalated('ATF escalate again'));
            return ok;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-again-email-again'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-still-waiting'),
            table: TABLE,
            conditions: `instance=${setup.record_id}^recipientsLIKEatf.notify.member@example.org^bodyLIKEMemphis^EQ`,
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-again-mail-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var ok = true;
            function expect(name, wanted, got) {
                assertEqual({ name: name, shouldbe: wanted, value: got });
                ok = ok && String(got) === String(wanted);
            }
            var checks = new x_2344505_traveler.TravelerMailChecks();
            var problems = checks.check('ATF escalate again', {
                subject: 'A travel request is still waiting for a decision',
                to: ['atf.notify.member@example.org'],
                times: 2,
                team: true,
                unrelated: 'atf.notify.unrelated@example.org',
            });
            stepResult.setOutputMessage(problems || 'emails as expected');
            expect('email problems', '', problems);
            expect('needs review emails', 2, checks.count('ATF escalate again', 'A travel request needs your review'));
            expect('rejected emails', 1, checks.count('ATF escalate again', 'A travel request was rejected'));
            expect('approved emails', 0, checks.count('ATF escalate again', 'A travel request was approved'));
            return ok;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// US5: the preference row is written the way the platform stores an opt-out (notification filter "Unsubscribe").
// This proves the email engine honours it; finding the switch in the preferences screen is a manual check.
export const notifyOptOutTest = Test(
    {
        $id: Now.ID['atf-notify-optout'],
        name: 'Traveler email: a decision email can be turned off and a coordinator email cannot',
        description: 'The traveler turns off approvals and gets none; a coordinator opt-out does not stick',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-notify-optout-traveler-user'],
            firstName: 'Traveler',
            lastName: 'Tester',
            fieldValues: { email: 'atf.notify.traveler@example.org' },
            impersonate: false,
        })
        const member = atf.server.createUser({
            $id: Now.ID['atf-notify-optout-member-user'],
            firstName: 'Member',
            lastName: 'Tester',
            groups: [tourCoordinatorsGroup],
            fieldValues: { email: 'atf.notify.member@example.org' },
            impersonate: false,
        })
        const submitter = atf.server.createUser({
            $id: Now.ID['atf-notify-optout-admin-user'],
            firstName: 'Admin',
            lastName: 'Tester',
            roles: [travelerAdminRole],
            fieldValues: { email: 'atf.notify.admin@example.org' },
        })
        const decided = atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-optout-setup'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var ok = true;
            function expect(name, wanted, got) {
                assertEqual({ name: name, shouldbe: wanted, value: got });
                ok = ok && String(got) === String(wanted);
            }
            function find(table, query) {
                var record = new GlideRecord(table);
                record.addEncodedQuery(query);
                record.orderByDesc('sys_created_on');
                record.query();
                return record.next() ? record : null;
            }
            var traveler = find('sys_user', 'email=atf.notify.traveler@example.org');
            var member = find('sys_user', 'email=atf.notify.member@example.org');
            var filter = find('notification_filter', 'name=Unsubscribe');
            expect('users and filter found', true, !!(traveler && member && filter));
            if (!ok) {
                return false;
            }
            // Turns one notification off for one user, then reads back what the platform kept.
            function turnOff(user, notificationName) {
                var notification = find('sysevent_email_action', 'name=' + notificationName);
                var device = find('cmn_notif_device', 'user=' + user.getUniqueValue() + '^type=Email');
                if (!notification || !device) {
                    return 'notification or email device not found';
                }
                var query = 'user=' + user.getUniqueValue() + '^notification=' + notification.getUniqueValue()
                    + '^device=' + device.getUniqueValue();
                var row = find('cmn_notif_message', query);
                if (row) {
                    row.setValue('notification_filter', filter.getUniqueValue());
                    row.update();
                } else {
                    row = new GlideRecord('cmn_notif_message');
                    row.initialize();
                    row.setValue('user', user.getUniqueValue());
                    row.setValue('notification', notification.getUniqueValue());
                    row.setValue('device', device.getUniqueValue());
                    row.setValue('notification_filter', filter.getUniqueValue());
                    row.insert();
                }
                var stored = find('cmn_notif_message', query);
                if (!stored) {
                    return 'no preference row';
                }
                return stored.getValue('notification_filter') == filter.getUniqueValue() ? 'off' : 'on';
            }
            expect('traveler: approval email', 'off', turnOff(traveler, 'Traveler: Approved'));
            expect('coordinator: needs review email', 'on', turnOff(member, 'Traveler: Needs review'));

            var request = new GlideRecord('x_2344505_traveler_request');
            request.initialize();
            request.setValue('title', 'ATF opt out decided');
            request.setValue('artist', 'ATF Act');
            request.setValue('traveler', traveler.getUniqueValue());
            request.setValue('purpose', 'promo');
            request.setValue('destination_city', 'Nashville');
            request.setValue('departure_date', '2031-03-10');
            request.setValue('return_date', '2031-03-12');
            request.setValue('transportation', 'car_rental');
            request.setValue('rental_car_size', 'mid_size');
            request.setValue('international', true);
            request.setValue('passport_expiration', '2033-11-23');
            request.setValue('estimated_cost', '48213.57');
            request.setValue('business_justification', 'Zebra quartz justification for the mail check');
            var id = request.insert();
            request.get(id);
            request.setValue('state', 'submitted');
            request.update();
            request.get(id);
            expect('first request state', 'submitted', request.getValue('state'));
            outputs.table = 'x_2344505_traveler_request';
            outputs.record_id = id;
            return ok;
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        atf.server.impersonate({ $id: Now.ID['atf-notify-optout-imp-member'], user: member.user })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-optout-approve'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var request = new GlideRecord('x_2344505_traveler_request');
            request.addQuery('title', 'ATF opt out decided');
            request.query();
            request.next();
            var id = request.getUniqueValue();
            request.setValue('state', 'approved');
            request.update();
            request.get(id);
            assertEqual({ name: 'first request state', shouldbe: 'approved', value: request.getValue('state') });
            return request.getValue('state') === 'approved';
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        atf.server.impersonate({ $id: Now.ID['atf-notify-optout-imp-admin'], user: submitter.user })
        // A second submission after the approval: its email shows the approval event has been handled, so
        // the missing traveler email above is a real absence.
        const waiting = atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-optout-second'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var traveler = new GlideRecord('sys_user');
            traveler.addQuery('email', 'atf.notify.traveler@example.org');
            traveler.orderByDesc('sys_created_on');
            traveler.query();
            traveler.next();
            var request = new GlideRecord('x_2344505_traveler_request');
            request.initialize();
            request.setValue('title', 'ATF opt out waiting');
            request.setValue('artist', 'ATF Act');
            request.setValue('traveler', traveler.getUniqueValue());
            request.setValue('purpose', 'promo');
            request.setValue('destination_city', 'Nashville');
            request.setValue('departure_date', '2031-04-10');
            request.setValue('return_date', '2031-04-12');
            request.setValue('transportation', 'car_rental');
            request.setValue('rental_car_size', 'mid_size');
            request.setValue('international', true);
            request.setValue('passport_expiration', '2033-11-23');
            request.setValue('estimated_cost', '48213.57');
            request.setValue('business_justification', 'Zebra quartz justification for the mail check');
            var id = request.insert();
            request.get(id);
            request.setValue('state', 'submitted');
            request.update();
            request.get(id);
            assertEqual({ name: 'second request state', shouldbe: 'submitted', value: request.getValue('state') });
            outputs.table = 'x_2344505_traveler_request';
            outputs.record_id = id;
            return request.getValue('state') === 'submitted';
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-optout-email'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-approved'),
            table: TABLE,
            conditions: `instance=${decided.record_id}^recipientsLIKEatf.notify.admin@example.org^EQ`,
        })
        atf.email.validateOutboundEmailGeneratedByNotification({
            $id: Now.ID['atf-notify-optout-sentinel'],
            sourceNotification: Now.ref('sysevent_email_action', 'notification-needs-review'),
            table: TABLE,
            conditions: `instance=${waiting.record_id}^recipientsLIKEatf.notify.member@example.org^EQ`,
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-notify-optout-mail-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var checks = new x_2344505_traveler.TravelerMailChecks();
            // "unrelated" is the traveler who turned approvals off: they must be on no email of either request.
            var approval = checks.check('ATF opt out decided', {
                subject: 'A travel request was approved',
                to: ['atf.notify.admin@example.org'],
                unrelated: 'atf.notify.traveler@example.org',
            });
            var review = checks.check('ATF opt out decided', {
                subject: 'A travel request needs your review',
                to: ['atf.notify.member@example.org'],
                team: true,
                unrelated: 'atf.notify.traveler@example.org',
            });
            var problems = [approval, review].join(' ').trim();
            stepResult.setOutputMessage(problems || 'emails as expected');
            assertEqual({ name: 'approval email problems', shouldbe: '', value: approval });
            assertEqual({ name: 'coordinator email problems', shouldbe: '', value: review });
            return problems === '';
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)
