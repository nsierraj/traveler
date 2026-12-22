import { Record } from '@servicenow/sdk/core'
import { approveAction, rejectAction } from './travel-request-actions.now'

// Links the Approve and Reject UI actions to the workspace record page (feature 004, research R2). The SDK guide says a
// workspace button is not shown until a `sys_ux_form_action` and a `sys_ux_form_action_layout_item` exist for it, and
// none existed on the instance for this table. Business rules do not run when a package installs, so `specificity`
// is set here: the platform's rule sets it to 10 times the number of tables in the hierarchy, which is 1 for this table.
// Not proven until a deploy: the platform also has per-workspace layouts (`sys_ux_form_action_layout`), which the SDK
// workspace does not create. If the buttons do not appear, that is the first thing to check.
const TABLE = 'x_2344505_traveler_request'

export const approveFormAction = Record({
    $id: Now.ID['approve-workspace-form-action'],
    table: 'sys_ux_form_action',
    data: {
        name: 'Approve',
        table: TABLE,
        ui_action: approveAction,
        action_type: 'ui_action',
        active: true,
        specificity: 10,
    },
})

export const rejectFormAction = Record({
    $id: Now.ID['reject-workspace-form-action'],
    table: 'sys_ux_form_action',
    data: {
        name: 'Reject',
        table: TABLE,
        ui_action: rejectAction,
        action_type: 'ui_action',
        active: true,
        specificity: 10,
    },
})

// Colours follow the guide's mapping: primary stays 'primary', destructive becomes 'primary-negative'.
export const approveLayoutItem = Record({
    $id: Now.ID['approve-workspace-layout-item'],
    table: 'sys_ux_form_action_layout_item',
    data: {
        name: 'Approve',
        label: 'Approve',
        table: TABLE,
        color: 'primary',
        overflow: false,
        order: 200,
        active: true,
        item_type: 'action',
        action: approveFormAction,
    },
})

export const rejectLayoutItem = Record({
    $id: Now.ID['reject-workspace-layout-item'],
    table: 'sys_ux_form_action_layout_item',
    data: {
        name: 'Reject',
        label: 'Reject',
        table: TABLE,
        color: 'primary-negative',
        overflow: false,
        order: 300,
        active: true,
        item_type: 'action',
        action: rejectFormAction,
    },
})
