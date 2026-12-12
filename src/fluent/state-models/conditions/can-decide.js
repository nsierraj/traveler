// Allows submitted -> approved and submitted -> rejected for tour coordinators (the admin role contains
// the coordinator role). Runs on every channel, so it returns a boolean and shows no messages.
(function (current) {
    return gs.hasRole('x_2344505_traveler.coordinator')
})(current)
