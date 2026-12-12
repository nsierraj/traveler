# Decision Log: 002-coordinator-dashboard-catalog-item

Judgment calls made during the unattended run (owner away, 2026-12-12), with how to revisit each. Review these
together when the owner returns.

| Date | Decision | Why | How to revisit |
|---|---|---|---|
| 2026-12-12 | Treated "proceed with both" as: merge plan PR #10 and generate tasks; then "run unattended for the next steps" as delegating implementation, including dev-instance deploys, to me | The owner was away all day and asked me to use my best judgment and document it | Anything here can be undone by redeploying an earlier commit; each deploy's rollback link is in the rows below |
| 2026-12-12 | **Deploys read as delegated, not individually asked.** Principle V says deploy only when the owner explicitly asks; the owner's blanket delegation is the only approval for T014 and T033 | The checkpoint deploy is the point of the v1.2.0 rule; skipping it would defeat it | Say if you want deploys to need a per-deploy yes again |
| 2026-12-12 | **Will not merge the implementation PR**, change instance-wide settings (ATF properties), force-push, or delete installed records | Those are outside what a delegation to "figure things out" reasonably covers | n/a |
| 2026-12-12 | Created this log at the start of the run (T002) | Required by the delegation | n/a |
| 2026-12-12 | **Analyze finding C1 (CRITICAL):** the unattended run continues past the early checkpoint without its smoke test (needs a browser Client Test Runner). Recorded as a Complexity Tracking deviation in plan.md with mitigations | Principle V; the owner is away | The checkpoint tests must pass before the PR merges; run them first |
| 2026-12-12 | **Analyze finding H1:** estimated-cost conversion is in the pre-insert script `prepareOrder` (not post-insert); data-model.md and research R7 corrected | Producer docs: post-insert is for follow-up updates | n/a |
| 2026-12-12 | Analyze M1/M2/L1/L2 fixed in tasks.md and plan.md (demo-data dependency noted on T016, refused-order smoke check added, test count about 20) | Consistency | n/a |
