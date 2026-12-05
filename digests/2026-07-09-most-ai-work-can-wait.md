---
date: 2026-07-09
url: https://tomtunguz.com/ai-execution-routing/
tags: [ai, engineering, business]
rating: 4
---

## [Most AI Work Can Wait](https://tomtunguz.com/ai-execution-routing/)

**Summary**
Tomasz Tunguz argues that teams building agents choose the model first when it should be the last decision. What matters is routing: get it right and 70–80% of traffic can run on near-free local models or async batch models that cut spend by 90%+. He splits routing into three layers: a skill classifier that turns a request into a concrete operation (a language problem), a router that picks a model tier from that label and features like complexity, context size and past success (a scheduling problem), and a model selector that picks the cheapest model meeting a confidence threshold. Keeping them separate lets you A/B models per operation.

**Key takeaways**
- Decide architecture and routing before choosing models.
- Separate intent classification from routing so models can be compared per task.
- Most work doesn't need real-time frontier inference — queue it or run it locally.

**Importance** ★★★★☆ (4/5)
*A clear cost model for production agent systems.*

**Read in full?** Read in full
*Short and directly applicable to agent architecture.*

*Found via Sidebar.io.*
