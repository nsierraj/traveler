import { gs, GlideRecord } from '@servicenow/glide'

// "Set defaults on insert" (before insert). Overwrites any supplied value so ownership and the
// lifecycle can't be forged through REST or import:
//   - submitted_by = the signed-in user (research.md R10; data-model.md Travel Request.submitted_by)
//   - state        = draft (FR-004; data-model.md Travel Request.state)
export function setInsertDefaults(current: GlideRecord<'x_2344505_traveler_request'>) {
    current.setValue('submitted_by', gs.getUserID())
    current.setValue('state', 'draft')
}
