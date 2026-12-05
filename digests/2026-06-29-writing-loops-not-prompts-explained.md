---
date: 2026-06-29
url: https://rico.codes/loops-not-prompts
tags: [ai, devex, engineering]
rating: 5
---

## [Writing Loops, Not Prompts, Explained](https://rico.codes/loops-not-prompts)

**Summary**
"Stop prompting agents, write loops that prompt them" became a popular slogan in mid-2026 (Peter Steinberger, Boris Cherny, Addy Osmani). This post makes the idea precise: a loop is intent plus context plus an action, an evaluator, memory and a stop condition — a way to keep doing a class of work until a condition is met, stopping to ask a human only when judgment is needed. The scarce resource it protects is your attention, not model intelligence. The author gives a break-even formula for deciding whether a loop is worth building: expected uses × probability it keeps working × (attention saved + risk avoided) must exceed the build cost, minus ongoing maintenance as tools and models change. A loop with a weak evaluator and rare use is just an expensive prompt.

**Key takeaways**
- Build a loop when work repeats, the stop condition is clear and the evaluator is strong; otherwise a normal prompt is fine.
- Rough maths: P × N × (S + R) > F — e.g. a 90-minute shipping skill pays off after about eight PRs.
- Start with boring repeated pain (CI-failure triage, pre-PR checks, stale-branch reports, "I've said this twice — put it in AGENTS.md or a skill"), not "run until my product is good".

**Importance** ★★★★★ (5/5)
*The clearest practical framework seen so far for when to move agent steering into skills, scripts, tests and scheduled loops.*

**Read in full?** Read in full
*The full post has the continuous cost model, a Codex goal pattern and a list of first loops worth building.*

*Found via Przeprogramowani newsletter ("Jak pisać pętle zamiast promptów, i kiedy to się opłaca").*
