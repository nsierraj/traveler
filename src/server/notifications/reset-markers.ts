import { GlideRecord } from '@servicenow/glide'

// "Reset notification markers" (before update, when state changes to Submitted). A submission or resubmission
// makes the request due again for one reminder and one escalation
// (specs/003-email-notifications/data-model.md).
export function resetMarkers(current: GlideRecord<'x_2344505_traveler_request'>) {
    current.setValue('reminder_sent_for', '')
    current.setValue('escalation_sent', false)
}
