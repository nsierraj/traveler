import { UxListMenuConfig } from '@servicenow/sdk/core'
import { travelerCoordinatorsApplicability } from './applicability.now'

// Lists in the coordinator workspace (contracts/workspace.md "Lists"). Columns are spelled out so a list never falls
// back to a default layout that could show passport expiration, justification or cost (FR-005, FR-008).
// The other three lists (Upcoming approved, Rejected, All) are added in User Story 2.
const TABLE = 'x_2344505_traveler_request'
const COLUMNS = 'title,artist,traveler,destination_city,departure_date,return_date,state'

export const coordinatorListConfig = UxListMenuConfig({
    $id: Now.ID['coordinator-workspace-list-config'],
    name: 'Traveler coordinator lists',
    description: 'Travel request lists for tour coordinators',
    categories: [
        {
            $id: Now.ID['coordinator-workspace-requests-category'],
            title: 'Travel requests',
            order: 100,
            lists: [
                {
                    $id: Now.ID['coordinator-workspace-list-awaiting'],
                    title: 'Awaiting decision',
                    order: 100,
                    table: TABLE,
                    condition: 'state=submitted^EQ',
                    columns: COLUMNS,
                    applicabilities: [
                        {
                            $id: Now.ID['coordinator-workspace-list-awaiting-applicability'],
                            applicability: travelerCoordinatorsApplicability,
                        },
                    ],
                },
            ],
        },
    ],
})
