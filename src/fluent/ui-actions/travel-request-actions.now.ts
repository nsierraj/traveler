import { UiAction } from '@servicenow/sdk/core'
import { travelerUserRole } from '../roles/roles.now'
import { submitRequest } from '../../server/ui-actions/submit'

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
