import { ScheduledScript } from '@servicenow/sdk/core'
import { runScheduledDailyChecks } from '../../server/notifications/daily-checks'

export const dailyTravelRequestChecks = ScheduledScript({
    $id: Now.ID['scheduled-daily-travel-request-checks'],
    name: 'Traveler: Daily travel request checks',
    active: true,
    frequency: 'daily',
    executionTime: { hours: 6, minutes: 0, seconds: 0 },
    timeZone: 'floating',
    script: runScheduledDailyChecks,
})
