import { gs, GlideRecord } from '@servicenow/glide'

// "Reject" form button (submitted -> rejected). Sets the state and saves; the state model's transition
// condition decides who may reject (contracts/lifecycle.md).
export function rejectRequest(current: GlideRecord<'x_2344505_traveler_request'>) {
    current.setValue('state', 'rejected')
    if (current.update()) {
        gs.addInfoMessage('Travel request rejected.')
    }
}
