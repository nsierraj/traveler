import { Test } from '@servicenow/sdk/core'
import { travelerUserRole, travelerCoordinatorRole } from '../roles/roles.now'

// ATF tests for the coordinator workspace (specs/004-coordinator-workspace/contracts/workspace.md). Each test creates and
// impersonates its own users and never bypasses security. They run only from the instance UI with the Client Test
// Runner open (constitution Principle V).
//
// ATF cannot open a workspace page. These tests check what sits behind it: the list's filter, the approve action
// and the access rules. What the page looks like (the lists in the menu, the record view's fields, the button's place
// and the colours) is checked by hand (quickstart.md "Manual").
const TABLE = 'x_2344505_traveler_request'

// US1 (SC-002, scenario 3): a coordinator finds a submitted request in the "Awaiting decision" queue, approves it,
// and it leaves the queue.
// The queue's filter is the condition of the "Awaiting decision" list in
// src/fluent/workspaces/traveler-coordinator/list-menu.now.ts: `state=submitted`. Keep the two in step.
// The Approve action is the same record the workspace button runs (travel-request-approve-action), clicked here on the
// classic form, so this does not prove the workspace button itself (T020, by hand).
export const workspaceApproveFromQueueTest = Test(
    {
        $id: Now.ID['atf-workspace-approve-from-queue'],
        name: 'Coordinator workspace: a coordinator approves from the queue',
        description: 'A submitted request is in the Awaiting decision queue for a coordinator; after Approve it is Approved and has left the queue',
        failOnServerError: false,
    },
    (atf) => {
        const coord = atf.server.createUser({
            $id: Now.ID['atf-workspace-approve-coord-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
            impersonate: false,
        })
        const submitter = atf.server.createUser({
            $id: Now.ID['atf-workspace-approve-submitter-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-workspace-approve-insert'],
            table: TABLE,
            fieldValues: {
                traveler: submitter.user,
                title: 'ATF workspace request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Nashville',
                departure_date: '2027-03-10',
                return_date: '2027-03-12',
                transportation: 'car_rental',
                rental_car_size: 'mid_size',
                business_justification: 'Automated workspace test',
            },
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-workspace-approve-submit-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-workspace-approve-submit-click'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.impersonate({ $id: Now.ID['atf-workspace-approve-imp-coord'], user: coord.user })
        // In the queue: the list's own filter, with security on, finds this request.
        atf.server.recordQuery({
            $id: Now.ID['atf-workspace-approve-in-queue'],
            table: TABLE,
            fieldValues: `sys_id=${rec.record_id}^state=submitted^EQ`,
            assert: 'records_match_query',
            enforceSecurity: true,
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-workspace-approve-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-workspace-approve-click'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-approve-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-workspace-approve-validate'],
            table: TABLE,
            recordId: rec.record_id,
            fieldValues: 'state=approved',
        })
        // Out of the queue: the same filter no longer finds it.
        atf.server.recordQuery({
            $id: Now.ID['atf-workspace-approve-left-queue'],
            table: TABLE,
            fieldValues: `sys_id=${rec.record_id}^state=submitted^EQ`,
            assert: 'no_records_match_query',
            enforceSecurity: true,
        })
    }
)

// US4 (FR-006, scenarios 1 and 2): a traveler gets nothing from the workspace.
// ATF cannot open a page, and a script cannot reproduce the workspace's route check (a coordinator who loads the page
// in the browser reads the route rows as "false" in a script), so this test does not claim to prove the route refusal.
// It proves what a traveler would see if they got that far: no request of anyone else's, none of the workspace's list
// records and not the dashboard. The coordinator runs the same checks first as a control: if the control fails, the
// script cannot read these platform tables from this app, and the traveler's zero means nothing.
// The route itself is checked by hand (T008, T025) and its rule by the next test.
export const workspaceTravelerRefusedTest = Test(
    {
        $id: Now.ID['atf-workspace-traveler-refused'],
        name: 'Coordinator workspace: a traveler is refused',
        description: 'A traveler cannot read another traveler\'s submitted request, the workspace list records or the dashboard; a coordinator can read all of them (control)',
        failOnServerError: false,
    },
    (atf) => {
        const coord = atf.server.createUser({
            $id: Now.ID['atf-workspace-refused-coord-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
            impersonate: false,
        })
        const outsider = atf.server.createUser({
            $id: Now.ID['atf-workspace-refused-outsider-user'],
            firstName: 'Outsider',
            lastName: 'Tester',
            roles: [travelerUserRole],
            impersonate: false,
        })
        const submitter = atf.server.createUser({
            $id: Now.ID['atf-workspace-refused-submitter-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const rec = atf.server.recordInsert({
            $id: Now.ID['atf-workspace-refused-insert'],
            table: TABLE,
            fieldValues: {
                traveler: submitter.user,
                title: 'ATF workspace refusal request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Memphis',
                departure_date: '2027-03-20',
                return_date: '2027-03-22',
                transportation: 'car_rental',
                rental_car_size: 'compact',
                business_justification: 'Automated workspace test',
            },
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-workspace-refused-open'],
            table: TABLE,
            recordId: rec.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-workspace-refused-submit'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        // Control: a coordinator sees the submitted request and the workspace's records.
        atf.server.impersonate({ $id: Now.ID['atf-workspace-refused-imp-coord'], user: coord.user })
        atf.server.recordQuery({
            $id: Now.ID['atf-workspace-refused-coord-query'],
            table: TABLE,
            fieldValues: `sys_id=${rec.record_id}^state=submitted^EQ`,
            assert: 'records_match_query',
            enforceSecurity: true,
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-workspace-refused-coord-read'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            function rows(table, query) {
                var gr = new GlideRecordSecure(table);
                gr.addEncodedQuery(query);
                gr.query();
                var n = 0;
                while (gr.next()) { n++; }
                return n;
            }
            var dash = new GlideRecordSecure('par_dashboard');
            assertEqual({ name: 'coordinator reads a workspace list', shouldbe: true, value: rows('sys_ux_list', 'table=x_2344505_traveler_request') > 0 });
            assertEqual({ name: 'coordinator reads the list category', shouldbe: true, value: rows('sys_ux_list_category', 'title=Travel requests') > 0 });
            assertEqual({ name: 'coordinator reads the dashboard', shouldbe: true, value: dash.get('f7dd19a32a8a4aa7ba139f27b41ed8f0') });
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
        // A traveler with only the user role: another traveler's request is not theirs to read, even by the queue's filter.
        atf.server.impersonate({ $id: Now.ID['atf-workspace-refused-imp-outsider'], user: outsider.user })
        atf.server.recordQuery({
            $id: Now.ID['atf-workspace-refused-outsider-query'],
            table: TABLE,
            fieldValues: `sys_id=${rec.record_id}^state=submitted^EQ`,
            assert: 'no_records_match_query',
            enforceSecurity: true,
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-workspace-refused-outsider-read'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            function rows(table, query) {
                var gr = new GlideRecordSecure(table);
                gr.addEncodedQuery(query);
                gr.query();
                var n = 0;
                while (gr.next()) { n++; }
                return n;
            }
            var dash = new GlideRecordSecure('par_dashboard');
            assertEqual({ name: 'traveler has no coordinator role', shouldbe: false, value: gs.hasRole('x_2344505_traveler.coordinator') });
            assertEqual({ name: 'traveler reads no workspace list', shouldbe: 0, value: rows('sys_ux_list', 'table=x_2344505_traveler_request') });
            assertEqual({ name: 'traveler reads no list category', shouldbe: 0, value: rows('sys_ux_list_category', 'title=Travel requests') });
            assertEqual({ name: 'traveler cannot read the dashboard', shouldbe: false, value: dash.get('f7dd19a32a8a4aa7ba139f27b41ed8f0') });
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// US4 (FR-006): the rules that guard the workspace address are still coordinator-only. The two read rules cover the
// `/now/` and the `/x/<vendor>/` addresses (an instance serves the workspace at the second, and the first rule alone
// did not cover it). A configuration check: it reads the rule records, so it fails if someone widens or removes one,
// but it does not test how the platform enforces them. The menu entry must also stay coordinator-only.
export const workspaceAccessRulesTest = Test(
    {
        $id: Now.ID['atf-workspace-access-rules'],
        name: 'Coordinator workspace: the route rules and menu entry are coordinator-only',
        description: 'The two route read rules exist, are active and name only the coordinator role; the menu entry is for coordinators',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.runServerSideScript({
            $id: Now.ID['atf-workspace-access-rules-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            function yes(v) { return String(v) === 'true' || String(v) === '1'; }
            var aclNames = ['now.traveler-coordinator.*', 'x.2344505.traveler-coordinator.*'];
            for (var i = 0; i < aclNames.length; i++) {
                var acl = new GlideRecord('sys_security_acl');
                acl.addQuery('name', aclNames[i]);
                acl.addQuery('operation', 'read');
                acl.query();
                assertEqual({ name: 'one read rule named ' + aclNames[i], shouldbe: 1, value: acl.getRowCount() });
                if (!acl.next()) { continue; }
                assertEqual({ name: 'rule active: ' + aclNames[i], shouldbe: true, value: yes(acl.getValue('active')) });
                var roles = [];
                var link = new GlideRecord('sys_security_acl_role');
                link.addQuery('sys_security_acl', acl.getUniqueValue());
                link.query();
                while (link.next()) { roles.push(link.sys_user_role.name.toString()); }
                assertEqual({ name: 'roles on ' + aclNames[i], shouldbe: 'x_2344505_traveler.coordinator', value: roles.join(',') });
            }
            var mod = new GlideRecord('sys_app_module');
            mod.addQuery('title', 'Traveler Workspace');
            mod.addQuery('sys_scope.scope', 'x_2344505_traveler');
            mod.query();
            assertEqual({ name: 'one Traveler Workspace menu entry', shouldbe: 1, value: mod.getRowCount() });
            if (mod.next()) {
                assertEqual({ name: 'menu entry roles', shouldbe: 'x_2344505_traveler.coordinator', value: mod.getValue('roles') });
                assertEqual({ name: 'menu entry active', shouldbe: true, value: yes(mod.getValue('active')) });
            }
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// US4 (scenario 3): adding the workspace leaves the traveler's own list as it was. The Travel Requests menu entry is
// still the user role's, and a traveler still reads their own request and not another traveler's.
// The page-level check (the list opening and showing only their rows) is the existing "a user sees only their own
// requests" test plus a look in the browser.
export const workspaceTravelerListUnchangedTest = Test(
    {
        $id: Now.ID['atf-workspace-traveler-list-unchanged'],
        name: 'Coordinator workspace: traveler request list still works',
        description: 'The Travel Requests menu entry is still for the user role, and a traveler reads their own request but not another traveler\'s',
        failOnServerError: false,
    },
    (atf) => {
        const other = atf.server.createUser({
            $id: Now.ID['atf-workspace-list-other-user'],
            firstName: 'Other',
            lastName: 'Tester',
            roles: [travelerUserRole],
            impersonate: false,
        })
        const mine = atf.server.createUser({
            $id: Now.ID['atf-workspace-list-mine-user'],
            firstName: 'Mine',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const own = atf.server.recordInsert({
            $id: Now.ID['atf-workspace-list-insert-own'],
            table: TABLE,
            fieldValues: {
                traveler: mine.user,
                title: 'ATF workspace own request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Denver',
                departure_date: '2027-04-10',
                return_date: '2027-04-12',
                transportation: 'car_rental',
                rental_car_size: 'compact',
                business_justification: 'Automated workspace test',
            },
        })
        atf.server.impersonate({ $id: Now.ID['atf-workspace-list-imp-other'], user: other.user })
        const theirs = atf.server.recordInsert({
            $id: Now.ID['atf-workspace-list-insert-theirs'],
            table: TABLE,
            fieldValues: {
                traveler: other.user,
                title: 'ATF workspace other request',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Boise',
                departure_date: '2027-05-10',
                return_date: '2027-05-12',
                transportation: 'car_rental',
                rental_car_size: 'compact',
                business_justification: 'Automated workspace test',
            },
        })
        atf.server.impersonate({ $id: Now.ID['atf-workspace-list-imp-mine'], user: mine.user })
        atf.server.recordQuery({
            $id: Now.ID['atf-workspace-list-sees-own'],
            table: TABLE,
            fieldValues: `sys_id=${own.record_id}^EQ`,
            assert: 'records_match_query',
            enforceSecurity: true,
        })
        atf.server.recordQuery({
            $id: Now.ID['atf-workspace-list-hides-theirs'],
            table: TABLE,
            fieldValues: `sys_id=${theirs.record_id}^EQ`,
            assert: 'no_records_match_query',
            enforceSecurity: true,
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-workspace-list-menu'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            function yes(v) { return String(v) === 'true' || String(v) === '1'; }
            var mod = new GlideRecord('sys_app_module');
            mod.addQuery('title', 'Travel Requests');
            mod.addQuery('sys_scope.scope', 'x_2344505_traveler');
            mod.query();
            assertEqual({ name: 'one Travel Requests menu entry', shouldbe: 1, value: mod.getRowCount() });
            if (mod.next()) {
                assertEqual({ name: 'Travel Requests is for the user role', shouldbe: 'x_2344505_traveler.user', value: mod.getValue('roles') });
                assertEqual({ name: 'Travel Requests is active', shouldbe: true, value: yes(mod.getValue('active')) });
            }
            assertEqual({ name: 'traveler lacks the coordinator role', shouldbe: false, value: gs.hasRole('x_2344505_traveler.coordinator') });
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// US1 (FR-003, FR-004, FR-005, FR-007): the workspace's record view, buttons and queue filter are still configured as
// the contract says. ATF cannot render the workspace, so this is a configuration check: it reads the stored records and
// fails if one is removed or changed. It cannot show that the page looks right or that a button works when clicked in
// the workspace; that stays a manual check (T020). State colours (US3) have no test until they exist.
export const workspaceConfigurationTest = Test(
    {
        $id: Now.ID['atf-workspace-configuration'],
        name: 'Coordinator workspace: record view, buttons and queue filter are configured',
        description: 'The workspace record view leaves out passport expiration, business justification and estimated cost; Approve and Reject are workspace buttons; Awaiting decision filters on Submitted',
        failOnServerError: false,
    },
    (atf) => {
        atf.server.runServerSideScript({
            $id: Now.ID['atf-workspace-configuration-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            function yes(v) { return String(v) === 'true' || String(v) === '1'; }
            var TABLE = 'x_2344505_traveler_request';
            function count(table, query) {
                var gr = new GlideRecord(table);
                gr.addEncodedQuery(query);
                gr.query();
                return gr.getRowCount();
            }
            // Record view: the three private fields are absent, and the view is not empty.
            assertEqual({ name: 'one workspace record view', shouldbe: 1, value: count('sys_ui_view', 'name=travelerworkspace') });
            var viewElements = 'sys_ui_section.view.name=travelerworkspace^sys_ui_section.name=' + TABLE;
            var hidden = ['passport_expiration', 'business_justification', 'estimated_cost'];
            for (var h = 0; h < hidden.length; h++) {
                assertEqual({ name: 'view leaves out ' + hidden[h], shouldbe: 0, value: count('sys_ui_element', viewElements + '^element=' + hidden[h]) });
            }
            var shown = ['title', 'state', 'traveler', 'destination_city', 'departure_date'];
            for (var s = 0; s < shown.length; s++) {
                assertEqual({ name: 'view shows ' + shown[s], shouldbe: 1, value: count('sys_ui_element', viewElements + '^element=' + shown[s]) });
            }
            var prop = new GlideRecord('sys_ux_page_property');
            var found = prop.get('f9a1cf3ad78147038c5907a317fd943b');
            assertEqual({ name: 'workspace page property found', shouldbe: true, value: found });
            assertEqual({ name: 'workspace record page uses the view', shouldbe: 'travelerworkspace', value: found ? prop.getValue('value') : '' });
            // Buttons: each action is a configurable-workspace form button, has a form action and one layout item.
            var buttons = [['Approve', 'primary'], ['Reject', 'primary-negative']];
            for (var b = 0; b < buttons.length; b++) {
                var name = buttons[b][0];
                var ui = new GlideRecord('sys_ui_action');
                ui.addQuery('table', TABLE);
                ui.addQuery('name', name);
                ui.query();
                assertEqual({ name: 'one UI action ' + name, shouldbe: 1, value: ui.getRowCount() });
                if (ui.next()) {
                    assertEqual({ name: name + ' is for the configurable workspace', shouldbe: true, value: yes(ui.getValue('format_for_configurable_workspace')) });
                    assertEqual({ name: name + ' is a workspace form button', shouldbe: true, value: yes(ui.getValue('form_button_v2')) });
                }
                var fa = new GlideRecord('sys_ux_form_action');
                fa.addQuery('table', TABLE);
                fa.addQuery('name', name);
                fa.query();
                assertEqual({ name: 'one form action ' + name, shouldbe: 1, value: fa.getRowCount() });
                if (fa.next()) {
                    assertEqual({ name: name + ' form action type', shouldbe: 'ui_action', value: fa.getValue('action_type') });
                    assertEqual({ name: name + ' form action points at its UI action', shouldbe: ui.getUniqueValue(), value: fa.getValue('ui_action') });
                    var item = new GlideRecord('sys_ux_form_action_layout_item');
                    item.addQuery('action', fa.getUniqueValue());
                    item.query();
                    assertEqual({ name: 'one layout item ' + name, shouldbe: 1, value: item.getRowCount() });
                    if (item.next()) {
                        assertEqual({ name: name + ' colour', shouldbe: buttons[b][1], value: item.getValue('color') });
                        assertEqual({ name: name + ' is not in the overflow menu', shouldbe: false, value: yes(item.getValue('overflow')) });
                        assertEqual({ name: name + ' layout item active', shouldbe: true, value: yes(item.getValue('active')) });
                    }
                }
            }
            // Queue: the Awaiting decision list filters on Submitted (the approve test's own filter must match it).
            var list = new GlideRecord('sys_ux_list');
            list.addQuery('table', TABLE);
            list.addQuery('title', 'Awaiting decision');
            list.query();
            assertEqual({ name: 'one Awaiting decision list', shouldbe: 1, value: list.getRowCount() });
            if (list.next()) {
                assertEqual({ name: 'Awaiting decision condition', shouldbe: 'state=submitted^EQ', value: list.getValue('condition') });
            }
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

// US2 (FR-002, scenarios 1 and 2): each list holds the right requests, and "Upcoming approved" puts the nearest
// departure first. The script reads each list's condition from its own record (sys_ux_list), so it tests the lists as
// configured, not a copy. It runs the condition with GlideRecordSecure as a coordinator; that proves the membership and
// that the condition's ORDERBY sorts by departure date. Whether the workspace page honours that order, and the empty
// message on an empty list, are browser checks (T031).
// "late" is created before "early" so creation order cannot pass for departure order.
export const workspaceListsTest = Test(
    {
        $id: Now.ID['atf-workspace-lists'],
        name: 'Coordinator workspace: lists show the right requests in order',
        description: 'Awaiting decision, Upcoming approved (earliest departure first), Rejected and All each hold the right requests',
        failOnServerError: false,
    },
    (atf) => {
        const coord = atf.server.createUser({
            $id: Now.ID['atf-workspace-lists-coord-user'],
            firstName: 'Coordinator',
            lastName: 'Tester',
            roles: [travelerCoordinatorRole],
            impersonate: false,
        })
        const submitter = atf.server.createUser({
            $id: Now.ID['atf-workspace-lists-submitter-user'],
            firstName: 'Submitter',
            lastName: 'Tester',
            roles: [travelerUserRole],
        })
        const late = atf.server.recordInsert({
            $id: Now.ID['atf-workspace-lists-insert-late'],
            table: TABLE,
            fieldValues: {
                traveler: submitter.user,
                title: 'ATF workspace lists late',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Chicago',
                departure_date: '2027-06-20',
                return_date: '2027-06-22',
                transportation: 'car_rental',
                rental_car_size: 'compact',
                business_justification: 'Automated workspace list test',
            },
        })
        const early = atf.server.recordInsert({
            $id: Now.ID['atf-workspace-lists-insert-early'],
            table: TABLE,
            fieldValues: {
                traveler: submitter.user,
                title: 'ATF workspace lists early',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Detroit',
                departure_date: '2027-06-10',
                return_date: '2027-06-12',
                transportation: 'car_rental',
                rental_car_size: 'compact',
                business_justification: 'Automated workspace list test',
            },
        })
        const rejected = atf.server.recordInsert({
            $id: Now.ID['atf-workspace-lists-insert-rejected'],
            table: TABLE,
            fieldValues: {
                traveler: submitter.user,
                title: 'ATF workspace lists rejected',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Omaha',
                departure_date: '2027-06-15',
                return_date: '2027-06-17',
                transportation: 'car_rental',
                rental_car_size: 'compact',
                business_justification: 'Automated workspace list test',
            },
        })
        const waiting = atf.server.recordInsert({
            $id: Now.ID['atf-workspace-lists-insert-waiting'],
            table: TABLE,
            fieldValues: {
                traveler: submitter.user,
                title: 'ATF workspace lists waiting',
                artist: 'ATF Act',
                purpose: 'promo',
                destination_city: 'Tulsa',
                departure_date: '2027-06-25',
                return_date: '2027-06-27',
                transportation: 'car_rental',
                rental_car_size: 'compact',
                business_justification: 'Automated workspace list test',
            },
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-workspace-lists-submit-open-late'],
            table: TABLE,
            recordId: late.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-workspace-lists-submit-click-late'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-workspace-lists-submit-open-early'],
            table: TABLE,
            recordId: early.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-workspace-lists-submit-click-early'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-workspace-lists-submit-open-rejected'],
            table: TABLE,
            recordId: rejected.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-workspace-lists-submit-click-rejected'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-workspace-lists-submit-open-waiting'],
            table: TABLE,
            recordId: waiting.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-workspace-lists-submit-click-waiting'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-submit-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.impersonate({ $id: Now.ID['atf-workspace-lists-imp-coord'], user: coord.user })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-workspace-lists-decide-open-late'],
            table: TABLE,
            recordId: late.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-workspace-lists-decide-click-late'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-approve-action'),
            assert: 'form_submitted_to_server',
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-workspace-lists-decide-open-early'],
            table: TABLE,
            recordId: early.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-workspace-lists-decide-click-early'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-approve-action'),
            assert: 'form_submitted_to_server',
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf-workspace-lists-decide-open-rejected'],
            table: TABLE,
            recordId: rejected.record_id,
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf-workspace-lists-decide-click-rejected'],
            table: TABLE,
            uiAction: Now.ref('sys_ui_action', 'travel-request-reject-action'),
            assert: 'form_submitted_to_server',
        })
        atf.server.runServerSideScript({
            $id: Now.ID['atf-workspace-lists-check'],
            script: `(function(outputs, steps, params, stepResult, assertEqual) {
            var TABLE = 'x_2344505_traveler_request';
            var PREFIX = 'ATF workspace lists ';
            function condition(title) {
                var list = new GlideRecordSecure('sys_ux_list');
                list.addQuery('table', TABLE);
                list.addQuery('title', title);
                list.query();
                return list.next() ? (list.getValue('condition') || '') : null;
            }
            function members(title) {
                var cond = condition(title);
                if (cond === null) { return 'list not found'; }
                var gr = new GlideRecordSecure(TABLE);
                gr.addEncodedQuery('titleSTARTSWITH' + PREFIX + (cond ? '^' + cond : ''));
                gr.query();
                var names = [];
                while (gr.next()) { names.push(gr.getValue('title').substring(PREFIX.length)); }
                return names.join(',');
            }
            assertEqual({ name: 'Awaiting decision', shouldbe: 'waiting', value: members('Awaiting decision') });
            assertEqual({ name: 'Upcoming approved, earliest departure first', shouldbe: 'early,late', value: members('Upcoming approved') });
            assertEqual({ name: 'Rejected', shouldbe: 'rejected', value: members('Rejected') });
            assertEqual({ name: 'All', shouldbe: 'early,late,rejected,waiting', value: members('All').split(',').sort().join(',') });
        })(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)
