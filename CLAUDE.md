# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

**Traveler** is a ServiceNow scoped application (`x_2344505_traveler`, see `now.config.json`) built with the
ServiceNow SDK / Fluent. Artists and crew at Glide Records Music, an independent record label, use it to submit
travel requests for tour dates. Features 001 (travel requests), 002 (catalog item and dashboard), 003 (email
notifications) and 004 (coordinator workspace) are built and deployed to a development instance; each
`specs/<feature>/decisions.md` says what was tested. Features are developed through Spec Kit (see below).

**Read `.specify/memory/constitution.md` before making changes.** It is the binding rule set for this repo. It
covers Fluent conventions, record identity and deletion, privacy and ACLs, tour-anchored request rules, the build
gate, and the dependency pins. Where it conflicts with anything else, it wins.

## Commands

Prefer the npm scripts over raw `now-sdk` calls:

```bash
npm run build      # now-sdk build: compile & validate Fluent into deployable artifacts
npm run deploy     # now-sdk install: push the last build to the instance selected via `now-sdk auth`
npm run types      # now-sdk dependencies: fetch instance type defs into @types/servicenow (backs the "#now:*" import alias)
npm run transform  # now-sdk transform: pull changes made directly on the instance back into .now.ts (overwrites local edits — commit first)
```

- Only deploy after a successful build, and only when the user asks. A failed build leaves stale artifacts
  behind, so deploying after one pushes old output.
- Instance credentials are stored per user through `npx now-sdk auth --add <url> --type basic|oauth` or
  `--list`/`--use <alias>`. Nothing about the instance connection lives in the repo.
- `npx @servicenow/sdk query <table> -q '<encoded query>' -o json` reads live instance data, such as an
  existing sys_id, a table's schema or choice values.
- No lint or unit-test runner is configured. Correctness is checked by `npm run build`, plus Automated Test
  Framework (ATF) tests on the instance for ACLs and enforcing business rules.

## SDK documentation is the reference

The installed SDK (4.14.0) ships versioned docs. Look things up rather than guessing API shapes or CLI flags:

```bash
npx @servicenow/sdk explain <topic> --list --peek --format=raw   # search
npx @servicenow/sdk explain <topic> --format=raw                  # read
npx @servicenow/sdk <subcommand> --help                           # flags
```

Start with `developing-apps-guide`, `module-guide`, `now-id-guide` and `keys-file`. Run
`explain fluent-language --list` to see the cross-cutting constructs (`Now.include`, `Now.ref`, `Now.del`,
`$override`, data helpers).

## Architecture (Fluent app layout)

- `src/fluent/**/*.now.ts`: declarative metadata such as `Table`, `Acl`, `Role`, `BusinessRule` and `Record`,
  imported from `@servicenow/sdk/core`. Group files by artifact type in kebab-case folders. `Now.*` and the
  data helpers (`Duration`, `Time`, …) are globals and must **not** be imported.
- `src/fluent/generated/keys.ts`: the build generates this file to map each `Now.ID['key']` to a stable sys_id.
  Commit it and don't hand-edit it.
  - Never fabricate sys_ids.
  - Renaming a key orphans the existing record.
  - Removing a definition produces a **delete record that ships with the app**. Confirm with the user before
    deleting any Fluent definition.
- `src/server/`: TypeScript server modules. The build turns them into `sys_module` records. In module files,
  import Glide APIs (`gs`, `GlideRecord`, …) explicitly from `@servicenow/glide`. Script Include `Class.create`
  files must not import them.
- How to wire a script into a definition:
  - APIs that accept functions (`BusinessRule`, `ScriptAction`, `UiAction`, `RestApi` routes,
    `ScheduledScript`, record producer scripts): import a function from `src/server/`.
  - String-only fields (`ScriptInclude`, `ClientScript`, `UiPolicy`, `SPWidget`, `Record` data), client code,
    HTML and CSS: use `Now.include('./relative/path')`.
- Cross-file references:
  - Records in this app: export the record's const and import it. Use the variable itself, or `.$id` where
    only an identifier is accepted.
  - Platform records: `Now.ref(table, {coalesce keys})`.
  - Never put `Now.ID[...]` inside data fields.
- Build output goes to `dist/` and `target/`, both gitignored.

Don't change the pinned versions of `@servicenow/sdk` or `@servicenow/glide` unless the user asks. New
dependencies may be added.

## Fluent/SDK gotchas learned the hard way

- **`tsconfigPath` in `now.config.json`** points the build at `src/server/tsconfig.json`. Without it the build
  can't see `@types/servicenow/` and imports such as `@servicenow/glide/global` fail to resolve.
- **`@types/servicenow/` is gitignored and instance-generated.** Run `npm run types` after cloning or after
  referencing a new Script Include; it needs `now-sdk auth` credentials.
- **`.now.ts` files can't contain helper functions, shorthand properties (`{ traveler }`) or dynamic
  `Now.ID[...]` keys** (template strings resolve to `Symbol(Now.UNRESOLVED)`). Spell values out in full.
  The ATF test files are long for that reason.
- **Apostrophes in generated string literals** (e.g. "user's") must be escaped, or the build fails with
  confusing `ShorthandPropertyAssignment` errors.
- **`keys.ts` accumulates**: renaming a `Now.ID` key leaves the old entry marked `deleted: true`. If it was
  never installed anywhere, remove that entry by hand in the same change, or a delete record ships. Entries in
  the composite list are build-managed; leave them.
- **The build drops column-level `min`**, so numeric bounds are enforced in the validation business rule.
- **State model**: transitions are enforced by a before-update rule that calls `global.STTRMModel`, whose
  generated types are an empty class, hence the documented `as any` cast in
  `src/server/state-model/enforce-transition.ts`. The state model only governs *updates*; creation is forced to
  Draft by the insert rule.
- **Business rules don't run when package/demo records install**, so demo records set `submitted_by` and
  `state_model` themselves.
- **ATF**: tests reference UI actions by name (`'Submit'`), create and impersonate their own users, and are run
  only after an owner-approved deploy.

## Lessons from the first ATF run (feature 001: 4 of 31 passed, then fixed to 31 of 31)

Platform behavior:
- **Table-level ACLs aren't enough.** Add field-level `*` ACLs for read, write and create. Without them,
  fields are uneditable on a new form and a coordinator reads blank values. A field-specific ACL (for
  example admin-only write on `submitted_by`) takes precedence for that field.
- **Data policies don't fire on scripted inserts** (forms, REST and imports only). A rule that must hold on
  every path also goes in a before-save business rule.
- **A read-only field can't be changed by a secure update**, so ATF can't test "illegal state jump"; that
  stays a manual check. A secure update may also silently ignore a field instead of refusing the save, so
  assert the value afterwards.
- **Business rule errors don't abort the save.** Wrap state checks in try/catch and fail closed (log, refuse).
- **An app admin can't grant roles**; only the platform `admin` role can.
- **Don't trust a lone SDK doc example.** The security data filter's `javascript:gs.getUserID()` condition hid
  users' own rows and was removed. Verify behavior with a test before relying on it.

ATF mechanics:
- **Click and visibility steps need `Now.ref('sys_ui_action', '<key>')`**, not the button's name.
- **Dates in `recordValidation` conditions follow the user's display format**; don't compare dates there.
- Debugging a run: step results are in `sys_atf_test_result_item`; scoped-app logs are in `syslog_app_scope`.
- ATF is off by default (`sn_atf.runner.enabled`; `sn_atf.schedule.enabled` also for the CI command). Turning
  them on is an instance-wide change that needs the owner's say-so.

Process (also in constitution v1.2.0, Principle V): after the Foundational phase, do an owner-approved deploy
and a smoke test before building the user stories. In feature 001 nothing ran until all code was written, so
every integration problem surfaced at once.

## Dashboard and catalog notes (feature 002)

- **Record producer scripts** (`script`, `postInsertScript`) are typed with the SDK's own minimal `GlideRecord`
  (no `setValue`/`update`), not `@servicenow/glide`'s. Accept `{ isValidRecord(): boolean }` and cast once to the
  Glide type inside (see `src/server/catalog/`). Pre-insert scripts must not call `update()`, `insert()` or
  `setAbortAction()`.
- **Catalog UI policies** must reference variables as `item.variables.name` directly. A local alias
  (`const v = item.variables`) makes the SDK report duplicate `variableName`.
- **`topic` records need a `taxonomy`**; `user_criteria.role` needs `Now.ref('sys_user_role', { name })`, not a
  `Role` object; set `active: true` on user criteria explicitly (Record applies no defaults).
- **Dashboards**: `single-score` needs `showZero: true` or an empty count reads "No score"; list `columns` is one
  comma-separated string; always `ORDERBY<field>`. A role permission takes `Now.ref('sys_user_role', { name })`.
- **Menu link to a Platform Analytics dashboard**: a DIRECT module with
  `/now/platform-analytics-workspace/dashboards/params/edit/false/sys-id/<dashboard sys_id>`. The platform's own
  modules use exactly this; the sys_id comes from `keys.ts` and can't be interpolated.
- **Dashboard list widgets**: use the component **sys_id** `2b1c080881e05dc63b917044290b233f` ("List - Simple") for
  `list-simple`, not the kebab name. The name is stored as plain text and the dashboard fails with "Unknown error
  occurred" (`syslog`: `PAR_METADATA_SERVICE: Failed to build toolbox entry`). After a deploy, compare each widget's
  stored `component` with the working ones. A list also needs height: 14 grid units collapsed the rows, 22 works.
- **Catalog ATF steps** take variables as `IO:<variable sys_id>=<value>^...^EQ`. The variable sys_ids are in
  `keys.ts` (stable). Read them from there, not from `dist/`: a failed build clears `dist/`.
- **Catalog UI policies with `reverseIfFalse`**: never write `mandatory: false` on an action. The reverse of "not
  mandatory" is "mandatory", so the hidden variable blocked every order. Omit `mandatory` (built as `ignore`).
- **Select box variables** pre-select their first choice unless `includeNone: true`, so a "required" select never
  prompts. Set it on every select that should start blank.
- **Reference variable defaults** (`javascript:gs.getUserID()`) are not resolved by the ATF Client Test Runner; tests set
  the value from the created user (`${orderer.user}`).
- **A refused insert shows as a failed submit step in ATF** ("Target record was not generated"); there is no assert for
  it, so server-side refusals are manual checks. Only client-blocked refusals can use
  `form_submission_cancelled_in_browser`.
- **Record producer redirect**: by default it goes to the generated record, which does not exist after a refusal
  ("Record not found"). Setting `producer.redirect` and `producer.portal_redirect` from the post-insert script works
  (proved), and the post-insert script does run on a refused insert, so it must re-read the record before using it.
- **Shell**: in zsh a command stored in a variable (`Q="npx ..."; $Q ...`) is not word-split. Use a function.
- **Unattended runs**: judgment calls go in the feature's `decisions.md`; browser-runner ATF runs and manual smoke
  checks are left for the owner; the implementation PR is not merged.

## Email notification notes (feature 003)

- **Email recipients take users and groups, not roles.** `Tour Coordinators` (`src/fluent/groups/`) is a `Record` on
  `sys_user_group` plus one on `sys_group_has_role` with `inherits: true`, so membership grants and removes the
  coordinator role. Members are added on the instance, never in source.
- **Coordinator emails are `mandatory` with `forceDelivery`**: a member with notifications disabled still receives
  them. Decision emails and the reminder can be turned off.
- **Subjects are fixed text** with no record values. Links come from a mail script that uses
  `gs.getProperty('glide.servlet.uri')`; in `messageHtml` write it as `\${mail_script:<name>}`.
- **Queuing an event from the app needs a `CrossScopePrivilege`** on event management. The instance granted access
  on first use and kept none of it, so it is declared in `src/fluent/events/`. Don't declare test-only reads.
- **Daily job**: save the "already sent" marker, read it back, and only then queue the event, so a refused save
  can't repeat an email every day. Older rows may hold no value in a new column, so check it in the loop.
- **Script Includes load a server module by its versioned path**
  (`x_2344505_traveler/traveler/0.0.1/src/server/...ts`). A version bump in `package.json` means updating
  `daily-checks.js`.
- **Opting out** is a `cmn_notif_message` row (user, notification, email device) whose `notification_filter` is the
  record named "Unsubscribe". The platform clears that filter on mandatory notifications. Rows appeared with the
  first email of each kind. Don't set `subscribable: true`: it lets users subscribe to other people's requests.

Testing email with ATF:

- **Test emails are really sent and survive rollback.** Every email wait filters on `instance=<record sys_id>`
  and the recipient, or an old email satisfies it. Proved with sending on, not off.
- **Assert content, recipients and absence in a server script** that reads `sys_email` (`TravelerMailChecks`).
  Before asserting that something was not sent, wait for an email queued later.
- `sysevent` is not readable from the app, so assert markers and emails, not queued events.
- **A server script step must return false when an assertion fails**; collect them in an `ok` variable.
- A script step passes a record to later steps through `outputs.table` and `outputs.record_id`.
- **ATF Record Insert refused an international request naming another traveler** (the form accepts it; cause
  unknown). Insert for the signed-in user, then update the traveler.
- ATF Record Update on a record the user can't read fails with "Unable to find record"; it does not satisfy
  `record_not_updated`.
- A group variable in `fieldValues` builds as `[object Object]`; use `.$id`.
- A form test that stalls until timeout may be a hidden or stuck Client Test Runner window (suspected, not
  proven). Rerun it alone.

Querying the instance:

- Date filters in encoded queries appear to use the querying user's time zone, while returned values are UTC. A
  UTC time in a filter can silently return nothing.
- Step results link to their run through `sys_atf_test_result_item.test_result`.
- **A filter on a field the table lacks is silently ignored.** `app_scope` on `syslog_app_scope` and `sys_scope` on
  `syslog` returned unfiltered rows. Prove a filter with a value that should match nothing. For app errors, query
  `syslog` with `levelIN1,2` and match `x_2344505` or `Traveler` in `source` and `message` locally.
- Before a deploy, check `sys_update_xml` for direct changes to the app since the last one, and confirm that the
  same query without the date filter returns rows.

## Coordinator workspace notes (feature 004)

The workspace is in `src/fluent/workspaces/traveler-coordinator/`; its record view, buttons and colours are in
`src/fluent/forms/`, `src/fluent/ui-actions/` and `src/fluent/ui-styles/`.

Access:
- **The app's workspace is served at `/x/2344505/traveler-coordinator/...`, not `/now/<path>`.** Its route ACL must be
  named `x.2344505.traveler-coordinator.*`; with only the SDK guide's `now.traveler-coordinator.*` a coordinator got
  "Access Denied". Both exist, coordinator role only. The menu link is a DIRECT module to the `/x/` address.
- **`ux_route` ACLs take `name`**; `table` and `field` are deprecated in SDK 4.14.0 and ignored.
- **Workspace lists need `canvas_user`**: the read ACLs on `sys_ux_list` and `sys_ux_list_category` name only that
  role. Without it the home page loads and the lists are empty. The coordinator role contains it; the traveler role
  must not.
- **Reference a platform role in `containsRoles` by its instance sys_id.** By name, the build invented an id and left a
  `deleted: true` entry in `keys.ts` (never installed, so removed by hand).

Building blocks:
- **Record view**: the SDK generates the page's view name `workspace-<app config id>`, which its own build rejects
  (no hyphens). Override that page property through `defaultRecordOverrides` with a hyphen-free view
  (`travelerworkspace`) and define a `sys_ui_view` Record and a `Form` of that name.
- **Workspace buttons**: the `UiAction` needs `workspace: { isConfigurableWorkspace, showFormButtonV2 }` plus a
  `sys_ux_form_action` Record (`specificity` set by hand: business rules do not run on install) and a
  `sys_ux_form_action_layout_item` Record (its colour is in `color`).
- **Dashboard visibilities**: listing any visibility drops the SDK's default Platform Analytics one. Keep that one with
  its installed id as a literal `$id`; a new `Now.ID` key marks the installed record deleted and makes a duplicate.
- **Lists have no sort setting.** Put `ORDERBY<field>` in the list's condition; it is stored as written.
- **State colours**: `sys_choice` has no colour column. A `sys_highlighted_value` with
  `sys_highlighted_value_condition` rows (`gray`, `info`, `positive`, `critical`) colours workspace lists and the record
  page. `sys_ui_style` colours the classic list and, because `state` is read-only, the classic form too. Theme token
  values are in `sys_ux_style`; use the `--now-color_alert--<status>-2` shade, since Polaris draws a field style as a
  dot and shade 0 is a pale tint.

Testing:
- **ATF cannot open a workspace page.** Test the data and records behind it (list conditions read from `sys_ux_list`,
  role reads with a coordinator control step, configuration checks); the page itself is a browser check.
- **A script reads a true/false column as `1`, not `'true'`** (the query CLI shows `true`). Compare through a helper
  that accepts both.
- **`getRowCount()` ignores per-row ACLs**; count with `next()` when checking what a user can read. `GlideRecordSecure`
  reports the workspace's routes unreadable even for a coordinator who loads them, so route access is a browser check.
- A scoped ATF read of a platform table logs "added to cross scope privileges", but no privilege record was kept.
- An ATF step's script is stored in `sys_variable_value` (`document_key` = step id), not in `sys_atf_step.inputs`.
- **Read-only access checks** can run as `now-sdk exec --scope global --record-for-rollback=false` with
  `GlideImpersonate`, switching back to the admin in a `finally` block. Each run needs the owner's approval.
- On a deploy day, the `sys_update_xml` drift query with a date filter returned nothing; read the latest rows without
  the filter instead.

## Spec Kit workflow

Spec Kit v1.5.0 is installed for the Claude integration. Skills are in `.claude/skills/speckit-*`; templates and
scripts are in `.specify/`. Features go through these commands in order:

`/speckit-specify` → `/speckit-clarify` → `/speckit-plan` → `/speckit-tasks` → `/speckit-implement`

- `/speckit-analyze` and `/speckit-converge` are for consistency checks and gap-filling.
- Every `plan.md` must pass the Constitution Check against Principles I–VI.
- Feature numbering is sequential. The current feature pointer is in `.specify/feature.json`, which is
  machine-local and gitignored.
- Edit the constitution only through `/speckit-constitution`, which handles the version bump and the
  Sync Impact Report. Remove the Sync Impact Report HTML comment from the top of the file before committing.

## Git & GitHub

The remote is the public repo `nsierraj/traveler`. It is public, so never commit instance URLs, credentials or
real traveler data.

- `main` is protected and the rule applies to admins too. Direct pushes to `main` are rejected.
- Every change goes through a pull request: work on a branch (the Spec Kit feature branch, or a short-lived
  branch for anything else), push it, then open the PR with `gh pr create`.
- Merging needs no approvals, but every review thread must be resolved first.
- GitHub deletes the head branch automatically on merge. Locally, run `git fetch --prune`, then
  `git branch -d <branch>`.
