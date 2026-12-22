import { UiAction } from '@servicenow/sdk/core'
import { travelerUserRole, travelerCoordinatorRole } from '../roles/roles.now'
import { submitRequest } from '../../server/ui-actions/submit'
import { approveRequest } from '../../server/ui-actions/approve'
import { rejectRequest } from '../../server/ui-actions/reject'

const TABLE = 'x_2344505_traveler_request'

// Shown to the submitter (or an app admin) while the request is Draft or Rejected.
// Visibility is a convenience only: the State Model enforces who may submit.
export const submitAction = UiAction({
    $id: Now.ID['travel-request-submit-action'],
    name: 'Submit',
    table: TABLE,
    actionName: 'submit_travel_request',
    active: true,
    showUpdate: true,
    showInsert: false,
    form: { showButton: true, style: 'primary' },
    roles: [travelerUserRole],
    order: 100,
    condition: `(current.state == 'draft' || current.state == 'rejected') && (current.submitted_by == gs.getUserID() || gs.hasRole('x_2344505_traveler.admin'))`,
    hint: 'Submit this travel request for review',
    script: submitRequest,
})

// Shown to coordinators (and admins, whose role contains coordinator) while the request is Submitted.
// Coordinators have no record write ACL: these buttons are how they act. If a button-click test shows
// they don't appear on the read-only form, use the research.md R7 fallback.
export const approveAction = UiAction({
    $id: Now.ID['travel-request-approve-action'],
    name: 'Approve',
    table: TABLE,
    actionName: 'approve_travel_request',
    active: true,
    showUpdate: true,
    showInsert: false,
    form: { showButton: true, style: 'primary' },
    roles: [travelerCoordinatorRole],
    order: 200,
    condition: `current.state == 'submitted'`,
    hint: 'Approve this travel request',
    // Workspace button (feature 004). A coordinator workspace shows the button only with these flags and the two
    // linking records in travel-request-workspace-actions.now.ts. The script is the same server script.
    workspace: { isConfigurableWorkspace: true, showFormButtonV2: true },
    script: approveRequest,
})

export const rejectAction = UiAction({
    $id: Now.ID['travel-request-reject-action'],
    name: 'Reject',
    table: TABLE,
    actionName: 'reject_travel_request',
    active: true,
    showUpdate: true,
    showInsert: false,
    form: { showButton: true, style: 'destructive' },
    roles: [travelerCoordinatorRole],
    order: 300,
    condition: `current.state == 'submitted'`,
    hint: 'Reject this travel request so the submitter can fix and resubmit it',
    // Workspace button (feature 004). A coordinator workspace shows the button only with these flags and the two
    // linking records in travel-request-workspace-actions.now.ts. The script is the same server script.
    workspace: { isConfigurableWorkspace: true, showFormButtonV2: true },
    script: rejectRequest,
})
