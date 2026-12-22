import { UxListMenuConfig } from '@servicenow/sdk/core'
import { travelerCoordinatorsApplicability } from './applicability.now'

// Lists in the coordinator workspace (contracts/workspace.md "Lists"). Columns are spelled out so a list never falls
// back to a default layout that could show passport expiration, justification or cost (FR-005, FR-008).
// Conditions are mirrored in src/fluent/tests/workspace.now.ts; keep the two in step.
// A list has no sort setting of its own, so "Upcoming approved" puts its order in the condition (ORDERBY).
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
                {
                    // Approved, earliest departure first. No departure date means not upcoming (contracts/workspace.md).
                    $id: Now.ID['coordinator-workspace-list-upcoming'],
                    title: 'Upcoming approved',
                    order: 200,
                    table: TABLE,
                    condition: 'state=approved^departure_dateISNOTEMPTY^ORDERBYdeparture_date',
                    columns: COLUMNS,
                    applicabilities: [
                        {
                            $id: Now.ID['coordinator-workspace-list-upcoming-applicability'],
                            applicability: travelerCoordinatorsApplicability,
                        },
                    ],
                },
                {
                    $id: Now.ID['coordinator-workspace-list-rejected'],
                    title: 'Rejected',
                    order: 300,
                    table: TABLE,
                    condition: 'state=rejected^EQ',
                    columns: COLUMNS,
                    applicabilities: [
                        {
                            $id: Now.ID['coordinator-workspace-list-rejected-applicability'],
                            applicability: travelerCoordinatorsApplicability,
                        },
                    ],
                },
                {
                    // Every request the coordinator can already read; the table ACLs decide, not this list.
                    $id: Now.ID['coordinator-workspace-list-all'],
                    title: 'All',
                    order: 400,
                    table: TABLE,
                    condition: '',
                    columns: COLUMNS,
                    applicabilities: [
                        {
                            $id: Now.ID['coordinator-workspace-list-all-applicability'],
                            applicability: travelerCoordinatorsApplicability,
                        },
                    ],
                },
            ],
        },
    ],
})
