# Research: Coordinator Workspace

## R1: State colours

- **Decision**: colour the four state choices through their choice colour (the `color` field on `sys_choice` for
  `x_2344505_traveler_request.state`), using design-token names.
- **Rationale**: the choice colour is used by lists and forms, so one definition covers both (FR-006, FR-007).
- **Alternatives**: a field style record; a UI policy per state. Both would need more files for the same result.
- **To verify**: that the `sys_choice` rows can be given a colour from Fluent (a `Record` on `sys_choice` keyed by the
  existing state choices) without changing the choice values. The instance's `sys_choice` rows for `state` exist and
  have a `color` field, currently empty. If Fluent cannot set it, fall back to a field style record and note it here.

## R2: Record view omits three fields

- **Decision**: define a form view for the workspace's record page that leaves out passport expiration, business
  justification and estimated cost. The standard form and its field access are unchanged.
- **Rationale**: field ACLs would also hide these from the standard form, which coordinators need (spec Clarifications).
- **To verify**: that the workspace record page honours a form view and that the Approve/Reject actions appear there.
  Feature 005 replaces those actions, so their placement only needs to work until then.

## R3: Canvas role

- **Decision**: do not add `canvas_user`. The coordinator role contains the traveler user role and nothing else.
- **Rationale**: the spec default; access stays narrow (Principle III).
- **Check**: the checkpoint smoke test. If a coordinator cannot load the workspace, add `canvas_user` to the coordinator
  role (not to the traveler role) and record the reason in `decisions.md`.

## R4: Access

- **Decision**: a `ux_route` ACL on `traveler-coordinator.*` with the coordinator role, and list applicability on the
  coordinator role. The SDK guide's example uses a role containing `canvas_user`; it is not followed here (R3).
- **Verify**: a traveler opening the route is refused; the app menu entry is hidden for travelers.

## R5: Dashboard as home page

- **Decision**: add the dashboard to the workspace through its visibilities, keeping its existing permissions and
  Platform Analytics link.
- **Verify**: the dashboard loads as the workspace home. Feature 002's dashboard is a Platform Analytics dashboard;
  confirm the visibility accepts it (a `par_dashboard` record). If not, use a plain landing page and note it here.
