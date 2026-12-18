// Lets ATF run the daily checks with a fixed date (specs/003-email-notifications/research.md R3). Only ATF uses it.
// The require path is the one the build writes into this app's business rules. It includes the app version,
// so a version bump in package.json means updating it here.
var TravelerDailyChecks = Class.create()
TravelerDailyChecks.prototype = {
    initialize: function () {},

    run: function (today) {
        require('x_2344505_traveler/traveler/0.0.1/src/server/notifications/daily-checks.ts').runDailyChecks(today)
    },

    type: 'TravelerDailyChecks',
}
