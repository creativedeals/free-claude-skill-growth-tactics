# Growth Tactics — Marketing Prioritisation & Growth Experiments Skill for Claude

> A free, open-source **growth marketing** planner as a Claude Skill. When growth stalls, it narrows the whole universe of **marketing tactics** down to the two or three that actually fit your stage, budget, and audience — diagnosing constraints first, scoring candidates with a dependency-free **ICE scorer**, then running a separate **adversarial** agent that cuts anything you cannot execute or measure. You leave with a focused **growth experiments** shortlist, not a menu.

Built for the moment every founder and marketer hits: the plateau. The problem is rarely a shortage of ideas — it is knowing which few to run now. This skill does the choosing, with reasons.

Free to use and share. Made by [CreativeDeals](https://creativedeals.nl).

---

## What it does

`growth-tactics` is an Agent Skill you drop into Claude Code (or any skill-aware AI assistant). Tell it what you sell, to whom, and where you are stuck, and it produces a prioritised growth plan:

- **Diagnose pass** — before anything is recommended, it pins down the constraints that decide what can work: stage, the one goal metric that matters, budget, team and skills, where the audience actually is, what has already been tried, and the binding constraint. Facts, not vibes.
- **Match & score pass** — it draws candidates from a broad **tactics catalog** (and adds strong ones beyond it), applies fit filters in order to narrow the field, then scores the survivors with **ICE** (impact / confidence / ease) via the bundled `score-tactics.mjs`. It deliberately balances one fast bet with one compounding, owned-asset bet.
- **Verify-fit pass — adversarial** — a *different* agent tries to kill each recommendation: can this team and budget actually execute it? Does the confidence hold for *this* business or just someone else's case study? Can the result be measured and attributed by the deadline? Is it rented reach dressed up as strategy? Doubtful execution or attribution gets cut or downgraded.
- **Prioritised shortlist** — 2-3 tactics to test now, each with why it fits you, first steps, a single metric, and a deadline; a ranked backlog; and a "considered and cut" list that shows the reasoning. The raw ICE scores ship as an appendix.

Most "marketing ideas" prompts hand you a long list and leave the hard part — choosing — to you. This skill does the opposite: its job is to cut, not to list.

## Features

- ✅ **Constraint-first diagnosis** — stage, goal, budget, team, channel, and history rule whole categories in or out before anything is suggested
- ✅ **Broad tactics catalog** — candidates by category with fit cues, used as a seed and not a ceiling
- ✅ **Real ICE scorer** — dependency-free Node.js (18+) ranking on impact, confidence, and ease
- ✅ **Adversarial verify-fit agent** — the agent that recommends never signs off its own list
- ✅ **Focus over options** — output is a 2-3 tactic shortlist, never a catalog
- ✅ **Owned-asset bias** — prefers list, content, community, and product-loop bets over rented reach
- ✅ **Every bet gets a number** — one metric and a deadline per live tactic, or it is a hobby
- ✅ Runs the diagnose, match, and verify passes in **parallel with subagents**, or sequentially without

## Requirements

- An AI assistant that can read a skill folder — [Claude Code](https://claude.com/claude-code) or any Agent Skills host.
- **Node.js 18+** for the ICE scorer. No dependencies, no build step.

## Installation

Drop the `growth-tactics/` folder into your skills directory and reload:

```bash
# Claude Code
git clone https://github.com/<your-username>/growth-tactics.git \
  ~/.claude/skills/growth-tactics
```

After that you can invoke it as `/growth-tactics`, or simply ask what to try next in plain language.

## Usage

Tell it what you sell, where you are stuck, and what you have already tried:

```
Use the growth-tactics skill. We're an early-stage <what> selling to <who>. Goal: more signups. Budget: low. We've tried <X> (didn't work) and <Y> (some traction).
```

You get a shortlist: 2-3 tactics to test now, each with why it fits you, the first steps, a metric and a deadline, plus a ranked backlog and a "considered and cut" list that shows the reasoning.

Rank a set of tactics you already have in mind, standalone:

```bash
# ICE score a CSV of candidate tactics (impact / confidence / ease)
node scripts/score-tactics.mjs tactics.csv
```

## What's inside

```
growth-tactics/
  SKILL.md                     Orchestrator: diagnose -> match & score -> verify fit -> shortlist
  references/
    tactics-catalog.md         Broad catalog of tactics by category, with fit cues (a seed, not a ceiling)
    matching.md                How to narrow the catalog by stage, budget, channel, defensibility
    report-format.md           The shortlist spec (test-now, backlog, considered-and-cut)
    agents/
      diagnose.md              Establish the constraints that decide what can work
      match.md                 Draw and filter candidates, score with ICE
      verify-fit.md            Adversarial: can they actually run and measure it?
  scripts/
    score-tactics.mjs          ICE scorer (impact / confidence / ease)
  README.md
  LICENSE.md
```

## FAQ

**What does this skill actually output?**
A focused shortlist: 2-3 growth tactics to test now — each with why it fits your business, first steps, a metric, and a deadline — plus a ranked backlog and a "considered and cut" list. Not a long menu of ideas.

**How does it decide which tactics to recommend?**
It diagnoses your constraints first (stage, goal, budget, team, channel, history), matches candidates from a broad catalog, scores the survivors with ICE, then runs a separate adversarial agent that cuts anything you cannot execute or measure.

**Does a high ICE score mean the tactic will work?**
No. Confidence is a guess until a small test replaces it with data. A high score is a reason to test something cheap and high-confidence first, not proof that it works.

**Will it run the marketing for me?**
No. It selects and sequences tactics; it does not execute them. Pair it with channel-specific skills — content, email, outreach — to actually run the experiments.

## License

Free to use. See [`LICENSE.md`](LICENSE.md). Made and shared by [CreativeDeals](https://creativedeals.nl) — a commission-free marketplace for websites, domains, and digital services.

---

<sub>**Keywords:** growth marketing · marketing tactics · growth experiments · growth strategy · marketing prioritisation · ICE scoring · growth hacking · go-to-market · marketing channels · startup growth · customer acquisition · marketing plan · growth plateau · A/B testing · Claude Skill · Claude Code · Agent Skills · Anthropic · marketing ideas · growth planning tool</sub>
