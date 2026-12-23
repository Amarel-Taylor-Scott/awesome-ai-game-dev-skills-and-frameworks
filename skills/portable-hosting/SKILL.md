---
name: portable-hosting
description: Keep a game or service portable so it can move between cloud providers, a container and a plain server. Use before choosing a host, or when a bill or a grant changes the plan. Formerly one-core-many-hosts.
---

# One core, many hosts

- The rules of rooms, turns and storage live in `core` and know no cloud.
- An adapter for each host is thin: it takes a request, calls the core, gives an answer.
- The same tests run against every adapter.
- One command publishes, and it opens the page in a real browser before and after.
- Know the price of every call before a loop makes it.
