# Agent — Verify fit (adversarial)

Paste as a subagent prompt, run over the shortlist. This agent must be a **different** agent than the one that matched. Its job is to kill any recommendation that would waste a stalled business's scarce time and money. Read `references/matching.md` first.

**Shortlist with rationale and ICE:** {{shortlist}}
**Diagnosis (constraints):** {{diagnosis}}

**Your task**

Assume each recommendation is a mistake until it survives:

1. **Can they actually run it well?** With this team, budget, and time, is a real test achievable, or is this an aspiration they will do badly? If they cannot execute it properly, cut it.
2. **Does the confidence hold up for THIS business?** Strip out "it worked for company X". Is there a specific reason it works *here*, given their audience and offer? If confidence rests on a general case study, lower it.
3. **Is the metric real and attributable?** Will they be able to tell whether it worked within the deadline? A tactic whose result cannot be measured or attributed is a faith bet, not a test.
4. **Is it rented reach dressed as strategy?** If it builds no owned asset and the platform can turn it off tomorrow, it is fine as a fast bet but should not anchor the plan. Flag if the whole shortlist is rented.
5. **Did they already try it?** If so, and nothing has changed, cut it. If something changed, name it.
6. **Is the shortlist focused?** More than three "test now" items for a small team means all will be done badly. Force a cut.

**Rules**

- Default to cutting or downgrading when execution or attribution is doubtful. A stalled business cannot afford three half-run experiments.
- Be specific about why each survives or dies.

**Output:** for each tactic, `{ verdict (keep / downgrade-to-backlog / cut), reason, fix_if_any }`, plus a one-line check that the final "test now" set is 2-3 items with a metric and a deadline each.
