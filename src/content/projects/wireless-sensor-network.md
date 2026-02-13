---
title: Wireless Sensor Network
summary: Networking and interface for wireless sensors using ESP32 and the ESP-IDF framework.
tech:
  - C++
  - FreeRTOS
  - EspNow
  - UART
  - Microcontrollers
images:
  - src: /images/projects/fps_sensor.jpg
    alt: Sensor attached to wood.
repoUrl: private
liveUrl: none
order: 1
---

Wirelessly networked sensors which can be interface with using a mobile app.

## What I built

- Flutter mobile app that uses host device WiFi to connect to a base station which controls all sensors
- Custom protocol for sensor and base station communication
- Millisecond accurate timing on sensors utilizing embedded real time practices

## Why it matters

As the world becomes more automated, sensor communication and functionality will be critical for real-time decision making in infrastructure, manufacturing, agriculture, and public safety. This project demonstrates how a wireless sensor network can deliver reliable data across distributed nodes despite power, range, and connectivity constraints. Designing for low power, fault tolerance, and scalability is essential for the next generation of IoT and autonomous systems.
