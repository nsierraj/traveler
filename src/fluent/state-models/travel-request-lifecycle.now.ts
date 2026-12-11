import { StateModel, CrossScopePrivilege } from '@servicenow/sdk/core'

// Lifecycle for x_2344505_traveler_request: draft -> submitted -> approved | rejected, and
// rejected -> submitted (resubmission). See contracts/lifecycle.md.
// The model is only inert metadata until the enforcement business rule runs it on update
// (src/fluent/business-rules/travel-request-rules.now.ts).
export const travelRequestLifecycle = StateModel({
    $id: Now.ID['travel-request-lifecycle'],
    name: 'Travel Request Lifecycle',
    table: 'x_2344505_traveler_request',
    stateField: 'state',
    states: {
        draft: { $id: Now.ID['travel-request-state-draft'], label: 'Draft', value: 'draft', initial: true },
        submitted: { $id: Now.ID['travel-request-state-submitted'], label: 'Submitted', value: 'submitted' },
        approved: { $id: Now.ID['travel-request-state-approved'], label: 'Approved', value: 'approved' },
        rejected: { $id: Now.ID['travel-request-state-rejected'], label: 'Rejected', value: 'rejected' },
    },
    transitions: [
        {
            $id: Now.ID['travel-request-draft-to-submitted'],
            from: 'draft',
            to: 'submitted',
            conditions: [
                {
                    $id: Now.ID['travel-request-cond-draft-submit'],
                    name: 'Submitter or admin',
                    conditionType: 'Transition Script',
                    conditionScript: Now.include('./conditions/can-submit.js'),
                    description: 'Only the submitter or an app admin can submit a draft',
                    order: 100,
                },
            ],
        },
        {
            $id: Now.ID['travel-request-rejected-to-submitted'],
            from: 'rejected',
            to: 'submitted',
            conditions: [
                {
                    $id: Now.ID['travel-request-cond-resubmit'],
                    name: 'Submitter or admin',
                    conditionType: 'Transition Script',
                    conditionScript: Now.include('./conditions/can-submit.js'),
                    description: 'Only the submitter or an app admin can resubmit a rejected request',
                    order: 100,
                },
            ],
        },
        {
            $id: Now.ID['travel-request-submitted-to-approved'],
            from: 'submitted',
            to: 'approved',
            conditions: [
                {
                    $id: Now.ID['travel-request-cond-approve'],
                    name: 'Coordinator',
                    conditionType: 'Transition Script',
                    conditionScript: Now.include('./conditions/can-decide.js'),
                    description: 'Only a tour coordinator or app admin can approve',
                    order: 100,
                },
            ],
        },
        {
            $id: Now.ID['travel-request-submitted-to-rejected'],
            from: 'submitted',
            to: 'rejected',
            conditions: [
                {
                    $id: Now.ID['travel-request-cond-reject'],
                    name: 'Coordinator',
                    conditionType: 'Transition Script',
                    conditionScript: Now.include('./conditions/can-decide.js'),
                    description: 'Only a tour coordinator or app admin can reject',
                    order: 100,
                },
            ],
        },
    ],
})

// Cross-scope privileges the global STTRMModel script include needs to evaluate transitions
// (state-model-guide "Enforcing transitions at runtime").
// Now.ID keys must be static strings, so each privilege is its own statement.
export const readSttrmModel = CrossScopePrivilege({
    $id: Now.ID['travel-request-read-sttrm-model'],
    operation: 'read',
    status: 'allowed',
    targetName: 'sttrm_model',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

export const readSttrmState = CrossScopePrivilege({
    $id: Now.ID['travel-request-read-sttrm-state'],
    operation: 'read',
    status: 'allowed',
    targetName: 'sttrm_state',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

export const readSttrmTransition = CrossScopePrivilege({
    $id: Now.ID['travel-request-read-sttrm-state-transition'],
    operation: 'read',
    status: 'allowed',
    targetName: 'sttrm_state_transition',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

export const readSttrmCondition = CrossScopePrivilege({
    $id: Now.ID['travel-request-read-sttrm-transition-condition'],
    operation: 'read',
    status: 'allowed',
    targetName: 'sttrm_transition_condition',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

export const executeSttrmModel = CrossScopePrivilege({
    $id: Now.ID['travel-request-execute-sttrmmodel'],
    operation: 'execute',
    status: 'allowed',
    targetName: 'STTRMModel',
    targetScope: 'global',
    targetType: 'sys_script_include',
})
