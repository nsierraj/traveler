# Implementation Plan: Coordinator Workspace

**Branch**: `004-coordinator-workspace` | **Date**: 2026-12-18 | **Spec**: [spec.md](spec.md)

## Summary

Give tour coordinators a Traveler workspace with four request lists (Awaiting decision, Upcoming approved, Rejected,
All), using the existing coordinator dashboard as its home page. Colour the request state in lists and on the form.
Keep Approve and Reject working there until feature 005. The workspace record view hides passport expiration,
justification and estimated cost (clarified 2026-12-18). Access is the coordinator role alone; the canvas role is
added only if a test needs it.

## Technical Context

**Language/Version**: TypeScript Fluent definitions; `@servicenow/sdk` 4.14.0, `@servicenow/glide` 27.0.5 (pinned).

**Primary Dependencies**: SDK workspace API (`Workspace`, `UxListMenuConfig`, `Applicability`, `Acl` of type
`ux_route`), the existing coordinator dashboard, and the existing Approve/Reject UI actions. No new packages.

**Storage**: no new tables or columns. Reads `x_2344505_traveler_request`.

**Testing**: `npm run build`, then ATF on the instance: list membership and order, route access for coordinators
and travelers, and the record view's field list.

**Target Platform**: ServiceNow personal developer instance.

**Project Type**: ServiceNow scoped application.

**Performance Goals**: each list opens in under 2 seconds with tens of requests (SC-001 is a click count).

**Constraints**: travelers must not see or open the workspace (FR-003); the workspace shows no passport, justification
or cost (FR-008); the Approve/Reject transitions are the existing ones, guarded by the state model.

**Scale/Scope**: a handful of coordinators; tens of requests.

## Constitution Check

| Principle | Result | Notes |
|---|---|---|
| I. Fluent source of truth | Pass | Workspace, lists, ACL, colours and the record view's field list are all defined in source. Group membership stays on the instance. |
| II. Stable identity | Pass | New `Now.ID` keys only. The existing dashboard keeps its key and sys_id. Nothing deleted. |
| III. Privacy | Pass | The workspace reads only fields the dashboard already shows, and the record view omits passport, justification and cost. The `ux_route` ACL restricts the workspace to the coordinator role. Field-level ACLs on the table are unchanged. |
| IV. Request integrity | Pass | No state transitions added. Approve/Reject use the existing state model and its condition. |
| V. Verified build | Pass | Owner-approved deploy and smoke test after the Foundational phase (workspace loads for a coordinator). ATF covers access and lists. |
| VI. Platform first | Pass | Workspace, list menu, applicability, colours and ACL all use platform features. No custom UI page. |

Re-checked after design: unchanged. The record-view field list is the one item that depends on a platform detail;
see [research.md](research.md) R2 and its verification step.

## Project Structure

### Documentation (this feature)

```text
specs/004-coordinator-workspace/
├── spec.md, plan.md, research.md, data-model.md, quickstart.md
├── contracts/workspace.md        # lists, access, actions, colours, record view
├── checklists/requirements.md
└── tasks.md                      # /speckit-tasks, not created yet
```

### Source Code (repository root)

```text
src/fluent/
├── workspaces/traveler-coordinator/
│   ├── workspace.now.ts          # Workspace (path traveler-coordinator), ACL ux_route
│   └── list-menu.now.ts          # UxListMenuConfig: four lists, Applicability for coordinators
├── dashboards/coordinator-dashboard.now.ts   # + visibilities for the workspace (keeps permissions)
├── navigation/application-menu.now.ts        # module points at the workspace for coordinators
├── ui-styles/                    # state colours (see research R1)
└── tables/travel-request.now.ts  # if a form view is defined here for the record view (see R2)
```

**Structure Decision**: one folder per workspace, matching the SDK's documented layout. Other artifacts keep the
existing folders.

## Delivery phases

1. **Foundational**: the workspace, the four lists, the ACL and applicability, and the dashboard visibility. Travelers
   are not given the route.
2. **Checkpoint (owner-approved deploy and smoke test)**: a coordinator opens the workspace from the app menu and sees
   the dashboard; a traveler is refused. Confirm whether the canvas role is needed (R3).
3. **User stories**: P1 queue and actions, then P2 lists, then P3 colours.
4. **Polish**: quickstart manual checks, decisions recorded.

## Complexity Tracking

No constitution deviations.
