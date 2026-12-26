import { Record } from '@servicenow/sdk/core'

// Request state colours (FR-006, FR-007; contracts/workspace.md "Colours"): Draft grey, Submitted blue, Approved
// green, Rejected red. The state name is always shown with the colour, so colour is never the only cue.
// research.md R1: `sys_choice` has no colour column on this instance, so two platform mechanisms are used:
// - a highlighted value, which colours the state in workspace lists and the workspace record page. Its colours are
//   the platform's named theme colours, so they follow light and dark themes. No workspace is set, as in the
//   platform's own highlighted values, so it applies wherever the table is shown in a workspace.
// - field styles for the classic list (and possibly the classic form: the SDK guide says choice fields are not
//   coloured on forms but read-only fields are, and state is both; see decisions.md). `themed_style` uses the
//   `--now-color_alert--<status>-2` design tokens, the mid shade the instance's light and dark themes both define,
//   so the Polaris dot stays visible on either background; the RGB fallback is the light theme's value. `style` is
//   the plain fallback for an unthemed UI.
const TABLE = 'x_2344505_traveler_request'

export const stateHighlight = Record({
    $id: Now.ID['state-highlighted-value'],
    table: 'sys_highlighted_value',
    data: {
        table: TABLE,
        field: 'state',
    },
})

export const stateHighlightDraft = Record({
    $id: Now.ID['state-highlight-draft'],
    table: 'sys_highlighted_value_condition',
    data: {
        highlighted_value: stateHighlight,
        conditions: 'state=draft^EQ',
        color: 'gray',
        variant: 'tertiary',
        show_icon: false,
        hide_form_label: false,
        order: 100,
    },
})

export const stateHighlightSubmitted = Record({
    $id: Now.ID['state-highlight-submitted'],
    table: 'sys_highlighted_value_condition',
    data: {
        highlighted_value: stateHighlight,
        conditions: 'state=submitted^EQ',
        color: 'info',
        variant: 'tertiary',
        show_icon: false,
        hide_form_label: false,
        order: 200,
    },
})

export const stateHighlightApproved = Record({
    $id: Now.ID['state-highlight-approved'],
    table: 'sys_highlighted_value_condition',
    data: {
        highlighted_value: stateHighlight,
        conditions: 'state=approved^EQ',
        color: 'positive',
        variant: 'tertiary',
        show_icon: false,
        hide_form_label: false,
        order: 300,
    },
})

export const stateHighlightRejected = Record({
    $id: Now.ID['state-highlight-rejected'],
    table: 'sys_highlighted_value_condition',
    data: {
        highlighted_value: stateHighlight,
        conditions: 'state=rejected^EQ',
        color: 'critical',
        variant: 'tertiary',
        show_icon: false,
        hide_form_label: false,
        order: 400,
    },
})

export const stateStyleDraft = Record({
    $id: Now.ID['state-style-draft'],
    table: 'sys_ui_style',
    data: {
        name: TABLE,
        element: 'state',
        value: 'draft',
        style: 'background-color:LightGray;',
        themed_style: 'background-color: RGB(var(--now-color_alert--low-2, 117,117,129))',
    },
})

export const stateStyleSubmitted = Record({
    $id: Now.ID['state-style-submitted'],
    table: 'sys_ui_style',
    data: {
        name: TABLE,
        element: 'state',
        value: 'submitted',
        style: 'background-color:LightSkyBlue;',
        themed_style: 'background-color: RGB(var(--now-color_alert--info-2, 0,121,204))',
    },
})

export const stateStyleApproved = Record({
    $id: Now.ID['state-style-approved'],
    table: 'sys_ui_style',
    data: {
        name: TABLE,
        element: 'state',
        value: 'approved',
        style: 'background-color:LightGreen;',
        themed_style: 'background-color: RGB(var(--now-color_alert--positive-2, 51,131,11))',
    },
})

export const stateStyleRejected = Record({
    $id: Now.ID['state-style-rejected'],
    table: 'sys_ui_style',
    data: {
        name: TABLE,
        element: 'state',
        value: 'rejected',
        style: 'background-color:LightPink;',
        themed_style: 'background-color: RGB(var(--now-color_alert--critical-2, 228,35,56))',
    },
})
