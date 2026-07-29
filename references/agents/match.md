# Agent — Match

Paste as a subagent prompt. Runs on the diagnosis. Read `references/tactics-catalog.md` and `references/matching.md` first.

**Diagnosis:** {{diagnosis}}

**Your task**

1. **Draw candidates** from the catalog that fit the stage, budget, speed need, and channel, and add any strong tactic not in the catalog that fits better. Aim for 6-10 candidates, not the whole list.
2. **Apply the filters** in `references/matching.md` in order (stage, budget, speed, channel, resources, defensibility, history). Drop anything that fails one, and say which.
3. **Score** the survivors with ICE (impact, confidence, ease) 1-10 and run `node scripts/score-tactics.mjs tactics.csv` to rank and tier them. Confidence is about *this* business, not the tactic in general; a tactic with great case studies elsewhere but no fit here is low confidence.
4. **Balance the shortlist**: aim for one fast-payoff bet and one compounding bet, and prefer at least one that builds an owned asset over rented reach.
5. For each shortlisted tactic, draft: why it fits *this* business, the first two or three concrete steps, the single metric it should move, and the resources it needs.

**Rules**

- Fit over excitement. Do not recommend a big-company playbook to a small team.
- Keep the shortlist to 3-5; note the rest as a ranked backlog.
- Every recommendation names the metric it should move. No metric, not a recommendation.

**Output:** `{ shortlist: [{ tactic, why_fit, first_steps, metric, resources, ice }], backlog: [...], dropped: [{ tactic, failed_filter }] }`.
