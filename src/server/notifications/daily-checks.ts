import { gs, GlideDateTime, GlideRecord } from '@servicenow/glide'

// Daily reminder and escalation checks (specs/003-email-notifications/contracts/daily-checks.md).
// `today` is a yyyy-MM-dd calendar date in the instance time zone. It is passed in so tests can fix it.
const TABLE = 'x_2344505_traveler_request'
const REMINDER_DAYS_BEFORE = 3
const ESCALATE_DAYS_BEFORE = 7

export function runDailyChecks(today: string) {
    sendTripReminders(today)
    escalateUndecided(today)
}

export function runScheduledDailyChecks() {
    runDailyChecks(new GlideDateTime().getLocalDate().getByFormat('yyyy-MM-dd'))
}

// Calendar arithmetic on a date string. It starts at noon so no time zone offset can move it to another day.
function addDays(date: string, days: number) {
    const day = new GlideDateTime(`${date} 12:00:00`)
    day.addDaysUTC(days)
    return day.getDate().getByFormat('yyyy-MM-dd')
}

// One reminder for each departure date of an approved trip. The marker is saved first, and the event is queued
// only if that works, so a refused save can't repeat the email every day.
function sendTripReminders(today: string) {
    const departure = addDays(today, REMINDER_DAYS_BEFORE)
    const request = new GlideRecord(TABLE)
    request.addQuery('state', 'approved')
    request.addQuery('departure_date', departure)
    request.query()
    while (request.next()) {
        // Logs name the record only, never its values (FR-012).
        try {
            if (request.getValue('reminder_sent_for') === departure) continue
            request.setValue('reminder_sent_for', departure)
            request.update()
            // Read it back: a business rule can refuse the save.
            const saved = new GlideRecord(TABLE)
            if (!saved.get(request.getUniqueValue()) || saved.getValue('reminder_sent_for') !== departure) {
                gs.error(`Travel Request ${request.getUniqueValue()}: the trip reminder marker was not saved`)
                continue
            }
            gs.eventQueue('x_2344505_traveler.trip.reminder', request)
        } catch (e) {
            gs.error(`Travel Request ${request.getUniqueValue()}: the trip reminder failed: ${e}`)
        }
    }
}

// One warning for each submission still undecided close to departure. Past departures are left alone. The
// marker is cleared when the request is submitted again (reset-markers.ts).
function escalateUndecided(today: string) {
    const request = new GlideRecord(TABLE)
    request.addQuery('state', 'submitted')
    request.addQuery('departure_date', '>=', today)
    request.addQuery('departure_date', '<=', addDays(today, ESCALATE_DAYS_BEFORE))
    request.query()
    while (request.next()) {
        try {
            // Checked here, not in the query: a request older than the column may hold no value at all.
            if (isTrue(request.getValue('escalation_sent'))) continue
            request.setValue('escalation_sent', true)
            request.update()
            const saved = new GlideRecord(TABLE)
            if (!saved.get(request.getUniqueValue()) || !isTrue(saved.getValue('escalation_sent'))) {
                gs.error(`Travel Request ${request.getUniqueValue()}: the escalation marker was not saved`)
                continue
            }
            gs.eventQueue('x_2344505_traveler.review.overdue', request)
        } catch (e) {
            gs.error(`Travel Request ${request.getUniqueValue()}: the escalation failed: ${e}`)
        }
    }
}

function isTrue(value: string | null) {
    return value === '1' || value === 'true'
}
