---
title: "Who paid for the cables, and who owns them"
nav: Cable ownership and money
slug: /cables/ownership
group: Infrastructure
order: 30.5
card: "System by system: the owners, the Philippine partner, what it paid, and who owns the landing station."
asof: 2026-12-12
summary: "Several of the largest international systems reaching the Philippines are financed by consortia led by US hyperscalers. Philippine telecom companies buy into these systems, mainly by paying for fibre pairs and building the landing stations, and the government has built two landing stations itself. A 2025 law now lets foreign companies own landing stations directly."
key:
  - {f: cab2.pldt_jupiter, l: "PLDT's Jupiter stake"}
  - {f: cab2.converge_bifrost, l: "Converge's Bifrost stake"}
  - {f: cab2.lbi_cost, l: "Government's Luzon Bypass cost"}
  - {f: cab2.pipeline, l: "Planned through 2029"}
---

## How a cable is owned

A submarine cable has three layers of ownership, and they are often held by different companies:

- **The wet segment**, the cable on the seabed, is owned by a consortium or by one company. Owners split the cost and receive fibre pairs in proportion.
- **The branch**, the spur off the trunk to a Philippine beach, may belong to a different owner from the trunk.
- **The landing station**, the building where the cable meets the land network, is owned by a "landing party". Before the 2022 Public Service Act amendments and the 2025 Konektadong Pinoy Act, landing parties were Philippine carriers holding congressional franchises, or the state itself (BCDA). The landing party may also own the stretch of cable in Philippine territorial waters, as Globe does for TPU.

A Philippine company can also hold capacity without owning anything, by buying a long-term right to use a fibre pair (an "IRU"). So the question "who owns the cable" usually has several answers.

## System by system

| System | Owners | Philippine party and stake | Landing station owner |
| --- | --- | --- | --- |
| Jupiter (to US and Japan) | {{f:cab2.jupiter_owners}} | PLDT: {{f:cab2.pldt_jupiter}} | PLDT (Daet) |
| Bifrost (to US, Indonesia, Singapore) | {{f:cab2.bifrost_trunk}}; {{f:cab2.bifrost_davao}} | Converge: {{f:cab2.converge_bifrost}} | {{f:cab2.converge_cls}} |
| Apricot (Japan to Singapore) | {{f:cab2.apricot_owners}} | PLDT: {{f:cab2.pldt_apricot}} | PLDT (Baler, Digos) |
| Asia Direct Cable | {{f:cab2.adc_owners}} | PLDT: {{f:cab2.pldt_adc}} | PLDT (Batangas) |
| AAG | Consortium | PLDT: {{f:cab2.pldt_aag}} | PLDT (La Union) |
| SEA-H2X | {{f:cab2.seah2x_owners}} | Converge: {{f:cab2.converge_seah2x}} | Converge (La Union) |
| PLCN (to US) | {{f:cab2.plcn_owners}} | Government landing party | BCDA (Baler) |
| TPU (to US, Taiwan) | {{f:cab2.tpu_owner}} | {{f:cab2.tpu_landing}} | Innove/Globe (Claveria; branch {{f:cab2.tpu_branch_km}}) |
| Candle (planned, {{f:cab2.candle_year}}) | {{f:cab2.candle_owners}} | Globe: {{f:cab2.globe_candle}}; InfiniVAN: {{f:cab2.infinivan_baler}} | Globe (Nasugbu), InfiniVAN (Baler) |

The full Bifrost system cost is estimated at {{f:cab2.bifrost_cost}}. Most owners do not publish what their share cost; where a figure appears above, it is the Philippine company's own disclosure. Stakes are not comparable across rows: some buy trunk pairs, some buy only a branch, and some include building a station.

## Who owns the landing stations

- PLDT: {{f:cab2.stations_pldt}}.
- Globe: {{f:cab2.stations_globe}}.
- Converge: {{f:cab2.stations_converge}}.
- Government (BCDA): {{f:cab2.stations_bcda}}.
- {{f:cab2.etpi}} is a further landing party.

The landing station is where a country exercises control: it is the point where a regulator can license, inspect or cut a connection. Three private telecom groups hold most of them; the state (BCDA) holds two, and InfiniVAN is adding open stations.

## What the government paid for

The state's main direct spending on international cables is the **Luzon Bypass Infrastructure**. Under an agreement signed on {{f:cab2.lbi_signed}} by DICT, BCDA and Facebook, BCDA spent {{f:cab2.lbi_cost}} to build {{f:cab2.lbi_parts}}, linked by a land corridor of {{f:cab2.lbi_km}}. In return, Facebook (now Meta) provides the government {{f:cab2.lbi_capacity}}. The design lets traffic cross Luzon by land from the Pacific side to the South China Sea side instead of going around the north through the Luzon Strait, which has {{f:cab2.lbi_strait}}. In 2026 BCDA signed a {{f:cab2.poro_lease}}.

The government also owns a domestic backbone. Its first phase covers {{f:cab2.nfb1}}. The fourth and fifth phases, into the Visayas and Mindanao, are budgeted at {{f:cab2.nfb45}}; the design-and-build package had its {{f:cab2.nfb_rebid}}.

## The 2025 law

{{f:cab2.kpa}}. Under it, {{f:cab2.kpa_landing}}. This removes the legal need for a Philippine partner, though hyperscalers still mostly use one in practice. A PLDT presentation at the PTS26 conference put the pipeline at {{f:cab2.pipeline}}.

{{box:steelman}}
Supporters of the old franchise rule argued that requiring a Philippine landing party kept a domestic company accountable for every gateway and gave local carriers a share of the value. Supporters of the new law argue that the franchise rule limited competition to three incumbents and slowed new landings. Both are arguments about outcomes that will take years to observe.
{{/box}}

{{box:caveat}}
Consortium shares change through resale and swaps, and many contracts are private. The table records disclosed positions as of the dates in the sources, not a complete legal ownership map.
{{/box}}

{{box:change}}
Publication of hyperscaler cost shares, the first foreign-owned landing station licensed under the new law, or a sale of a landing station would change this page.
{{/box}}
