import { GlideDateTime } from '@servicenow/glide'

// Daily reminder and escalation checks (specs/003-email-notifications/contracts/daily-checks.md).
// `today` is a yyyy-MM-dd calendar date in the instance time zone. It is passed in so tests can fix it.
export function runDailyChecks(today: string) {
    // The reminder and escalation checks are added by user stories 3 and 4.
}

export function runScheduledDailyChecks() {
    runDailyChecks(new GlideDateTime().getLocalDate().getByFormat('yyyy-MM-dd'))
}
