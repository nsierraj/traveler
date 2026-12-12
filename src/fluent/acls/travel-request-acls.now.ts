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

// ---------------------------------------------------------------------------------------------------
// Field-level (`*`) ACLs. The table-level ACLs above gate the record; without these the platform has no
// rule for the individual fields, so users saw uneditable fields on a new form and coordinators read a
// record with blank values (first ATF run, 2026-12-11). They mirror A1-A5, and the more specific A7/A8
// field ACLs still take precedence for submitted_by and state_model.
// ---------------------------------------------------------------------------------------------------

// Fields on create: any app user can set fields on a new request.
export const travelRequestFieldsCreate = Acl({
    $id: Now.ID['travel-request-fields-create'],
    type: 'record',
    table: TABLE,
    field: '*',
    operation: 'create',
    roles: [travelerUserRole],
    description: 'Traveler users can set fields on a new travel request',
})

// Fields on read: same rule as the record (own for users, everything for coordinators).
export const travelRequestFieldsReadOwn = Acl({
    $id: Now.ID['travel-request-fields-read-own'],
    type: 'record',
    table: TABLE,
    field: '*',
    operation: 'read',
    roles: [travelerUserRole],
    script: `answer = current.getValue('submitted_by') == gs.getUserID() || current.getValue('traveler') == gs.getUserID();`,
    description: 'Traveler users read fields of requests they submitted or travel on',
})

export const travelRequestFieldsReadAll = Acl({
    $id: Now.ID['travel-request-fields-read-all'],
    type: 'record',
    table: TABLE,
    field: '*',
    operation: 'read',
    roles: [travelerCoordinatorRole],
    description: 'Tour coordinators read all fields of all travel requests',
})

// Fields on write: same rule as the record (own Draft/Rejected for users, everything for admins).
export const travelRequestFieldsWriteOwn = Acl({
    $id: Now.ID['travel-request-fields-write-own'],
    type: 'record',
    table: TABLE,
    field: '*',
    operation: 'write',
    roles: [travelerUserRole],
    script: `answer = current.getValue('submitted_by') == gs.getUserID() && (current.getValue('state') == 'draft' || current.getValue('state') == 'rejected');`,
    description: 'Submitters edit fields of their own Draft or Rejected requests',
})

export const travelRequestFieldsWriteAdmin = Acl({
    $id: Now.ID['travel-request-fields-write-admin'],
    type: 'record',
    table: TABLE,
    field: '*',
    operation: 'write',
    roles: [travelerAdminRole],
    description: 'App admins edit all fields of any travel request',
})
