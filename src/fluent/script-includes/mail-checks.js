// ATF support for the notification tests: checks the emails generated for one request (spec 003 SC-004 and
// SC-005). Only ATF uses it. Problems are described without addresses or request values (FR-012).
var TravelerMailChecks = Class.create()
TravelerMailChecks.prototype = {
    // The fixed subjects in specs/003-email-notifications/contracts/notifications.md.
    SUBJECTS: [
        'A travel request needs your review',
        'A travel request was approved',
        'A travel request was rejected',
        'Reminder: your trip is coming up',
        'A travel request is still waiting for a decision',
    ],

    initialize: function () {},

    // Checks every email of the request with this title, and returns '' or the problems found.
    // The request must be international with a justification, passport date 2033-11-23 and cost 48213.57, so
    // that the content check has something to find.
    // expected.subject: the notification under test.
    // expected.to: addresses that must each get it expected.times times (default 1).
    // expected.team: true if current Tour Coordinators members may get it too.
    // expected.unrelated: an address that must be on no email of the request.
    // expected.says: text the body must contain.
    check: function (title, expected) {
        var request = this._request(title)
        if (!request) {
            return 'request not found'
        }
        var problems = []
        var justification = request.getValue('business_justification') || ''
        var passport = request.getValue('passport_expiration') || ''
        if (!justification || !passport || !request.getValue('estimated_cost')) {
            return 'the test request needs a justification, passport date and cost'
        }
        var forbidden = [
            { label: 'justification', value: justification },
            { label: 'passport date', value: passport },
            { label: 'passport date as displayed', value: request.getDisplayValue('passport_expiration') },
            { label: 'cost', value: '48213.57' },
            { label: 'formatted cost', value: '48,213.57' },
            { label: 'visa field', value: 'Visa required' },
        ]

        var counts = {}
        var everyone = {}
        var rows = 0
        var mail = new GlideRecord('sys_email')
        mail.addQuery('instance', request.getUniqueValue())
        mail.query()
        while (mail.next()) {
            var subject = mail.getValue('subject') || ''
            var body = mail.getValue('body') || ''
            var text = [subject, body, mail.getValue('body_text') || ''].join(' ')
            if (this.SUBJECTS.indexOf(subject) === -1) {
                problems.push('an email has a subject that is not one of the fixed ones')
            }
            for (var i = 0; i < forbidden.length; i++) {
                if (forbidden[i].value && text.indexOf(forbidden[i].value) !== -1) {
                    problems.push('an email contains the ' + forbidden[i].label)
                }
            }
            var addresses = this._addresses(mail)
            for (var j = 0; j < addresses.length; j++) {
                everyone[addresses[j]] = true
            }
            if (subject !== expected.subject) {
                continue
            }
            rows++
            if (expected.says && body.indexOf(expected.says) === -1) {
                problems.push('the body does not say what it should')
            }
            // The whole address is matched: the platform adds its own https links to every email, and a missing
            // instance address would still leave the sys_id in the body.
            var link = new RegExp(
                'href="https://[^"/]+/x_2344505_traveler_request\\.do\\?sys_id=' + request.getUniqueValue() + '"'
            )
            if (!link.test(body)) {
                problems.push('the body has no link to the request')
            }
            for (var k = 0; k < addresses.length; k++) {
                counts[addresses[k]] = (counts[addresses[k]] || 0) + 1
            }
        }

        if (rows === 0) {
            problems.push('no email with the expected subject')
        }
        var allowed = []
        var times = expected.times || 1
        for (var t = 0; t < expected.to.length; t++) {
            var address = expected.to[t].toLowerCase()
            allowed.push(address)
            if ((counts[address] || 0) !== times) {
                problems.push('expected recipient ' + (t + 1) + ' got ' + (counts[address] || 0) + ' emails, not ' + times)
            }
        }
        if (expected.team) {
            allowed = allowed.concat(this._teamAddresses())
        }
        for (var recipient in counts) {
            if (allowed.indexOf(recipient) === -1) {
                problems.push('an unexpected recipient is on the email')
            }
        }
        if (expected.unrelated && everyone[expected.unrelated.toLowerCase()]) {
            problems.push('the unrelated user is on an email')
        }
        return problems.join('; ')
    },

    // How many emails with this subject the request with this title has.
    count: function (title, subject) {
        var request = this._request(title)
        if (!request) {
            return -1
        }
        var mail = new GlideRecord('sys_email')
        mail.addQuery('instance', request.getUniqueValue())
        mail.addQuery('subject', subject)
        mail.query()
        var rows = 0
        while (mail.next()) {
            rows++
        }
        return rows
    },

    _request: function (title) {
        var request = new GlideRecord('x_2344505_traveler_request')
        request.addQuery('title', title)
        request.query()
        return request.next() ? request : null
    },

    _addresses: function (mail) {
        var all = [mail.getValue('recipients'), mail.getValue('copied'), mail.getValue('blind_copied')].join(',')
        var parts = all.toLowerCase().split(/[,;]/)
        var addresses = []
        for (var i = 0; i < parts.length; i++) {
            var address = parts[i].trim()
            if (address && address !== 'null') {
                addresses.push(address)
            }
        }
        return addresses
    },

    _teamAddresses: function () {
        var addresses = []
        var member = new GlideRecord('sys_user_grmember')
        member.addQuery('group.name', 'Tour Coordinators')
        member.query()
        while (member.next()) {
            var email = String(member.user.email || '').toLowerCase()
            if (email) {
                addresses.push(email)
            }
        }
        return addresses
    },

    type: 'TravelerMailChecks',
}
