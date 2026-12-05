---
date: 2026-06-03
url: https://developer.chrome.com/blog/new-in-devtools-149
tags: [ai, tooling, devex]
rating: 4
---

## [What's New in DevTools (Chrome 149)](https://developer.chrome.com/blog/new-in-devtools-149)

**Summary**
Chrome 149 focuses on AI-assisted development. The Chrome DevTools MCP server and CLI for coding agents are now officially stable, so agents like Claude Code or Codex can inspect and debug pages through DevTools. Version 1.1.1 adds experimental page-defined debugging tools (sites can expose custom tools to agents in JavaScript), WebMCP debugging (agents can list and run a page's WebMCP tools), and custom HTTP header emulation such as auth tokens. Chrome also published "Modern Web Guidance", a set of agent skills that help coding agents use current web features while respecting a chosen Baseline target. Inside DevTools, the AI assistance panel now renders interactive widgets — Core Web Vitals, LCP breakdowns, thread activity — instead of plain markdown.

**Key takeaways**
- Connect your coding agent to Chrome DevTools via the now-stable MCP server/CLI so it can verify its own frontend work.
- Install the Modern Web Guidance skills to steer agents toward modern, Baseline-compatible web code.
- WebMCP and page-defined tools let your own site expose debugging tools to agents (still experimental).

**Importance** ★★★★☆ (4/5)
*Directly useful for configuring a frontend agent harness with real browser feedback.*

**Read in full?** Read in full
*The post links setup docs for the MCP server and the skills.*

*Found via Frontend Focus #744.*
