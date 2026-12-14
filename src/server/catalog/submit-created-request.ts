import { gs, GlideRecord } from '@servicenow/glide'

// Record producer post-insert script (after the Travel Request exists). Moves the new Draft to Submitted as
// the ordering user, so an Employee Center order ends up Submitted (spec Clarification; research.md R8).
// The existing state model decides whether Draft -> Submitted is allowed, and the validation rules run on the
// same save. If the submit step fails, the new Draft is deleted so the order results in one Submitted request or
// none (FR-012). Logs only error text, never personal data.
//
// The producer's script parameters use the SDK's own minimal GlideRecord type, which differs from
// @servicenow/glide's. At runtime `current` is the real GlideRecord, so it is cast once, here.
export function submitCreatedRequest(producer: unknown, current: { isValidRecord(): boolean }) {
    const request = current as unknown as GlideRecord<'x_2344505_traveler_request'>

    // An insert aborted by a business rule leaves nothing to submit. A new GlideRecord usually has its sys_id assigned
    // before the insert, so a non-empty id is not proof the record was saved: re-read it from the database. Calling
    // update() on a record that was never saved could try another insert and show the user a second error.
    const sysId = request.getUniqueValue()
    if (!sysId) return
    const saved = new GlideRecord('x_2344505_traveler_request')
    if (!saved.get(sysId)) {
        returnToOrderForm(producer)
        return
    }

    try {
        request.setValue('state', 'submitted')
        if (request.update()) {
            gs.addInfoMessage('Travel request submitted.')
            return
        }
        discardDraft(sysId)
        returnToOrderForm(producer)
    } catch (e) {
        gs.error(`Tour travel order could not be submitted: ${e}`)
        discardDraft(sysId)
        returnToOrderForm(producer)
    }
}

// The producer redirects to the generated record by default, which shows "Record not found" after a refused order.
// Send the user back to the order form instead (the refusal message is already on the page). The Service Portal /
// Employee Center link is relative so it stays in the portal the user is in. The id is the item's stable sys_id
// (key 'request-tour-travel' in src/fluent/generated/keys.ts). Not provable with ATF; checked by hand (quickstart row 11).
const ORDER_FORM_ID = '28f167cede9247d6b2855fca96866333'
function returnToOrderForm(producer: unknown) {
    const target = producer as { redirect?: string; portal_redirect?: string }
    target.redirect = `com.glideapp.servicecatalog_cat_item_view.do?sysparm_id=${ORDER_FORM_ID}`
    target.portal_redirect = `?id=sc_cat_item&sys_id=${ORDER_FORM_ID}`
}

function discardDraft(sysId: string) {
    const draft = new GlideRecord('x_2344505_traveler_request')
    if (draft.get(sysId)) {
        draft.deleteRecord()
    }
    gs.addErrorMessage('Your travel request could not be submitted, so it was not saved. Please try again.')
}
