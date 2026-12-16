import { BusinessRule } from '@servicenow/sdk/core'
import { setInsertDefaults } from '../../server/travel-request/set-insert-defaults'
import { assignModel } from '../../server/state-model/assign-model'
import { enforceTransition } from '../../server/state-model/enforce-transition'
import { clearInapplicableFields } from '../../server/travel-request/clear-inapplicable-fields'
import { validateTravelRequest } from '../../server/travel-request/validate-travel-request'
import { resetMarkers } from '../../server/notifications/reset-markers'

const TABLE = 'x_2344505_traveler_request'

// Insert: ownership and lifecycle defaults, then the state-model link (order 50, 60).
export const setDefaultsOnInsert = BusinessRule({
    $id: Now.ID['travel-request-set-insert-defaults'],
    name: 'Travel Request: Set defaults on insert',
    table: TABLE,
    when: 'before',
    action: ['insert'],
    order: 50,
    script: setInsertDefaults,
    description: 'Sets submitted_by to the current user and state to draft, overwriting supplied values',
})

export const assignStateModel = BusinessRule({
    $id: Now.ID['travel-request-assign-state-model'],
    name: 'Travel Request: Assign state model',
    table: TABLE,
    when: 'before',
    action: ['insert'],
    order: 60,
    script: assignModel,
    description: 'Links new requests to the Travel Request Lifecycle state model',
})

// Update: enforce the state model whenever state changes (runs first, order 50).
export const enforceStateTransitions = BusinessRule({
    $id: Now.ID['travel-request-enforce-transitions'],
    name: 'Travel Request: Check state transition',
    table: TABLE,
    when: 'before',
    action: ['update'],
    filterCondition: 'stateVALCHANGES^EQ',
    order: 50,
    script: enforceTransition,
    description: 'Blocks state changes the Travel Request Lifecycle state model does not allow',
})

// Update: each submission starts the reminder and escalation markers again (order 70).
export const resetNotificationMarkers = BusinessRule({
    $id: Now.ID['travel-request-reset-notification-markers'],
    name: 'Travel Request: Reset notification markers',
    table: TABLE,
    when: 'before',
    action: ['update'],
    filterCondition: 'stateCHANGESTOsubmitted^EQ',
    order: 70,
    script: resetMarkers,
    description: 'Clears the reminder and escalation markers when a request is submitted or resubmitted',
})

// Insert and update: blank inapplicable values first (order 100), then validate (order 200) so the
// checks only ever see clean data (research.md R9).
export const clearInapplicable = BusinessRule({
    $id: Now.ID['travel-request-clear-inapplicable'],
    name: 'Travel Request: Clear inapplicable fields',
    table: TABLE,
    when: 'before',
    action: ['insert', 'update'],
    order: 100,
    script: clearInapplicableFields,
    description: 'Clears detail, passport/visa and tour fields that do not apply to the chosen options',
})

export const validateRequest = BusinessRule({
    $id: Now.ID['travel-request-validate'],
    name: 'Travel Request: Validate',
    table: TABLE,
    when: 'before',
    action: ['insert', 'update'],
    order: 200,
    script: validateTravelRequest,
    description: 'Refuses saves that break the date, show-date, mileage or passport rules',
})
