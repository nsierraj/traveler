# Quickstart: Coordinator Workspace

## Prerequisites

- `npm run build` passes and `keys.ts` is committed.
- Owner approval to deploy. ATF enabled.
- At least one coordinator (a Tour Coordinators member) and one traveler with no coordinator role.

## Setup

1. `npm run deploy` (owner-approved), then the checkpoint smoke test.
2. Create one submitted, one approved (with departure dates in different order), one rejected and one draft request.

## Checkpoint (smoke test, after the Foundational phase)

| Check | Expected |
|---|---|
| Coordinator opens Traveler from the app menu | the workspace opens on the coordinator dashboard |
| Traveler opens the workspace address | refused; no request data shown |
| Coordinator loads the workspace | loads without the canvas role (R3). If not, record it in decisions.md |

## Automated (ATF)

| Scenario | Expected |
|---|---|
| Coordinator opens each list | membership and order match the contract |
| Traveler opens the workspace route | refused |
| Approve from the record view | state becomes approved; the decision email is generated (feature 003) |

## Manual

| Check | Expected |
|---|---|
| Record view | no passport, justification or cost field |
| Colours in light and dark themes | each state readable and in its colour |
| Standard form | unchanged for coordinators |
