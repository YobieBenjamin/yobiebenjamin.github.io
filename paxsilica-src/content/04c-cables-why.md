---
title: "Why the cables matter for data centers and space"
nav: Why cables matter
slug: /cables/why-it-matters
group: Infrastructure
order: 30.7
card: "Data centers, outages, the domestic backbone, and what satellites and launch actually need."
asof: 2026-12-12
summary: "Data centers are built where international bandwidth arrives, and the Philippines' international bandwidth arrives at a handful of coastal stations that have failed together before. Satellite services and a launch industry also depend on fibre on the ground, though the link is less direct than for data centers."
key:
  - {f: cab2.hato, l: "Cables cut in one 2017 typhoon"}
  - {f: cab2.sg_cut, l: "Most recent major cut"}
  - {f: cab2.pdscn, l: "Largest domestic subsea network"}
  - {f: cab2.grs, l: "Satellite ground stations"}
---

## Data centers follow the landing stations

A data center sells two things: power and connectivity. Without international capacity it can only serve local users, and even those need content that is stored abroad. This is why operators quote both together. PLDT designed its hyperscale site with {{f:cab2.vitro}}: several separate fibre routes in, so one cut does not isolate the building. PLDT also described Jupiter as giving it leverage to negotiate with {{f:cab2.jupiter_leverage}}.

Three practical consequences follow:

1. **Distance to a landing station adds cost and risk.** Every kilometre of land fibre between a landing station and a data center is a route that can be dug up. The Philippines' modern trans-Pacific systems land in Bicol, Aurora, La Union, Batangas and Davao, while most data center capacity is in Metro Manila and Calabarzon.
2. **Diversity matters more than raw capacity.** A data center serving cloud customers needs at least two systems on separate routes. Capacity on one cable is not resilience.
3. **The domestic backbone decides which sites work.** Cables land on the coast; the land network carries the traffic inland. The proposed Pax Silica zone in Central Luzon has no landing of its own and depends on land links to La Union, Baler or Batangas.

## The record of failures

- During Typhoon Hato in August 2017, {{f:cab2.hato}} cables to Hong Kong were cut.
- On {{f:cab2.sg_cut}}.
- A cable damaged in the September 2025 Cebu earthquake was repaired {{f:cab2.cebu_repair}}.

Repairs need one of a small number of cable ships, which serve the whole region. The Luzon Strait is both an earthquake zone and a typhoon track, and it is the shortest path north. The Luzon Bypass was built for exactly this reason: {{f:cab2.lbi_strait}}.

## The domestic backbone

The country is about seven thousand islands, so much of its "domestic" fibre is also under the sea:

- {{f:cab2.pdscn}}.
- Converge's own network has {{f:cab2.cdscn}}.
- PLDT, Globe and Converge have put forward {{f:cab2.domestic500}}.
- The government's backbone: {{f:cab2.nfb1}} in its first phase; later phases budgeted at {{f:cab2.nfb45}}, with the {{f:cab2.nfb_rebid}}.

## Space: what is shown, and what is not

**Shown.** Satellites deliver data to the ground at ground stations, and the ground stations pass it on over fibre. The Philippine Space Agency's PEDRO Center runs {{f:cab2.grs}}; the Davao station cost {{f:cab2.grs_davao}}. Starlink operates a gateway at {{f:cab2.starlink_gw}}, and {{f:cab2.spacex_fiber}}. A launch range needs {{f:cab2.launch_net}}, so that tracking stations, range safety and customers receive data in real time.

**Not shown.** No source found describes the fibre needs of a specific Philippine launch site, because none exists yet; the only launch activity on record is a planned sounding rocket (see the timeline). The claim that cables are essential to a future Philippine launch industry is reasonable, because ranges and customers sit on fibre networks, but it is an inference, not a documented requirement.

{{box:steelman}}
A sceptic would say the space link is overstated: a launch range moves modest volumes of telemetry that a single domestic fibre or a satellite relay can carry, so international cables matter little to it. The case for cables is stronger for satellite data businesses, which move large image archives to customers abroad, than for launch itself.
{{/box}}

{{box:caveat}}
Distances from landing stations to data centers are stated qualitatively; no published survey gives the route lengths. Outage lists are the publicly reported events, not a complete record.
{{/box}}

{{box:change}}
A data center announced next to a landing station, a published repair-ship arrangement for Philippine waters, or a named launch site with stated connectivity plans would change this page.
{{/box}}
