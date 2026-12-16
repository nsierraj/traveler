import { ScriptInclude } from '@servicenow/sdk/core'

export const travelerDailyChecks = ScriptInclude({
    $id: Now.ID['script-include-daily-checks'],
    name: 'TravelerDailyChecks',
    description: 'Lets ATF run the daily reminder and escalation checks with a fixed date',
    script: Now.include('./daily-checks.js'),
    clientCallable: false,
    accessibleFrom: 'package_private',
})
