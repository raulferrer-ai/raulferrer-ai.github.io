---
title: Mobile Tech Lead — from iOS architecture to Harness Engineering for native
  apps
published: '2026-11-12'
source: personal-blog
originalUrl: https://raulferrergarcia.com/posts/mobile-tech-lead-harness-engineering/mobile-tech-lead-harness-engineering/
language: en
categories:
- Mobile Tech Lead
tags:
- Harness Engineering
- AI Agents
- Mobile
- Tech Leadership
- App Development
featured: true
subtitle: How I went from leading mobile teams to building shared harnesses that let
  AI agents ship iOS and Android apps faster.
description: 'I''m a Mobile Tech Lead and former iOS architect. After studying AI,
  I now focus on Harness Engineering: shared harnesses that enable AI agents to build
  dual-native mobile apps (SwiftUI + Jetpack Compose) with alignment, quality, and
  speed.'
cover: /images/articles/mobile-tech-lead-from-ios-architecture-to-harness-engineering-for-native-apps/mobile-tech-lead-harness-engineering.jpg
coverInContent: false
pinned: true
sourcePath: src/content/posts/mobile-tech-lead-harness-engineering/mobile-tech-lead-harness-engineering.md
---

I spent most of my career as a mobile engineer and Tech Lead. I built native iOS apps, led teams, and wrote [*iOS Architecture Patterns* (Apress)](https://www.amazon.com/iOS-Architecture-Patterns-VIPER-Swift-ebook/dp/B0BS62BNF6). My world was VIPER, Clean Architecture, modularization, and everything that makes a native app reliable, observable, and maintainable at scale.

Then I started studying AI — LLMs, RAG, evaluation, observability, the EU AI Act. I applied the same engineering rigor I used in mobile to AI systems in production. And I reached a conclusion that changed everything: the bottleneck in production AI is rarely the model itself. It's everything around it — data pipelines, retrieval layers, evaluation, user flows, and real-world constraints.

That insight led me to where I am now. I focus on **Harness Engineering**.

The idea is simple. Instead of sharing code between iOS and Android — the old cross-platform compromise — you share the *knowledge required to build the product*. You write specifications, business rules, acceptance criteria, agent permissions, and "definition of done" criteria once. Two agents — one writing SwiftUI, one writing Jetpack Compose — work from the same source of truth. Both implementations evolve in the same direction without duplicating effort.

I explored this with [Leafly](https://github.com/raulferrer-ai/Leafly), a plant-care app I built with two fully native implementations coordinated by a shared engineering harness.

This blog is my working record of what breaks, what works, and what that means for mobile teams. If you lead iOS and Android engineers and you want to ship faster with AI agents without losing quality or alignment, this is for you.
