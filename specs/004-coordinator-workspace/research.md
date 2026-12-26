# Research: Coordinator Workspace

## R1: State colours

- **Decision**: colour the four state choices through their choice colour (the `color` field on `sys_choice` for
  `x_2344505_traveler_request.state`), using design-token names.
- **Rationale**: the choice colour is used by lists and forms, so one definition covers both (FR-006, FR-007).
- **Alternatives**: a field style record; a UI policy per state. Both would need more files for the same result.
- **Finding (2026-12-21)**: refuted. `sys_choice` has no `color` column on this instance, so the decision above cannot
  be built. The platform's workspace mechanism is `sys_highlighted_value` with `sys_highlighted_value_condition`, whose
  `color` choices include `gray`, `blue`, `green` and `critical` (there is no `red`). A field style (`sys_ui_style`) may
  still be needed for the standard form and list. T032 must confirm which records cover FR-006 before T033.
- **Resolution (2026-12-22, T032)**: confirmed on the instance that `sys_choice` has no colour column (the earlier
  "To verify" note saying it had one was wrong and is removed). Built instead:
  - one `sys_highlighted_value` on `state` (no workspace set, like the platform's own) with four
    `sys_highlighted_value_condition` rows: Draft `gray`, Submitted `info`, Approved `positive`, Rejected `critical`.
    These are the platform's named theme colours, so light and dark themes are handled by the platform. The
    platform's approval states use the same choices.
  - four `sys_ui_style` rows for the classic list, each with a `themed_style` using `--now-color_alert--<status>-2`
    tokens (with the light theme's RGB as fallback) and a plain `style` fallback. Token values were read from the
    instance's theme styles (`sys_ux_style`): in the light "Colors" theme low-2 is grey (117,117,129), info-2 blue
    (0,121,204), positive-2 green (51,131,11), critical-2 red (228,35,56); the dark themes define darker-background
    equivalents. Shade 2 was chosen over 0 because 0 is a pale background tint and Polaris draws the style as a dot.
  - Unknown: the SDK guide says field styles do not colour choice fields on forms, and also that a read-only field's
    style applies on the form; state is both. Checked in the browser (T035, 2026-12-22): the colours show in the
    workspace lists, the workspace record page, the classic list and the classic form, so the read-only rule wins.

## R2: Record view omits three fields

- **Decision**: define a form view for the workspace's record page that leaves out passport expiration, business
  justification and estimated cost. The standard form and its field access are unchanged.
- **Rationale**: field ACLs would also hide these from the standard form, which coordinators need (spec Clarifications).
- **To verify**: that the workspace record page honours a form view and that the Approve/Reject actions appear there.
  Feature 005 replaces those actions, so their placement only needs to work until then.
- **Finding (2026-12-21)**: the SDK sets the record page's view to `workspace-<sys_ux_app_config sys_id>`, so the form
  view must have that name. If it is missing, the default form, with the three fields, may be shown instead. The actions
  need workspace button settings and two linking records each (SDK `ui-action-guide`). Neither is tested yet.
- **Finding (2026-12-21, build)**: the SDK rejects a hyphen in a view name, so `workspace-<id>` cannot be defined. The
  workspace instead overrides the generated `view` property (`defaultRecordOverrides`) with `travelerworkspace`, and a
  view and form of that name hold the allowed fields. The platform's own workspaces share the view `workspace`.
- **Finding (2026-12-21, build)**: the platform also has per-workspace form action layouts
  (`sys_ux_form_action_layout`, tied to an action config) that the SDK workspace does not create. If Approve and Reject
  do not appear on the record page after the guide's two records, that is the first suspect.

## R3: Canvas role

- **Decision**: do not add `canvas_user`. The coordinator role contains the traveler user role and nothing else.
- **Rationale**: the spec default; access stays narrow (Principle III).
- **Check**: the checkpoint smoke test. If a coordinator cannot load the workspace, add `canvas_user` to the coordinator
  role (not to the traveler role) and record the reason in `decisions.md`.
- **Finding (2026-12-21)**: the read ACLs on `sys_ux_list` and `sys_ux_list_category` name only `canvas_user`. Loading
  the workspace is therefore not enough: the check must also show that a coordinator sees a list.
- **Result (2026-12-21, after the second deploy)**: refuted for the lists. As `demo.rollbacks`, with the coordinator role
  and no canvas role, the home page showed (once the `x.` route ACL existed) and the list did not. The coordinator role now
  contains `canvas_user`, as the plan's fallback says, and for the coordinator role only. Deployed; the ATF control
  step shows a coordinator reads the list records (2026-12-22). The list page passed the browser check on 2026-12-26 (T039).

## R4: Access

- **Decision**: a `ux_route` ACL on `traveler-coordinator.*` with the coordinator role, and list applicability on the
  coordinator role. The SDK guide's example uses a role containing `canvas_user`; it is not followed here (R3).
- **Finding (2026-12-21)**: SDK 4.14.0 deprecates `table` and `field` for this ACL type; it is written as
  `name: 'now.traveler-coordinator.*'`.
- **Finding (2026-12-21, after the deploy)**: the workspace opened in the browser at
  `/x/2344505/traveler-coordinator/home`, not `/now/...`. The only other vendor-scoped workspace on the instance has route
  ACLs under both `now.<path>.*` and `x.<vendor>.<path>.*`, so a second ACL, `x.2344505.traveler-coordinator.*`, was added.
  Which name the platform checks for this address is not proven. If it is the `x.` one, the first ACL never covered the
  address people use, and travelers may have been able to open it.
- **Result (2026-12-21)**: the coordinator was refused at the `/x/` address with only the `now.` ACL and let in once
  the `x.` ACL existed, so the platform checks the `x.` name there. Both ACLs name only the coordinator role. A
  traveler's refusal in the browser is still to be seen (T008).
- **Result (2026-12-26, T039)**: a traveler was refused at both `/x/` addresses and at `/now/traveler-coordinator/home`,
  with no request data shown, and the Traveler Workspace menu entry is hidden from them.
- **Verify**: a traveler opening the route is refused; the app menu entry is hidden for travelers.

## R5: Dashboard as home page

- **Decision**: add the dashboard to the workspace through its visibilities, keeping its existing permissions and
  Platform Analytics link.
- **Finding (2026-12-21)**: the platform attaches its own Platform Analytics dashboards to workspaces through
  `par_dashboard_visibility`, so the visibility is the right link. The SDK adds a default Platform Analytics
  visibility only when none is listed, so the dashboard lists both: the existing one, kept under its installed id, and
  the workspace. A new key for the existing one would have deleted it.
- **Verify**: the dashboard loads as the workspace home. Feature 002's dashboard is a Platform Analytics dashboard;
  confirm the visibility accepts it (a `par_dashboard` record). If not, use a plain landing page and note it here.
- **Result (2026-12-21)**: confirmed; the dashboard loads as the workspace home for a coordinator.
