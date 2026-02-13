---
title: Orbital Sensor Mesh
summary: Low-power telemetry network that collects and visualizes distributed sensor data with fault-tolerant routing.
tech:
  - C++
  - FreeRTOS
  - LoRa
  - MQTT
  - Python
image: /images/projects/orbital-sensor-mesh.svg
imageAlt: Abstract orbital network diagram for the Orbital Sensor Mesh project.
repoUrl: https://github.com/your-username/orbital-sensor-mesh
liveUrl: https://example.com/orbital-sensor-mesh
order: 1
---

This project explores how a distributed sensing platform can remain stable under intermittent links and constrained power budgets.

## What I built

- Custom firmware scheduler for periodic telemetry and event-driven transmission
- Health-check watchdogs for self-recovery in remote nodes
- Python pipeline to validate packet integrity and trend data quality

## Why it matters

The architecture prioritizes reliability first, then throughput, which made the network practical for long-running deployments.