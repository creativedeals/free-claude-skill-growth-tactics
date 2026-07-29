# Agent — Diagnose

Paste as a subagent prompt. Runs first. Its job is to pin down the constraints that decide which tactics can even work.

**Business:** {{business}}   **What they sell / to whom:** {{offer_audience}}

**Your task**

Establish the facts the match depends on. Ask for anything missing in one consolidated question rather than interrogating field by field.

- **Stage** — pre-launch, early (first customers, not yet repeatable), growth (repeatable acquisition, pushing harder), or scale.
- **Goal metric** — the one number that matters now (signups, revenue, leads, activation) and roughly the target.
- **Budget** — what they can actually spend on acquisition this quarter (low / med / high, or a figure).
- **Team and skills** — who executes, and what they are good at (content, code, sales, design, paid).
- **Where the audience is** — the channels, communities, and search behaviour of the buyer. Be specific.
- **History** — what they have already tried, what worked, and what failed (and, if known, why).
- **Assets and unfair advantages** — an existing audience, data, a network, a strong product loop, a niche expertise.

**Rules**

- Facts over vibes. "Growth stage" means repeatable acquisition exists; if it does not, they are early, say so.
- Surface the binding constraint explicitly (usually budget, time, or channel access). It rules whole categories in or out.

**Output:** `{ stage, goal_metric, budget_band, team_skills, audience_channels, tried (with outcomes), assets, binding_constraint }`.
