---
title: Flight Computer Test Rig
summary: Hardware-in-the-loop simulator for validating control logic against noisy sensor streams and timing drift.
tech:
  - Rust
  - Embedded Linux
  - CAN Bus
  - Bash
  - Grafana
image: /images/projects/flight-computer-test-rig.svg
imageAlt: Stylized mission console for the Flight Computer Test Rig project.
repoUrl: https://github.com/your-username/flight-computer-test-rig
liveUrl: https://example.com/flight-computer-test-rig
order: 2
---

The rig reproduces edge-case operating conditions so controller software can be tested before deployment to physical systems.

## What I built

- Deterministic playback engine for recorded and synthetic sensor traces
- Fault injection modes for packet drop, clock skew, and burst noise
- Metrics dashboard to compare expected vs observed control responses

## Why it matters

Testing with realistic failure patterns exposed hidden assumptions early and reduced integration risk.