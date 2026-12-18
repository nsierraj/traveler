# Contract: Coordinator Workspace

The workspace's observable behaviour. Tests check each row.

## Route and access

| Who | Opens `/now/traveler-coordinator/...` | Sees the app menu entry |
|---|---|---|
| Coordinator (coordinator role) | yes, lands on the coordinator dashboard | yes |
| Traveler (user role only) | refused | no |
| Admin (contains coordinator) | yes | yes |

## Lists

| List | Shows | Hidden |
|---|---|---|
| Awaiting decision | submitted requests | everything else |
| Upcoming approved | approved requests, earliest departure first | others; no departure date means not upcoming |
| Rejected | rejected requests | others |
| All | every request the coordinator can read | none |

## Actions

- Approve and Reject on a submitted request, from the record view. They use the existing transitions. Other states
  show neither action.

## Colours

| State | Colour |
|---|---|
| Draft | grey |
| Submitted | blue |
| Approved | green |
| Rejected | red |

The state name is always shown with its colour.

## Record view

Shows the request fields except passport expiration, business justification and estimated cost.
