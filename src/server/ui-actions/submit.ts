import { gs, GlideRecord } from '@servicenow/glide'

// "Submit" form button (draft or rejected -> submitted). Sets the state and saves; the state model's
// transition condition decides whether the move is allowed, and the validation rules run on the same
// save, so an invalid request can't be submitted (contracts/lifecycle.md).
export function submitRequest(current: GlideRecord<'x_2344505_traveler_request'>) {
    current.setValue('state', 'submitted')
    if (current.update()) {
        gs.addInfoMessage('Travel request submitted.')
    }
}
