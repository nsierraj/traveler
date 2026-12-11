import { BusinessRule } from '@servicenow/sdk/core'
import { setInsertDefaults } from '../../server/travel-request/set-insert-defaults'
import { assignModel } from '../../server/state-model/assign-model'
import { enforceTransition } from '../../server/state-model/enforce-transition'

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
