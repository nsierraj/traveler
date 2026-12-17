import { TestSuite } from '@servicenow/sdk/core'
import { transportationFieldsTest, internationalFieldsTest, tourFieldsTest, newRequestDefaultsTest, ownRequestsOnlyListTest } from './form-behavior.now'
import { createdRequestDefaultsTest, submitDraftTest, invalidSubmitRefusedTest, coordinatorApprovesTest, rejectAndResubmitTest, draftCannotBeDecidedTest, selfApprovalRefusedTest, submitSomeoneElsesDraftRefusedTest, createdAsApprovedSavesAsDraftTest, auditHistoryTest } from './lifecycle.now'
import { validationRulesRefuseTest, validationEdgeCasesAcceptedTest, dataPoliciesRefuseTest, clearingTest } from './validation.now'
import { crossUserVisibilityTest, travelerReadOnlyTest, submitterEditsDraftTest, submitterBlockedWhenSubmittedTest, submitterBlockedWhenApprovedTest, submitterEditsRejectedTest, noRoleUserTest, coordinatorReadsAllTest, adminFullAccessTest, spoofedSubmitterTest, ownershipFieldsLockedTest, travelerWithoutRoleTest } from './access-control.now'
import { orderValidCarRentalTest, orderWithCostTest, refusedOrderCreatesNothingTest, roleHolderSeesItemTest, noRoleCannotSeeItemTest, orderFlightTest, orderPersonalVehicleTest, orderTourLegTest, orderInternationalTest, orderForSomeoneElseTest, orderStaleValueTest, refusedFlightNoClassTest, refusedTourNoTourNameTest, refusedInternationalNoPassportTest, refusedNegativeMileageTest, refusedPassportTooEarlyTest, refusedShowDateOutsideTripTest, createdRequestPrivacyTest, coordinatorApprovesCatalogRequestTest } from './catalog-item.now'
import { dashboardReadableByRoleTest, dashboardDataTest, openAwaitingRequestTest } from './dashboard.now'
import { notifyTeamMemberTest, notifyCatalogOrderTest, notifyReminderEventTest, notifyDailyChecksRunTest, notifyApprovedTest, notifyRejectedTest, notifySelfTravelTest, notifyNoAddressTest, notifyResubmitTest, notifyJoinTeamTest, notifyLeaveTeamTest, notifyReminderTest, notifyReminderMovedTest } from './notifications.now'

// "Traveler Regression": every ATF test for this app, grouped by area (features 001 to 003). Run it from the
// instance UI with the Client Test Runner open (needs `sn_atf.runner.enabled`); the CI command additionally needs
// `sn_atf.schedule.enabled`. Running needs a deploy, which needs project-owner approval.
export const travelerRegressionSuite = TestSuite({
    $id: Now.ID['traveler-regression-suite'],
    name: 'Traveler Regression',
    description: 'Access control, lifecycle, validation, form behavior, catalog item, dashboard and email notification tests for Travel Requests',
    tests: [
        transportationFieldsTest,
        internationalFieldsTest,
        tourFieldsTest,
        newRequestDefaultsTest,
        ownRequestsOnlyListTest,
        createdRequestDefaultsTest,
        submitDraftTest,
        invalidSubmitRefusedTest,
        coordinatorApprovesTest,
        rejectAndResubmitTest,
        draftCannotBeDecidedTest,
        selfApprovalRefusedTest,
        submitSomeoneElsesDraftRefusedTest,
        createdAsApprovedSavesAsDraftTest,
        auditHistoryTest,
        validationRulesRefuseTest,
        validationEdgeCasesAcceptedTest,
        dataPoliciesRefuseTest,
        clearingTest,
        crossUserVisibilityTest,
        travelerReadOnlyTest,
        submitterEditsDraftTest,
        submitterBlockedWhenSubmittedTest,
        submitterBlockedWhenApprovedTest,
        submitterEditsRejectedTest,
        noRoleUserTest,
        coordinatorReadsAllTest,
        adminFullAccessTest,
        spoofedSubmitterTest,
        ownershipFieldsLockedTest,
        travelerWithoutRoleTest,
        orderValidCarRentalTest,
        orderWithCostTest,
        refusedOrderCreatesNothingTest,
        roleHolderSeesItemTest,
        noRoleCannotSeeItemTest,
        orderFlightTest,
        orderPersonalVehicleTest,
        orderTourLegTest,
        orderInternationalTest,
        orderForSomeoneElseTest,
        orderStaleValueTest,
        refusedFlightNoClassTest,
        refusedTourNoTourNameTest,
        refusedInternationalNoPassportTest,
        refusedNegativeMileageTest,
        refusedPassportTooEarlyTest,
        refusedShowDateOutsideTripTest,
        createdRequestPrivacyTest,
        coordinatorApprovesCatalogRequestTest,
        dashboardReadableByRoleTest,
        dashboardDataTest,
        openAwaitingRequestTest,
        notifyTeamMemberTest,
        notifyCatalogOrderTest,
        notifyReminderEventTest,
        notifyDailyChecksRunTest,
        notifyApprovedTest,
        notifyRejectedTest,
        notifySelfTravelTest,
        notifyNoAddressTest,
        notifyResubmitTest,
        notifyJoinTeamTest,
        notifyLeaveTeamTest,
        notifyReminderTest,
        notifyReminderMovedTest,
    ],
})

// "Traveler Email Notifications": only the feature 003 email tests, for a quicker run while working on emails.
// The same tests stay in "Traveler Regression". These send real email when outbound email is on.
export const travelerEmailSuite = TestSuite({
    $id: Now.ID['traveler-email-suite'],
    name: 'Traveler Email Notifications',
    description: 'Email notification tests only: recipients, content, links and triggers',
    tests: [
        notifyTeamMemberTest,
        notifyCatalogOrderTest,
        notifyReminderEventTest,
        notifyDailyChecksRunTest,
        notifyApprovedTest,
        notifyRejectedTest,
        notifySelfTravelTest,
        notifyNoAddressTest,
        notifyResubmitTest,
        notifyJoinTeamTest,
        notifyLeaveTeamTest,
        notifyReminderTest,
        notifyReminderMovedTest,
    ],
})
