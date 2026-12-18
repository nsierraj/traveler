# Email on a personal developer instance (research, 2026-12-16)

Input for `/speckit-plan`. Nothing on the instance was changed.

## State of the instance (read-only queries)

- Sending is off (`glide.email.smtp.active` = `false`), and so is receiving.
- No email accounts were returned from `sys_email_account`.
- 87 emails are queued as `send-ready`. None are marked sent.
- No test recipient is set (`glide.email.test.user` is empty).

## Testing without an email server (recommended)

The queue shows the instance still generates emails while sending is off. After triggering a notification,
check **System Logs > Emails** (`sys_email`) for the recipients, subject and body. This covers the spec's
acceptance scenarios. Still to prove: that Traveler's own notifications queue the same way, and that
preference opt-outs apply before queuing.

## Turning on real delivery (optional)

Do this in this order, in the **Global** scope:

1. **System Properties > Email Properties**: put your own address in **Send all email to this test email
   address**. Every message then goes only to you.
2. Deal with the queued backlog first. Assume it will be sent once sending is on.
3. **System Mailboxes > Administration > Email Accounts > New**: type SMTP (the form defaults to POP3),
   with your provider's server, port and credentials. For a personal Gmail account: `smtp.gmail.com`,
   SSL/TLS on port 465 (or STARTTLS on 587), and an app password. Use a throwaway mailbox. Then **Test
   Connection**. The form on this instance offers only **Password** authentication, not OAuth. Only one SMTP
   account can be active at a time.
4. Back in **Email Properties**, turn on **Email sending enabled**.
5. Check **System Diagnostics > Email Diagnostics**.

Credentials and addresses stay on the instance. Never commit them.

## Confidence

- ServiceNow's developer course says sending is disabled by default on PDIs, can only be enabled in Global
  scope, and is enabled from Email Properties:
  [Outbound Email Configuration](https://developer.servicenow.com/dev.do?_escaped_fragment_=/learn/courses/rome/app_store_learnv2_automatingapps_rome_automating_application_logic/app_store_learnv2_automatingapps_rome_notifications/app_store_learnv2_automatingapps_rome_outbound_email_configuration)
  (an old, Rome-era page).
- Product docs cover the account form and the test-recipient property:
  [SMTP account](https://github.com/servicenow/servicenowdocs/blob/australia/markdown/platform-administration/create-email-account-smtp.md),
  [outbound properties](https://github.com/servicenow/servicenowdocs/blob/australia/markdown/platform-administration/r_OutboundMailConfiguration.md).
- **Not confirmed:** whether this PDI can actually deliver. Community search results report restrictions on
  PDI email, but the threads refused automated reading. A
  [2022 blog](https://www.sn-101.com/help-my-personal-developer-instance-wont-send-emails/) reports success
  with a built-in ServiceNow SMTP account, and this instance showed none.
