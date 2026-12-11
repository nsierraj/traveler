import { Acl } from '@servicenow/sdk/core'
import { travelerUserRole, travelerCoordinatorRole, travelerAdminRole } from '../roles/roles.now'

// ACL matrix: specs/001-tour-travel-requests/contracts/access-control.md (A1-A8).
// Within one ACL the role AND the script must both pass; a user is granted an operation if ANY
// allow rule for it passes. Coordinators and admins inherit the `user` role through role containment.
const TABLE = 'x_2344505_traveler_request'

// A1: any app user can create a request.
export const travelRequestCreate = Acl({
    $id: Now.ID['travel-request-create'],
    type: 'record',
    table: TABLE,
    operation: 'create',
    roles: [travelerUserRole],
    description: 'Traveler users can create travel requests',
})

// A2: users read only requests they submitted or that name them as Traveler.
export const travelRequestReadOwn = Acl({
    $id: Now.ID['travel-request-read-own'],
    type: 'record',
    table: TABLE,
    operation: 'read',
    roles: [travelerUserRole],
    script: `answer = current.getValue('submitted_by') == gs.getUserID() || current.getValue('traveler') == gs.getUserID();`,
    description: 'Traveler users read requests they submitted or travel on',
})

// A3: coordinators read every request.
export const travelRequestReadAll = Acl({
    $id: Now.ID['travel-request-read-all'],
    type: 'record',
    table: TABLE,
    operation: 'read',
    roles: [travelerCoordinatorRole],
    description: 'Tour coordinators read all travel requests',
})

// A4: submitters edit their own request only while it is Draft or Rejected.
export const travelRequestWriteOwn = Acl({
    $id: Now.ID['travel-request-write-own'],
    type: 'record',
    table: TABLE,
    operation: 'write',
    roles: [travelerUserRole],
    script: `answer = current.getValue('submitted_by') == gs.getUserID() && (current.getValue('state') == 'draft' || current.getValue('state') == 'rejected');`,
    description: 'Submitters edit their own Draft or Rejected requests',
})

// A5: app admins edit any request.
export const travelRequestWriteAdmin = Acl({
    $id: Now.ID['travel-request-write-admin'],
    type: 'record',
    table: TABLE,
    operation: 'write',
    roles: [travelerAdminRole],
    description: 'App admins edit any travel request',
})

// A6: only app admins delete.
export const travelRequestDelete = Acl({
    $id: Now.ID['travel-request-delete'],
    type: 'record',
    table: TABLE,
    operation: 'delete',
    roles: [travelerAdminRole],
    description: 'Only app admins delete travel requests',
})

// A7: ownership can't be reassigned by non-admins (FR-006, research R10).
export const travelRequestSubmittedByWrite = Acl({
    $id: Now.ID['travel-request-submitted-by-write'],
    type: 'record',
    table: TABLE,
    field: 'submitted_by',
    operation: 'write',
    roles: [travelerAdminRole],
    description: 'Only app admins change who submitted a request',
})

// A8: the lifecycle link can't be removed by non-admins (research R6, R10).
export const travelRequestStateModelWrite = Acl({
    $id: Now.ID['travel-request-state-model-write'],
    type: 'record',
    table: TABLE,
    field: 'state_model',
    operation: 'write',
    roles: [travelerAdminRole],
    description: 'Only app admins change the request state model link',
})
