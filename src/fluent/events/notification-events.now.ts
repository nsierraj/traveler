import { Record, CrossScopePrivilege } from '@servicenow/sdk/core'

// Events the daily checks queue (src/server/notifications/daily-checks.ts). Each sends one notification.
export const tripReminderEvent = Record({
    $id: Now.ID['event-trip-reminder'],
    table: 'sysevent_register',
    data: {
        suffix: 'trip.reminder',
        event_name: 'x_2344505_traveler.trip.reminder',
        table: 'x_2344505_traveler_request',
        description: 'An approved trip departs soon',
        fired_by: 'Traveler daily travel request checks',
    },
})

export const reviewOverdueEvent = Record({
    $id: Now.ID['event-review-overdue'],
    table: 'sysevent_register',
    data: {
        suffix: 'review.overdue',
        event_name: 'x_2344505_traveler.review.overdue',
        table: 'x_2344505_traveler_request',
        description: 'A submitted request is still undecided close to departure',
        fired_by: 'Traveler daily travel request checks',
    },
})

// The daily checks queue events, which is a platform API outside this scope.
export const queueEventsPrivilege = CrossScopePrivilege({
    $id: Now.ID['privilege-event-management'],
    operation: 'execute',
    status: 'allowed',
    targetName: 'Glide API: event management',
    targetScope: 'global',
    targetType: 'scriptable',
})
