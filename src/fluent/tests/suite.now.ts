import { TestSuite } from '@servicenow/sdk/core'
import { transportationFieldsTest, internationalFieldsTest, tourFieldsTest, newRequestDefaultsTest, ownRequestsOnlyListTest } from './form-behavior.now'
import { createdRequestDefaultsTest, submitDraftTest, invalidSubmitRefusedTest, coordinatorApprovesTest, rejectAndResubmitTest, draftCannotBeDecidedTest, selfApprovalRefusedTest, submitSomeoneElsesDraftRefusedTest, createdAsApprovedSavesAsDraftTest, auditHistoryTest } from './lifecycle.now'
import { validationRulesRefuseTest, validationEdgeCasesAcceptedTest, dataPoliciesRefuseTest, clearingTest } from './validation.now'
import { crossUserVisibilityTest, travelerReadOnlyTest, submitterEditsDraftTest, submitterBlockedWhenSubmittedTest, submitterBlockedWhenApprovedTest, submitterEditsRejectedTest, noRoleUserTest, coordinatorReadsAllTest, adminFullAccessTest, spoofedSubmitterTest, ownershipFieldsLockedTest, travelerWithoutRoleTest } from './access-control.now'

// "Traveler Regression": every ATF test for this app, grouped by area. Run it on the instance with
//   npx @servicenow/sdk cicd testsuite run --test-suite-name "Traveler Regression" -o json
// (confirm flags with `cicd testsuite --help`). Running needs a deploy, which needs project-owner approval.
export const travelerRegressionSuite = TestSuite({
    $id: Now.ID['traveler-regression-suite'],
    name: 'Traveler Regression',
    description: 'Access control, lifecycle, validation and form behavior tests for Travel Requests',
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
    ],
})
