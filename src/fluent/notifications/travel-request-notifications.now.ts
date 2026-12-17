import { EmailNotification, Record } from '@servicenow/sdk/core'
import { tourCoordinatorsGroup } from '../groups/tour-coordinators.now'

// Traveler email notifications (specs/003-email-notifications/contracts/notifications.md).
// Subjects are fixed text. Bodies may show title, act, traveler name, destination, dates and state, and never
// passport, visa, justification or cost (spec FR-008, FR-009). The link comes from the mail script.

export const travelerNotificationCategory = Record({
    $id: Now.ID['notification-category-traveler'],
    table: 'sys_notification_category',
    data: {
        name: 'Traveler',
        short_description: 'Travel request emails from the Traveler app',
    },
})

export const requestLinkMailScript = Record({
    $id: Now.ID['mail-script-request-link'],
    table: 'sys_script_email',
    data: {
        name: 'traveler_request_link',
        new_lines_to_html: false,
        script: Now.include('./request-link.mail.js'),
    },
})

export const needsReviewNotification = EmailNotification({
    $id: Now.ID['notification-needs-review'],
    table: 'x_2344505_traveler_request',
    name: 'Traveler: Needs review',
    description: 'Tells the coordinators a request was submitted or resubmitted',
    category: travelerNotificationCategory,
    mandatory: true,
    triggerConditions: {
        generationType: 'engine',
        onRecordUpdate: true,
        condition: 'stateCHANGESTOsubmitted^EQ',
    },
    recipientDetails: {
        recipientGroups: [tourCoordinatorsGroup],
        sendToCreator: true,
    },
    emailContent: {
        contentType: 'text/html',
        subject: 'A travel request needs your review',
        messageHtml: `<p>A travel request needs your review.</p>
<p>Title: \${title}<br/>Act: \${artist}<br/>Traveler: \${traveler.name}<br/>Destination: \${destination_city}<br/>Departure: \${departure_date}<br/>Return: \${return_date}<br/>State: \${state}</p>
\${mail_script:traveler_request_link}`,
        forceDelivery: true,
    },
})

export const tripReminderNotification = EmailNotification({
    $id: Now.ID['notification-trip-reminder'],
    table: 'x_2344505_traveler_request',
    name: 'Traveler: Trip reminder',
    description: 'Reminds the traveler of an approved trip before departure',
    category: travelerNotificationCategory,
    mandatory: false,
    triggerConditions: {
        generationType: 'event',
        eventName: 'x_2344505_traveler.trip.reminder',
    },
    recipientDetails: {
        recipientFields: ['traveler'],
        sendToCreator: true,
    },
    emailContent: {
        contentType: 'text/html',
        subject: 'Reminder: your trip is coming up',
        messageHtml: `<p>Your trip is coming up.</p>
<p>Title: \${title}<br/>Act: \${artist}<br/>Traveler: \${traveler.name}<br/>Destination: \${destination_city}<br/>Departure: \${departure_date}<br/>Return: \${return_date}<br/>State: \${state}</p>
\${mail_script:traveler_request_link}`,
    },
})

export const approvedNotification = EmailNotification({
    $id: Now.ID['notification-approved'],
    table: 'x_2344505_traveler_request',
    name: 'Traveler: Approved',
    description: 'Tells the submitter and the traveler a request was approved',
    category: travelerNotificationCategory,
    mandatory: false,
    triggerConditions: {
        generationType: 'engine',
        onRecordUpdate: true,
        condition: 'stateCHANGESTOapproved^EQ',
    },
    recipientDetails: {
        recipientFields: ['submitted_by', 'traveler'],
        sendToCreator: true,
    },
    emailContent: {
        contentType: 'text/html',
        subject: 'A travel request was approved',
        messageHtml: `<p>A travel request was approved.</p>
<p>Title: \${title}<br/>Act: \${artist}<br/>Traveler: \${traveler.name}<br/>Destination: \${destination_city}<br/>Departure: \${departure_date}<br/>Return: \${return_date}<br/>State: \${state}</p>
\${mail_script:traveler_request_link}`,
    },
})

export const rejectedNotification = EmailNotification({
    $id: Now.ID['notification-rejected'],
    table: 'x_2344505_traveler_request',
    name: 'Traveler: Rejected',
    description: 'Tells the submitter and the traveler a request was rejected',
    category: travelerNotificationCategory,
    mandatory: false,
    triggerConditions: {
        generationType: 'engine',
        onRecordUpdate: true,
        condition: 'stateCHANGESTOrejected^EQ',
    },
    recipientDetails: {
        recipientFields: ['submitted_by', 'traveler'],
        sendToCreator: true,
    },
    emailContent: {
        contentType: 'text/html',
        subject: 'A travel request was rejected',
        messageHtml: `<p>A travel request was rejected.</p>
<p>The person who submitted the request can fix and resubmit it.</p>
<p>Title: \${title}<br/>Act: \${artist}<br/>Traveler: \${traveler.name}<br/>Destination: \${destination_city}<br/>Departure: \${departure_date}<br/>Return: \${return_date}<br/>State: \${state}</p>
\${mail_script:traveler_request_link}`,
    },
})

export const stillWaitingNotification = EmailNotification({
    $id: Now.ID['notification-still-waiting'],
    table: 'x_2344505_traveler_request',
    name: 'Traveler: Still waiting',
    description: 'Warns the coordinators a submitted request is close to departure and undecided',
    category: travelerNotificationCategory,
    mandatory: true,
    triggerConditions: {
        generationType: 'event',
        eventName: 'x_2344505_traveler.review.overdue',
    },
    recipientDetails: {
        recipientGroups: [tourCoordinatorsGroup],
        sendToCreator: true,
    },
    emailContent: {
        contentType: 'text/html',
        subject: 'A travel request is still waiting for a decision',
        messageHtml: `<p>A travel request is still waiting for a decision, and departure is close.</p>
<p>Title: \${title}<br/>Act: \${artist}<br/>Traveler: \${traveler.name}<br/>Destination: \${destination_city}<br/>Departure: \${departure_date}<br/>Return: \${return_date}<br/>State: \${state}</p>
\${mail_script:traveler_request_link}`,
        forceDelivery: true,
    },
})
