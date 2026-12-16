# Implementation Plan: Travel Request Email Notifications

**Branch**: `003-email-notifications` | **Date**: 2026-12-16 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/003-email-notifications/spec.md`

## Summary

Email coordinators when a request needs review or is still undecided near departure, and email the submitter
and traveler about decisions and upcoming trips. Submission and decision emails are platform notifications
triggered by the state change. The reminder and escalation come from one daily scheduled job that raises
events for two more notifications. A Tour Coordinators group grants the coordinator role and receives the
coordinator emails. Details: [research.md](research.md), [data-model.md](data-model.md),
[contracts/](contracts/).

## Technical Context

**Language/Version**: TypeScript server modules and Fluent; `@servicenow/sdk` 4.14.0, `@servicenow/glide`
27.0.5 (pinned). Mail script and Script Include wrapper in JavaScript (string-only fields).

**Primary Dependencies**: platform email notifications, events, scheduled script execution. No new packages.

**Storage**: two new system columns on `x_2344505_traveler_request`.

**Testing**: `npm run build`, then ATF on the instance.

**Target Platform**: ServiceNow personal developer instance; outbound email currently off.

**Project Type**: ServiceNow scoped application.

**Performance Goals**: emails generated within 5 minutes of the change (SC-001).

**Constraints**: no request values in subjects; no passport, visa, justification or cost in bodies; a failed
email never blocks a save; no instance address in source.

**Scale/Scope**: a small label; tens of requests, a handful of coordinators.

## Constitution Check

| Principle | Result | Notes |
|---|---|---|
| I. Fluent source of truth | Pass | Every artifact is in source. Group *membership* is instance data about real people, not an app artifact. |
| II. Stable identity | Pass | New `Now.ID` keys only. Nothing renamed or deleted. |
| III. Privacy | Pass | No new personal data. Fixed subjects, limited bodies, no addresses or values in logs. The group replaces direct grants as the route to the role. |
| IV. Request integrity | Pass | State transitions are unchanged. "Today" is computed in the instance time zone and passed in; departure dates stay calendar dates. No `gs.nowDateTime()`. |
| V. Verified build | Pass | Owner-approved deploy and smoke test after Foundational. ATF covers the group's access, triggers, content and daily checks. |
| VI. Platform first | **Justified deviation** | A scheduled script instead of a flow for the daily checks. See Complexity Tracking. |

Re-checked after design: unchanged.

## Project Structure

### Documentation (this feature)

```text
specs/003-email-notifications/
├── spec.md, plan.md, research.md, data-model.md, quickstart.md, email-setup.md
├── contracts/notifications.md, contracts/daily-checks.md
└── tasks.md            # /speckit-tasks, not created yet
```

### Source Code (repository root)

```text
src/fluent/
├── groups/tour-coordinators.now.ts            # sys_user_group + sys_group_has_role
├── notifications/travel-request-notifications.now.ts  # category, mail script record, 5 notifications
├── notifications/request-link.mail.js
├── events/notification-events.now.ts          # 2 sysevent_register records
├── scheduled-scripts/daily-checks.now.ts      # imports the module function
├── script-includes/daily-checks.now.ts        # thin wrapper so ATF can call the module
├── script-includes/daily-checks.js
├── script-includes/mail-checks.now.ts         # ATF support: recipient and content checks
├── script-includes/mail-checks.js
├── tables/travel-request.now.ts               # + 2 columns
├── business-rules/travel-request-rules.now.ts # + reset-markers rule
└── tests/notifications.now.ts                 # added to tests/suite.now.ts
src/server/
├── notifications/daily-checks.ts
└── notifications/reset-markers.ts
```

**Structure Decision**: follow the existing one-folder-per-artifact-type layout.

## Delivery phases

1. **Foundational**: columns, reset rule, group and role grant, category, the "needs review" notification,
   both events, the module, wrapper and scheduled script.
2. **Checkpoint (owner-approved deploy and smoke test)**: prove the unproven items in
   [research.md](research.md#to-prove-at-the-checkpoint).
3. **User stories**: decisions (US1), needs review (US2), reminder (US3), escalation (US4), preferences (US5).
4. **Operating step**: add coordinators to the group on the instance.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Scheduled script and module instead of Flow Designer (VI) | Send-once rules need stored markers; "today" must be explicit; ATF must run the checks with a fixed date and run them twice. | A daily flow reads "today" from the platform clock, so a test would need dates relative to today, which the existing ATF style cannot express, and there is no ATF step that runs a scheduled flow. |
