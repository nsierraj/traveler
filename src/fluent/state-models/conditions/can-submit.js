// Allows draft -> submitted and rejected -> submitted when the actor is the submitter or an app admin.
// Runs on every channel (UI, REST, import), so it returns a boolean and shows no messages.
(function (current) {
    return current.getValue('submitted_by') == gs.getUserID() || gs.hasRole('x_2344505_traveler.admin')
})(current)
