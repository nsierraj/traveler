import { Dashboard } from '@servicenow/sdk/core'

// Tour Travel Coordinator Dashboard (spec User Story 1; contracts/dashboard.md). Read-only: it never changes a
// request. The grid is 48 columns wide, so widths and x positions are authored in real 48-column units.
// This is the skeleton built before the early checkpoint (W2 and W7); the remaining widgets are added in task T017.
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
    tabs: [
        {
            $id: Now.ID['coordinator-dashboard-overview'],
            name: 'Overview',
            widgets: [
                // W2: number of requests awaiting a decision. showZero so an empty state reads 0, not "No score".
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
                    width: 12,
                    position: { x: 0, y: 0 },
                },
                // W7: approved trips departing within the next 90 days, soonest first.
                {
                    $id: Now.ID['coordinator-dashboard-w7-upcoming'],
                    name: 'Departing in the next 90 days',
                    component: 'list-simple',
                    componentProps: {
                        listTitle: 'Departing in the next 90 days',
                        table: TABLE,
                        query: 'state=approved^departure_date>=javascript:gs.beginningOfToday()^departure_date<=javascript:gs.daysAgoEnd(-90)^ORDERBYdeparture_date',
                        fixedQuery: '',
                        columns: 'title,artist,traveler,destination_city,departure_date',
                        limit: 10,
                        maxColumns: 5,
                        showBorder: true,
                    },
                    height: 14,
                    width: 48,
                    position: { x: 0, y: 7 },
                },
            ],
        },
    ],
})
