import { ScriptInclude } from '@servicenow/sdk/core'

export const travelerMailChecks = ScriptInclude({
    $id: Now.ID['script-include-mail-checks'],
    name: 'TravelerMailChecks',
    description: 'ATF support: checks the recipients, subjects and bodies of the emails for a request',
    script: Now.include('./mail-checks.js'),
    clientCallable: false,
    accessibleFrom: 'package_private',
})
