---
title: Submarine cables, and why the Philippines matters
nav: Submarine cables
slug: /cables
group: Infrastructure
order: 30
card: "Twelve systems in service, who owns them, and the trans-Pacific route."
asof: 2026-11-24
summary: "The Philippines has twelve international cable systems in service and more being built. US hyperscalers own more of the design capacity landing there than Chinese state carriers do, and US regulators have blocked Hong Kong landings, which makes the country a non-China path across the Pacific."
key:
  - {f: cab.inservice, l: "Systems in service"}
  - {f: cab.us_tbps, l: "US-hyperscaler capacity"}
  - {f: cab.cn_tbps, l: "PRC-carrier capacity"}
  - {f: cab.candle, l: "Largest planned system"}
---

## What lands where

International systems in service: {{f:cab.inservice}}. Landing areas: {{f:cab.landings}}. Press reports count {{f:cab.landings_reported}} landing stations; the register groups some stations by area.

{{map:ph_cables}}

## Who owns the capacity

{{chart:cable_owners}}

Who paid for each system, and who owns its landing station, is set out in {{u:/cables/ownership}}. Why the cables matter for data centers and space is in {{u:/cables/why-it-matters}}.

Of the active and planned systems landing in the Philippines, US hyperscalers are owners in {{f:cab.us_n}} with {{f:cab.us_tbps}} of design capacity, and Chinese state carriers in {{f:cab.cn_n}} with {{f:cab.cn_tbps}}. {{f:cab.hmn}}, and China Telecom holds {{f:cab.dito}} of DITO, a landing party. Reported trans-Pacific links between the Philippines and the US by 2025: {{f:cab.transpac_us}}.

{{chart:cable_largest}}

## Why the route matters

US regulators have refused Hong Kong landings: {{f:cab.hk_block}}. A proposed Thailand–US system routed via Manila is under study: {{f:cab.thus_km}}. Davao and Digos form the only metro area with three modern trans-Pacific systems. Central Luzon, where the proposed zone is, has no cable landing.

{{box:caveat}}
Cable position matters most for inference and interconnection, where users and networks need low delay. It matters little for AI training, which can run far from users. Design capacity is a whole-system figure, not the share that serves the Philippines.
{{/box}}

{{box:change}}
New systems entering service, ownership changes, or a US decision on additional Asian landings would change these totals. The register is re-checked when the news feed flags a cable story.
{{/box}}
