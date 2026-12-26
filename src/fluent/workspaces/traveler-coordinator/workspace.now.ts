import { Acl, Workspace } from '@servicenow/sdk/core'
import { travelerCoordinatorRole } from '../../roles/roles.now'
import { coordinatorListConfig } from './list-menu.now'

// Coordinator workspace (specs/004-coordinator-workspace/contracts/workspace.md).
// Opens at /now/traveler-coordinator/home. The coordinator dashboard becomes its home page in User Story 1.
export const coordinatorWorkspace = Workspace({
    $id: Now.ID['coordinator-workspace'],
    title: 'Traveler',
    path: 'traveler-coordinator',
    landingPath: 'home',
    tables: ['x_2344505_traveler_request'],
    listConfig: coordinatorListConfig,
    // The SDK writes the record page's view as 'workspace-<id>', but its own check rejects a hyphen in a view name, so
    // no view with that name can be defined (feature 004, FR-008). This replaces just the value of that generated 'view'
    // property with the alphanumeric name of travel-request-workspace-view.now.ts. The record key is the table plus the
    // sys_id of the 'coordinator-workspace_sys_ux_page_property_view' entry in keys.ts; every other field is restated
    // as the SDK generates it (the override replaces the whole record).
    defaultRecordOverrides: {
        sys_ux_page_property_f9a1cf3ad78147038c5907a317fd943b: {
            name: 'view',
            suffix: 'view',
            description: '',
            route: '',
            page: '46e26f4465f843e0909ac06282b74ac3',
            type: 'string',
            value: 'travelerworkspace',
        },
    },
})

// Only coordinators (and app admins, whose role contains coordinator) can open the workspace (FR-003, research R4).
// `name` must be 'now.<workspace path>.*'. The SDK guide's `table`/`field` form is deprecated for ux_route in 4.14.0.
export const coordinatorWorkspaceRouteAcl = Acl({
    $id: Now.ID['coordinator-workspace-route-read'],
    type: 'ux_route',
    name: 'now.traveler-coordinator.*',
    operation: 'read',
    roles: [travelerCoordinatorRole],
    description: 'Tour coordinators open the coordinator workspace',
})

// The same rule for the vendor-scoped address. On this instance a scoped app's workspace opens under
// /x/<vendor>/<path> (here /x/2344505/traveler-coordinator/home, seen in the browser), and the platform's other
// vendor-scoped workspace has route ACLs under both 'now.<path>.*' and 'x.<vendor>.<path>.*'. 2344505 is this app's
// scope id (x_2344505_traveler). Which name the platform checks for this address is not proven until a test: the
// first ACL alone did not cover it, so a traveler may have been able to open it (see decisions.md).
export const coordinatorWorkspaceScopedRouteAcl = Acl({
    $id: Now.ID['coordinator-workspace-scoped-route-read'],
    type: 'ux_route',
    name: 'x.2344505.traveler-coordinator.*',
    operation: 'read',
    roles: [travelerCoordinatorRole],
    description: 'Tour coordinators open the coordinator workspace at its vendor-scoped address',
})
