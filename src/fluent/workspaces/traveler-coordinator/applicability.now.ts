import { Applicability } from '@servicenow/sdk/core'
import { travelerCoordinatorRole } from '../../roles/roles.now'

// Who sees the workspace lists. The coordinator role alone, without the platform's canvas_user role (research R3).
export const travelerCoordinatorsApplicability = Applicability({
    $id: Now.ID['traveler-coordinators-applicability'],
    name: 'Traveler coordinators',
    description: 'Tour coordinators, and app admins through role containment',
    roles: [travelerCoordinatorRole],
})
