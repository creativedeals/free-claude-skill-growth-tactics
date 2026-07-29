---
name: growth-tactics
description: When growth stalls, narrow the whole universe of marketing tactics down to the few that actually fit your stage, budget, and audience, and are worth testing now. Use when asked what marketing to try next, how to grow, which channel to pick, or for a prioritised list of growth experiments. Diagnoses constraints, matches tactics from a broad catalog, scores them with ICE, and adversarially cuts anything the business cannot execute or measure.
license: See LICENSE.md
---

# Growth Tactics

A stalled business does not need a long list of things it could do; it needs the two or three that fit its stage, budget, and audience, and that it can actually run and measure. This skill diagnoses the constraints, matches tactics from a broad catalog (and beyond it), scores them, and then a separate agent cuts anything that would waste scarce time and money, so you leave with a focused shortlist, not a menu.

## When to use

Trigger for "what should we try to grow / we've plateaued / which channel / give me growth experiments / marketing ideas". For a quick ranking of tactics you already have in mind, run `scripts/score-tactics.mjs` on its own.

## Inputs

- **business** — what it sells and to whom (required).
- **stage, goal, budget, team** — where it is, the one metric that matters, what it can spend, who executes. The skill asks for what is missing.
- **history** — what has been tried and how it went; this rules tactics in and out.

## Run order

**1. Diagnose** (`references/agents/diagnose.md`). Pin down the constraints that decide what can work: stage, goal metric, budget, team and skills, where the audience is, what has been tried, and the binding constraint. Facts, not vibes.

**2. Match** (`references/agents/match.md`). Draw candidates from `references/tactics-catalog.md` (and add strong ones not in it) that fit, apply the filters in `references/matching.md` in order, then score the survivors with ICE (`scripts/score-tactics.mjs`). Balance one fast bet with one compounding, owned-asset bet.

**3. Verify fit — adversarial** (`references/agents/verify-fit.md`). A *different* agent tries to kill each recommendation: can they actually execute it with this team and budget? does the confidence hold for *this* business or just for someone else's case study? can the result be measured and attributed by the deadline? is it rented reach masquerading as strategy? Doubtful execution or attribution gets cut or downgraded.

**4. Synthesise.** Only survivors reach the shortlist (`references/report-format.md`): 2-3 tactics to test now, each with first steps, a metric, and a deadline, a ranked backlog, and a "considered and cut" list that shows the reasoning.

## Principles

- **Focus beats options.** Two or three tactics run well beat ten run badly. The output is a shortlist, never a catalog.
- **Fit beats excitement.** Recommend the tactic that fits this business's stage and resources, not the exciting big-company playbook.
- **Verify before you commit.** The agent that recommends never signs off its own list. Anything unexecutable or unmeasurable is cut.
- **Every bet has a number.** Each live tactic gets one metric and a deadline, or it is a hobby.
- **Own where you can.** Prefer tactics that build an owned asset (list, content, community, product loop) over rented reach; use rented reach for fast wins, not as the whole plan.

## Output

One Markdown shortlist (`references/report-format.md`): 2-3 "test now" tactics with why-it-fits, first steps, metric and deadline, and resources; a ranked backlog; a "considered and cut" list with reasons; and a short "how to run it" note. The raw ICE scores are an appendix.

## What this skill will not do

- It will not hand you a long menu. Its job is to cut, not to list.
- It will not recommend a tactic you cannot execute or measure just because it works elsewhere.
- It will not run the tactics; it selects and sequences them. Pair it with channel-specific skills (content, email, outreach) to execute.
