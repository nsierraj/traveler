import { gs, GlideRecord } from '@servicenow/glide'
import { global } from '@servicenow/glide/global'

// "Check state transition" (before update, when state changes). Generic plumbing that asks the
// platform State Model whether the move is allowed. It holds no gate-specific logic: who may do
// what lives in the transition conditions (src/fluent/state-models/conditions/).
// Pattern from `now-sdk explain state-model-guide` ("Enforcing transitions at runtime").
export function enforceTransition(
    current: GlideRecord<'x_2344505_traveler_request'>,
    previous: GlideRecord<'x_2344505_traveler_request'>
) {
    if (!previous) return

    const modelGr = new GlideRecord('sttrm_model')
    modelGr.addQuery('table_name', current.getTableName())
    modelGr.addActiveQuery()
    modelGr.setLimit(1)
    modelGr.query()
    if (!modelGr.next()) return

    const stateField = modelGr.getValue('state_field') as string
    const previousState = previous.getValue(stateField)
    const currentState = current.getValue(stateField)
    if (previousState === currentState) return

    // The generated declaration for the global STTRMModel script include is an empty class, so its methods
    // aren't typed. It's cast through `any` here; the runtime API is documented in `explain state-model-guide`.
    const model = new (global as any).STTRMModel(modelGr)
    const result = model.evaluateTransition(previousState, current)
    if (!result.transition_available) {
        gs.addErrorMessage(
            gs.getMessage("The state model doesn't allow moving this travel request from {0} to {1}.", [
                previous.getDisplayValue(stateField),
                current.getDisplayValue(stateField),
            ])
        )
        current.setAbortAction(true)
    }
}
