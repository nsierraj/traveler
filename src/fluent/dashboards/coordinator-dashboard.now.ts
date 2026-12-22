import { Dashboard } from '@servicenow/sdk/core'
import { coordinatorWorkspace } from '../workspaces/traveler-coordinator/workspace.now'

// Tour Travel Coordinator Dashboard (spec User Story 1; contracts/dashboard.md). Read-only: it never changes a
// request, and it shows no passport value, justification or cost (FR-017). The grid is 48 columns wide, so widths and
// x positions are authored in real 48-column units. Lists use a flat list-simple widget with `columns` as ONE
// comma-separated string and a field-qualified ORDERBY (never a bare ORDERBY).
const TABLE = 'x_2344505_traveler_request'

export const coordinatorDashboard = Dashboard({
    $id: Now.ID['coordinator-dashboard'],
    name: 'Tour Travel Coordinator Dashboard',
    description: 'Travel requests awaiting a decision, counts by state, and upcoming trips',
    // Only coordinators (and admins, whose role contains coordinator) can read it. No write or share.
    permissions: [
        {
            $id: Now.ID['coordinator-dashboard-permission'],
            role: Now.ref('sys_user_role', { name: 'x_2344505_traveler.coordinator' }),
            canRead: true,
            canWrite: false,
            canShare: false,
        },
    ],
    // Two homes. The SDK adds a Platform Analytics visibility only when none are listed, and the existing menu link
    // ('Coordinator Dashboard' module) needs it, so it is written out with the id it already has on the instance
    // (an installed record; a new key would delete it and create a duplicate). The workspace one is new.
    visibilities: [
        {
            $id: 'c0a1c3e5e3c7420da9b655dd2aaf9eed',
            experience: '08c73d60537101100834ddeeff7b1287',
        },
        {
            $id: Now.ID['coordinator-dashboard-workspace-visibility'],
            experience: coordinatorWorkspace,
        },
    ],
    tabs: [
        {
            $id: Now.ID['coordinator-dashboard-overview'],
            name: 'Overview',
            widgets: [
                // Top row: five scores. showZero so a state with no requests reads 0, not "No score" (FR-001, FR-007).
                {
                    $id: Now.ID['coordinator-dashboard-w1-draft'],
                    name: 'Draft',
                    component: 'single-score',
                    componentProps: {
                        headerTitle: 'Draft',
                        showHeader: true,
                        showBorder: true,
                        showZero: true,
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: TABLE,
                                filterQuery: 'state=draft',
                                id: 'ds_1',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_1', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                    height: 7,
                    width: 10,
                    position: { x: 0, y: 0 },
                },
                {
                    $id: Now.ID['coordinator-dashboard-w2-awaiting'],
                    name: 'Awaiting decision',
                    component: 'single-score',
                    componentProps: {
                        headerTitle: 'Awaiting decision',
                        showHeader: true,
                        showBorder: true,
                        showZero: true,
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: TABLE,
                                filterQuery: 'state=submitted',
                                id: 'ds_1',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_1', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                    height: 7,
                    width: 10,
                    position: { x: 10, y: 0 },
                },
                {
                    $id: Now.ID['coordinator-dashboard-w3-approved'],
                    name: 'Approved',
                    component: 'single-score',
                    componentProps: {
                        headerTitle: 'Approved',
                        showHeader: true,
                        showBorder: true,
                        showZero: true,
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: TABLE,
                                filterQuery: 'state=approved',
                                id: 'ds_1',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_1', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                    height: 7,
                    width: 10,
                    position: { x: 20, y: 0 },
                },
                {
                    $id: Now.ID['coordinator-dashboard-w4-rejected'],
                    name: 'Rejected',
                    component: 'single-score',
                    componentProps: {
                        headerTitle: 'Rejected',
                        showHeader: true,
                        showBorder: true,
                        showZero: true,
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: TABLE,
                                filterQuery: 'state=rejected',
                                id: 'ds_1',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_1', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                    height: 7,
                    width: 9,
                    position: { x: 30, y: 0 },
                },
                {
                    $id: Now.ID['coordinator-dashboard-w5-international'],
                    name: 'Open international trips',
                    component: 'single-score',
                    componentProps: {
                        headerTitle: 'Open international trips',
                        showHeader: true,
                        showBorder: true,
                        showZero: true,
                        dataSources: [
                            {
                                sourceType: 'table',
                                tableOrViewName: TABLE,
                                filterQuery: 'international=true^stateINdraft,submitted',
                                id: 'ds_1',
                            },
                        ],
                        metrics: [{ dataSource: 'ds_1', aggregateFunction: 'COUNT', axisId: 'primary' }],
                    },
                    height: 7,
                    width: 9,
                    position: { x: 39, y: 0 },
                },
                // W6: requests awaiting a decision, soonest departure first, 10 rows (FR-002). No date filter, so a request
                // that has already departed still shows and isn't forgotten.
                {
                    $id: Now.ID['coordinator-dashboard-w6-awaiting-list'],
                    name: 'Awaiting a decision',
                    // The sys_id of the platform's "List - Simple" component. The name 'list-simple' is stored as plain text and the
                    // dashboard cannot resolve it (lists showed "Unknown error occurred"); the platform's own widgets use this id.
                    component: '2b1c080881e05dc63b917044290b233f',
                    componentProps: {
                        listTitle: 'Awaiting a decision',
                        table: TABLE,
                        query: 'state=submitted^ORDERBYdeparture_date',
                        fixedQuery: '',
                        columns: 'title,artist,traveler,destination_city,departure_date',
                        limit: 10,
                        maxColumns: 5,
                        showBorder: true,
                        // The install did not fill in the list's other keys (the lists showed "Unknown error occurred"),
                        // so they are spelled out, copied from the platform's own list-simple widgets.
                        groupByField: '',
                        highlightContent: { color: '', patterns: [] },
                        highlightedValueConfigId: '',
                        maxCharLimit: 4000,
                        overrideWordWrapUserPref: false,
                        wordWrap: false,
                        refreshRequested: '',
                        noDebounce: '',
                        hideColumnFiltering: true,
                        hideColumnGrouping: false,
                        hideColumnReorder: false,
                        hideColumnResizing: false,
                        hideColumnSorting: false,
                        hideDotwalk: false,
                        hideEmptyStateImage: false,
                        hideHeader: false,
                        hideHighlightContent: false,
                        hideHighlightedValues: false,
                        hideInlineEditing: true,
                        hideLastRefreshedText: false,
                        hideLinks: false,
                        hidePersonalization: true,
                        hideRefreshButton: false,
                        hideRowSelector: true,
                        hideTitle: false,
                        hideTitleRowCount: false,
                        hideViewAll: false,
                    },
                    height: 22,
                    width: 48,
                    position: { x: 0, y: 7 },
                },
                // W7: approved trips departing today through the next 90 days, soonest first (FR-003).
                {
                    $id: Now.ID['coordinator-dashboard-w7-upcoming'],
                    name: 'Departing in the next 90 days',
                    // The sys_id of the platform's "List - Simple" component. The name 'list-simple' is stored as plain text and the
                    // dashboard cannot resolve it (lists showed "Unknown error occurred"); the platform's own widgets use this id.
                    component: '2b1c080881e05dc63b917044290b233f',
                    componentProps: {
                        listTitle: 'Departing in the next 90 days',
                        table: TABLE,
                        query: 'state=approved^departure_date>=javascript:gs.beginningOfToday()^departure_date<=javascript:gs.daysAgoEnd(-90)^ORDERBYdeparture_date',
                        fixedQuery: '',
                        columns: 'title,artist,traveler,destination_city,departure_date',
                        limit: 10,
                        maxColumns: 5,
                        showBorder: true,
                        // The install did not fill in the list's other keys (the lists showed "Unknown error occurred"),
                        // so they are spelled out, copied from the platform's own list-simple widgets.
                        groupByField: '',
                        highlightContent: { color: '', patterns: [] },
                        highlightedValueConfigId: '',
                        maxCharLimit: 4000,
                        overrideWordWrapUserPref: false,
                        wordWrap: false,
                        refreshRequested: '',
                        noDebounce: '',
                        hideColumnFiltering: true,
                        hideColumnGrouping: false,
                        hideColumnReorder: false,
                        hideColumnResizing: false,
                        hideColumnSorting: false,
                        hideDotwalk: false,
                        hideEmptyStateImage: false,
                        hideHeader: false,
                        hideHighlightContent: false,
                        hideHighlightedValues: false,
                        hideInlineEditing: true,
                        hideLastRefreshedText: false,
                        hideLinks: false,
                        hidePersonalization: true,
                        hideRefreshButton: false,
                        hideRowSelector: true,
                        hideTitle: false,
                        hideTitleRowCount: false,
                        hideViewAll: false,
                    },
                    height: 22,
                    width: 48,
                    position: { x: 0, y: 29 },
                },
            ],
        },
    ],
})
