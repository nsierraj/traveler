import { gs, GlideRecord } from '@servicenow/glide'

// "Approve" form button (submitted -> approved). Sets the state and saves; the state model's transition
// condition decides who may approve (contracts/lifecycle.md).
export function approveRequest(current: GlideRecord<'x_2344505_traveler_request'>) {
    current.setValue('state', 'approved')
    if (current.update()) {
        gs.addInfoMessage('Travel request approved.')
    }
}
