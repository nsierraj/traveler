import { GlideRecord } from '@servicenow/glide'

// Record producer pre-insert script (before the Travel Request is created). Per the SDK docs it must not call
// update(), insert() or setAbortAction(), so it only copies the one value the automatic variable mapping can't
// handle: the estimated cost, entered as plain text, into the currency column (research.md R7).
// It deliberately never touches state, submitted_by or state_model: the table's insert rules own those, so a
// forged value can't reach the record (FR-016).
// How a plain amount is stored in the currency column is unverified (verification register V6) and is proved by
// an ATF test.
//
// The producer's script parameters use the SDK's own minimal GlideRecord type (no setValue), which differs from
// @servicenow/glide's. At runtime `current` is the real GlideRecord, so it is cast once, here.
export function prepareOrder(producer: { estimated_cost?: string }, current: { isValidRecord(): boolean }) {
    const amount = (producer.estimated_cost ?? '').toString().trim()
    if (amount !== '') {
        ;(current as unknown as GlideRecord<'x_2344505_traveler_request'>).setValue('estimated_cost', amount)
    }
}
