# Contract: Request Lifecycle

**Covers**: FR-004, FR-007, FR-008, User Story 3, and Principle IV. Design rationale is in
[research.md](../research.md) R6 and R7. The state diagram is in
[data-model.md](../data-model.md#state-transitions).

## UI actions

These are form buttons on `x_2344505_traveler_request`. Each button's server script sets `state` and
saves the record. The State Model then decides whether the change is allowed.

| Action | Shown when | Sets `state` to | Success message |
|---|---|---|---|
| **Submit** | `state` IN (draft, rejected) AND (`submitted_by` = me OR has `admin`) | `submitted` | "Travel request submitted." |
| **Approve** | `state` = submitted AND has `coordinator` | `approved` | "Travel request approved." |
| **Reject** | `state` = submitted AND has `coordinator` | `rejected` | "Travel request rejected." |

- Button visibility is a convenience only. Enforcement happens in the State Model, so a hidden
  button doesn't count as a security control.
- Coordinators have no record write ACL. If the button-click tests show Approve and Reject don't
  appear on their read-only form, apply the fallback in research.md R7: a coordinator write ACL on
  the `state` field only, when `state` is submitted.
- The `state` field is read-only on the form, so users can't edit it directly.
- Submit also saves the request, which runs all validation (see
  [data-model.md](../data-model.md#validation-rules)). An invalid draft can't be submitted.

## State model

| Element | Value |
|---|---|
| Target table / state field | `x_2344505_traveler_request` / `state` |
| States | `draft` (initial), `submitted`, `approved`, `rejected` |
| Transitions | draft → submitted, rejected → submitted, submitted → approved, submitted → rejected |
| Transition conditions | `conditionScript` files through `Now.include`. Each returns a boolean; no messages. See the actor rules in data-model.md |
| Model assignment | Before-insert rule sets `state_model` on new records |
| Enforcement | Generic before-update rule calls `global.STTRMModel.evaluateTransition`. A blocked change aborts with a platform error message |
| Cross-scope privileges | read on `sttrm_model`, `sttrm_state`, `sttrm_state_transition` and `sttrm_transition_condition`; execute on `STTRMModel`; write on the target table |

## Creation

Every new request is saved as `draft`, whatever State was supplied ("Set defaults on insert" rule;
data-model.md "State transitions"). The State Model governs only updates, so this rule is what
stops a request being *created* as Submitted, Approved or Rejected.

## Refused changes

These must fail through every path: form, UI action, REST and import.

| Attempt | Result |
|---|---|
| Create a request with State = approved (or submitted or rejected) | Saved as `draft` |
| draft → approved or draft → rejected | Refused (no such transition) |
| approved → any state | Refused (no outgoing transitions) |
| submitted → submitted by a non-coordinator | Not a state change, so the save goes through the normal ACLs |
| submitted → approved by the submitter (`user` role only) | Refused (the condition fails) |
| draft → submitted by someone who isn't the submitter and isn't an admin | Refused |

## Required tests (Principle V)

Submit, Approve and Reject tests MUST impersonate the acting user and click the real button with
`atf.form` UI-action steps. A server-side `recordUpdate` would skip the button path. Coordinators have
no write ACL, so only a button click proves the read-only form still lets them act. The "refused"
tests use REST or server steps to attempt the change directly.

| Test | Expectation |
|---|---|
| A new request is created | `state_model` is populated (assign-model rule) |
| A user creates a request (server or REST step) with State = approved | It's saved as Draft |
| The submitter submits a valid draft | State becomes Submitted |
| The submitter submits an invalid draft (for example, return before departure) | The save is refused; state stays Draft |
| A coordinator approves a submitted request | State becomes Approved |
| A coordinator rejects, the submitter edits and resubmits | State goes Rejected → Submitted |
| Anyone sets Draft → Approved | Refused |
| The submitter (`user` role only) approves their own submitted request | Refused |
| A different user (`user` role) submits someone else's draft | Refused |
| A field change on a submitted request | Recorded in the audit history with user and time |
| A coordinator opens that request's form | The change is visible in the history (activity formatter, FR-008) |
