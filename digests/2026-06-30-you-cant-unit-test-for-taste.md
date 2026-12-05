---
date: 2026-06-30
url: https://dev.karltryggvason.com/you-cant-unit-test-for-taste/
tags: [ai, engineering]
rating: 3
---

## [You Can't Unit Test for Taste](https://dev.karltryggvason.com/you-cant-unit-test-for-taste/)

**Summary**
Karl Tryggvason added points of interest (castles, parks, monuments) along the virtual running routes in his app In the Long Run, building a data pipeline with Claude Code from the GeoNames dataset, Wikipedia links, Parquet files and DuckDB. He worked from a project plan and a spec per milestone, starting fresh agent sessions with condensed context because long contexts degraded the agent's work. An LLM ended up as one ranking signal among others rather than the whole feature, and it hallucinated along the way. The hardest part was evaluation: different routes needed different parameters, tuning for one route broke others, and with no ground truth for what is "interesting", there are no red/green tests for taste.

**Key takeaways**
- Plan per milestone and start new agent sessions with short, condensed context; big contexts hurt quality.
- Watch for agents skipping your process (e.g. writing code before the spec you asked to approve) and for hallucinated details.
- For subjective, messy-data features, expect per-case parameters, manual overrides and human judgment rather than pass/fail tests.

**Importance** ★★★☆☆ (3/5)
*A grounded account of working with a coding agent on a data feature, with honest limits.*

**Read in full?** Summary is enough
*The summary keeps the lessons; the full post adds pipeline details specific to GeoNames.*
