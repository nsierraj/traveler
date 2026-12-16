// Mail script "traveler_request_link": a link to the request on the instance that sends the email
// (spec 003 FR-010). The address is read at run time, so none is kept in source.
(function runMailScript(current, template, email, email_action, event) {
    var url = gs.getProperty('glide.servlet.uri') + current.getTableName() + '.do?sys_id=' + current.getUniqueValue()
    template.print('<p><a href="' + url + '">Open the travel request</a></p>')
})(current, template, email, email_action, event)
