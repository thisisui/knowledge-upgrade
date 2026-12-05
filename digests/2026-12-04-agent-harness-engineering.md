---
date: 2026-12-04
url: https://www.deeplearning.ai/the-batch/issue-382
tags: [ai, agents, learning]
rating: 4
---

## [Agent Harness Engineering (The Batch #382)](https://www.deeplearning.ai/the-batch/issue-382)

**Summary**
Andrew Ng's letter launches "Agent Harness Engineering", a free, roughly one-hour DeepLearning.AI course. He defines an agent harness as the code around an LLM that supplies context, tools and guardrails, a pattern that has become reliable since models got strong enough to be asked "what next?" in a loop. The running example is a file-organizer agent for a messy Downloads folder, given tools to list, read, create and move files; the course adds guardrails (keeping API keys away from the model) and a simple memory of user preferences, and shows how the same pattern yields coding, support or deep-research agents. A new Practice Build environment has you prompt a coding agent to build the harness on the open-source OpenWorker Harness SDK while an "AI Andrew" guide gives hints. The rest of the issue covers GPT-6.2 Astra, a Claude-assisted proof of the Generalized Riemann Hypothesis, the Java4Shell bug found with Codex, and physics checks for AI video.

**Key takeaways**
- Harness = LLM + context + tools + guardrails + memory, run in a loop.
- Guardrails include keeping secrets out of the model's reach, not just filtering outputs.
- Memory of user preferences is a first-class harness component.
- The course is built to be done hands-on with a coding agent, mirroring how harnesses are now built.

**Importance** ★★★★☆ (4/5)
*A quick, structured way to build your own harness end to end — the foundation under Claude Code-style tools.*

**Read in full?** Yes — read in full
*Read the letter and take the one-hour course; the hands-on build is the value.*

*Found via The Batch.*
