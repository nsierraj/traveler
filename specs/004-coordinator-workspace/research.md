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
- **To verify (superseded)**: that the `sys_choice` rows can be given a colour from Fluent (a `Record` on `sys_choice` keyed by the
  existing state choices) without changing the choice values. The instance's `sys_choice` rows for `state` exist and
  have a `color` field, currently empty. If Fluent cannot set it, fall back to a field style record and note it here.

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
  contains `canvas_user`, as the plan's fallback says, and for the coordinator role only. Not yet deployed or retested.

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
