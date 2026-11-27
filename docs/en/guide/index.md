---
title: Features
description: Overview of SFMMM features — local mods, v1/v2 custom missions, save management, Workshop browsing and discussions, subscription records, notifications and settings, with quick links to each guide.
---

# Features

SFMMM is a **Tauri 2** Windows desktop app for the *Secret Flasher Manaka* series — especially *Secret Flasher Manaka 2*, the community's main version — offering an all-in-one mod management experience. This section covers every module; if you're new here, start with [Getting Started](/en/guide/getting-started).

## Local Mods

- [Mods](/en/guide/localmods/mods) — scan and manage BepInEx plugins with individual or batch enable/disable, Windows-style multi-select, one-click reveal in the file's directory, and automatic matching of local files to Workshop subscriptions.
- [Custom Missions v1 / v2](/en/guide/localmods/missions) — covers both mission folder ecosystems; auto-detects the BepInEx loader, v1/v2 mission plugins, Chinese font and mosaic-removal patch, installs them from multiple download points in one click, and checks Doorstop compatibility.
- [Save Management](/en/guide/localmods/saves) — scanning and managing game saves.

## Workshop

- [Cloud · Browse Mods](/en/guide/workshop/browse) — a cloud mod store with search, category filters, sorting, instant detail previews, multilingual descriptions, Markdown / rich-text media layouts and lightbox galleries, paired with one-click subscribe-and-install and updates.
- [Discussions](/en/guide/workshop/discuss) — a dedicated board with polls (single choice / multiple choice / number rating) and Discourse-style boosts; comments support threaded replies and image uploads.
- [Mine · Creator Workspace](/en/guide/workshop/my) — collaborative multilingual editing with a permission system for your mods.
- [Subscription Records](/en/guide/workshop/records) — downloads, extraction, hash verification and record-writing all run on the Rust backend, fully decoupled from page lifecycles, with real-time progress and cancellation anytime.

## Notifications & Settings

- [Notifications](/en/guide/notify) — four kinds of messages aggregated: Replies, Applications, Likes and Ratings. Unread badges drive the sidebar in real time, and clicking a notification jumps straight to the matching mod details or discussion floor.
- [Settings](/en/guide/settings) — game directory, UI language, light / dark / system themes, download sources and silent auto-update preferences.

::: tip Ready Out of the Box
A first-run wizard guides you through the game directory and interface language; the Launch Game button fires up the game in one click. Full two-way awareness between local and cloud — update detection and source-conflict fingerprint comparison included.
:::
