---
title: Async Video Chat App
summary: Cross-platform app where users share live moments through short videos that can be watched live or after the fact.
tech:
  - Flutter
  - HLS Streaming
  - Cloudflare Workers
  - Cloudflare R2
  - Supabase Realtime
  - PostgreSQL
images:
  - src: /images/projects/home_screen.jpg
    alt: Async Video Chat App Home Screen
  - src: /images/projects/recorder.jpg
    alt: Recorder and Playback screen
  - src: /images/projects/chat.jpg
    alt: Text chat screen
repoUrl: private
liveUrl: none
order: 3
---

A realtime social video app where clans can record, watch, chat, and react together with low-friction live and async communication.

## What I built

- Live + asynchronous video workflow (start live, finalize, upload segments, and playback)
- Realtime clan chat with reactions, read-state indicators, image sharing, and link previews
- Subscription and monetization flow (upgrade prompts, Stripe checkout/portal integration, entitlement-aware UX)
- Push notification pipeline for chat and video events using serverless workers + OneSignal
- Clan management features (ownership roles, invite links, member controls, and clan media/settings)

## Why it matters

It combines creation, communication, and retention into one cohesive experience, helping groups stay engaged while giving a clear path to paid upgrades.
