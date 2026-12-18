# Research: Travel Request Email Notifications

Sources: SDK 4.14.0 docs (`now-sdk explain`), this repo, and read-only queries on the instance (2026-12-16).

## R1. Triggers for "needs review" and decisions

- **Decision**: three engine notifications on update: state changes to `submitted`, `approved`, `rejected`.
- **Rationale**: every submission is an update. The insert rule forces Draft, and the Employee Center script
  submits with a second save, so one trigger covers both routes.
- **Alternatives**: events from a business rule (more code); one notification for both decisions (only the
  rejection should mention resubmitting).

## R2. Daily reminder and escalation

- **Decision**: one `ScheduledScript`, daily at 06:00, imports a module function that works out `today` and
  queues events with `gs.eventQueue`. Two event-based notifications send the emails.
- **Rationale**: see Complexity Tracking in [plan.md](plan.md). Event notifications respect preferences.
- **Alternatives**: a daily flow (the roadmap's first idea; hard to test with fixed dates); a flow `sendEmail`
  action (skips preferences, and its body cannot include record values).

## R3. Letting ATF run the daily checks

- **Decision**: a Script Include wrapper that `require`s the module and passes `today` through.
- **Rationale**: only ATF needs the wrapper, so the one hand-written `require` is in test support, not on the
  production path. The SDK docs show `./dist/modules/...`; the business rules built from this repo require
  `x_2344505_traveler/traveler/0.0.1/src/server/...ts`. Try the documented path first. If only the versioned
  path works, a version bump means updating the wrapper, or the daily-check tests fail.
- **Fallback**: if the wrapper fails on the instance, put the logic in the Script Include itself.

## R4. Coordinator team

- **Decision**: `sys_user_group` "Tour Coordinators" plus `sys_group_has_role` for the coordinator role, both
  as `Record()`, with `Now.ref('sys_user_role', { name })`.
- **Findings**: the instance has no direct grants of the role and no such group, so no migration is needed.

## R5. Preferences and delivery

- Coordinator notifications: `mandatory: true` and `forceDelivery: true`. Others: neither.
- `sendToCreator` stays `true`, so a coordinator who submits their own request is still told.
- All sit in one `sys_notification_category` named "Traveler".

## R6. Links

- A mail script builds the link from `gs.getProperty('glide.servlet.uri')`. The SDK guide warns against
  `${URI_REF}`.

## R7. Email on this instance

See [email-setup.md](email-setup.md). Acceptance uses the emails the instance generates, not delivery.

## R8. Demo data

Installing runs no business rules. The daily job does later see demo requests: demo travelers use
`example.com` addresses, but demo requests still Submitted near their February 2027 departures would be
escalated to real team members. This is accepted on a developer instance.

## To prove at the checkpoint

1. The group and its role grant install, and a member gets the role.
2. The wrapper can `require` the module, and by which path.
3. A save from the Employee Center script fires the "submitted" notification.
4. With sending off, `validateOutboundEmailGeneratedByNotification` finds queued emails, including
   event-generated ones.
5. (Proved in US1, T017) Submitter = traveler produces one email with that recipient once.
6. `forceDelivery` reaches a coordinator who turned all notifications off.
7. Demo install generates no email.
8. The `ScheduledScript` runs its module function (the API reference and `CLAUDE.md` say functions are
   accepted; the scheduled script guide says strings).
