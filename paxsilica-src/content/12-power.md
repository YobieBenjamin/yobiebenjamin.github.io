---
title: "Power: can Luzon supply a multi-gigawatt zone, at what price, and by when?"
nav: Power
slug: /power
group: Power
order: 60
card: "Scale against the Luzon peak, reliability, the Clark connection, prices, and each source's limits."
asof: 2026-12-12
summary: "The zone's stated power need is a fifth to a third of Luzon's entire peak demand. Luzon's problem in 2026 was not capacity on paper but capacity that was actually available: a quarter of it was offline on the worst day. The line into New Clark City is sized for a fraction of the stated load, and Philippine power is among the most expensive in the region. Each of these can be solved, but none is solved yet."
key:
  - {f: pw2.luzon_peak, l: "Luzon peak, 2026"}
  - {f: pw2.zone3_share, l: "3 GW zone as share of peak"}
  - {f: pw2.unavail_share, l: "Capacity offline, red-alert day"}
  - {f: pw2.capas_mw, l: "Planned Capas substation"}
---

## The question

A data center or chip plant needs power every hour of the year, with backup for the hours the grid fails. For the proposed zone at New Clark City the questions are: how large is the load against the grid it joins; how reliable that grid is; whether power can physically reach the site; what it costs; and which new sources can be built in time. This page takes them in that order, then looks at each source.

## Scale: the zone against the Luzon grid

Luzon's peak demand in 2026 is {{f:pw2.luzon_peak}}, up from {{f:pw2.luzon_peak24}} in 2024. BCDA's estimates of the zone's need have moved between {{f:ps.power_5gw}} and {{f:ps.power_3gw}}.

| Zone load | Share of 2026 Luzon peak |
| --- | --- |
| 1 GW | {{f:pw2.zone1_share}} |
| BCDA's lower estimate | {{f:pw2.zone3_share}} |
| BCDA's earlier estimate | {{f:pw2.zone5_share}} |

For comparison, the DOE puts all Philippine data center demand at {{f:pw2.dc_load_doe}}. A single zone at BCDA's estimates would therefore be several times the whole national data center load, and would add demand that runs flat all day and night, unlike household load, which peaks in the evening.

The DOE's own planning frames the national challenge: installed capacity of {{f:pw2.installed26}} would need to reach {{f:pw2.installed40}} by 2040, a gap of {{f:pw2.cap_gap}}. Its scenario calls for {{f:pw2.need40}}. These national requirements were set before any multi-gigawatt zone was proposed.

## Reliability: capacity on paper versus capacity available

Luzon had its first red alert of 2026 in May. On the worst day in mid-May the grid had {{f:pw2.red_may14}}, because {{f:pw2.unavail_may14}} was offline, about {{f:pw2.unavail_share}} of the capacity that could otherwise have run. A month earlier the figure was {{f:pw2.unavail_apr16}}. On the first red-alert day the largest units out were {{f:pw2.ilijan}}.

Two readings of this record compete:

- **Not enough firm capacity.** The DOE and much of industry read the alerts as a shortage of reliable baseload. The DOE is pressing developers holding {{f:pw2.idle_coal}} of permitted coal capacity to build it or give it up.
- **Too much inflexible capacity.** ICSC argues the system has enough plants on paper, with {{f:pw2.inflexible}} of inflexible baseload, and that what is missing is storage and fast-ramping plant that can cover when a large unit trips.

Both readings agree on the consequence for a data center: on the worst days the grid cannot cover a large outage, so a site must carry its own backup for the full load, and the price of power in those hours spikes (see prices below).

{{box:steelman}}
The case that reliability is improving: the DOE expects no further alerts through the end of 2026, new solar-plus-storage at MTerra and new gas from Malampaya came on in the second half of the year, and the auctions have contracted large volumes for 2026–2029. The case that it is not: the plants that failed in 2026 include gas units less than ten years old, a single large outage still removes several percent of supply, and a multi-gigawatt load would absorb the margin new capacity adds.
{{/box}}

## Getting power to the site

The binding constraint for New Clark City may be the wires, not the plants.

- The ERC approved the Capas 230 kV substation at {{f:pw2.capas_erc}}. It consists of {{f:pw2.capas_spec}}.
- On this site's arithmetic, that is {{f:pw2.capas_mw}}: enough for the town, the existing city and a modest data center, not for a zone of several gigawatts.
- NGCP now plans a {{f:pw2.capas_new}} for the zone.
- ACEN's chief executive describes {{f:pw2.acen_tx}}.

NGCP's record on large lines is relevant. An ERC review counted {{f:pw2.ngcp_delays}}. The Hermosa–San Jose line, the main path for Bataan's power into Metro Manila, was {{f:pw2.hsj}}.

Options the government has named for the zone: {{f:pw2.doe_embedded}}; {{f:pw2.lng_pipe}}; {{f:pw2.nuke_ps}}. None has a contract, a site or a schedule.

## Prices

Retail power in the Philippines is among the most expensive in Asia. The national average residential rate was {{f:pw2.rate_avg}}; the typical Meralco household paid {{f:pw2.meralco_oct}} in October 2026; the average business tariff was {{f:pw2.rate_biz}} at the end of 2025. Large industrial buyers contract below these levels; one interested party's paper puts contracted large-load prices at {{f:dc.price_ll}}.

The spot market shows the reliability problem in price form. The 2025 average was {{f:pw2.wesm_2025}}. In 2026 it more than doubled from February to June:

{{chart:wesm_2026}}

The highest daily regional average in June reached {{f:pw2.wesm_peakday}}. In August, regional prices were {{f:pw2.wesm_aug}}. A data center buying on contract is shielded from most of this, but contract prices are set with these spot prices in view.

{{box:caveat}}
Retail and business rates include transmission, distribution, taxes and system-loss charges that a large load connected at high voltage would partly avoid. Comparisons with Singapore change month to month with fuel prices and exchange rates.
{{/box}}

## The generation mix and the plan

{{chart:genmix}}

Coal provided {{f:pw.coal_share}} of 2024 generation and {{f:pw2.coal25}}; renewables reached {{f:pw2.re25}}. The official target is {{f:pw2.re_target}}. A moratorium on new coal plants has carried an own-use exception for PEZA-registered locators since {{f:pw.coal_carveout}}.

Auctions are the main tool for new renewables. GEA-3 awarded {{f:pw2.gea3}}; GEA-4 awarded {{f:pw2.gea4}}. The first offshore wind auction, GEA-5, has a {{f:pw2.gea5_price}}; its {{f:pw2.gea5_status}}.

{{map:power}}

## Source by source

### Solar and storage

Philippine solar capacity factor runs {{f:pw.solar_cf}}. Serving a 1 GW load around the clock from solar alone would take {{f:pw.solar_1gw}} of panels on {{f:pw.solar_1gw_land}}, before storage and monsoon losses. This site's firm-power analysis puts monsoon overbuild at {{f:pw.overbuild}} and firmed cost at {{f:pw.firmed_cost}}; BloombergNEF puts utility solar at {{f:pw.bnef_solar}} and solar with four-hour storage at {{f:pw.bnef_storage}}.

The largest project is MTerra Solar in Nueva Ecija and Bulacan, planned at {{f:pw.mterra}} with {{f:pw.mterra_storage}} of storage. By mid-2026 it had {{f:pw2.mterra_p1}}, with {{f:pw2.mterra_cod}}. It is close to New Clark City by Philippine standards, but its output is already contracted.

### Natural gas

Gas is the only firm source that can be built at gigawatt scale within a few years, and it is imported. The Malampaya field's {{f:pw.malampaya}}: the new wells hold {{f:pw2.mp4_reserves}}. Measured against a single 1 GW round-the-clock load, that is {{f:pw2.mp4_years}} of supply, which shows how small domestic gas is against the zone's scale. The President compares {{f:pw2.gas_vs_lng}}.

LNG import capacity is {{f:pw2.lng_cap}}, with {{f:pw2.lng_use}}, so terminal capacity is not the near-term limit; turbines and fuel cost are. New heavy-duty gas turbines are sold out: GE Vernova's backlog and reservations reached {{f:pw.gev_backlog}}, with new slots in {{f:pw.gev_slots}}; Siemens Energy {{f:pw.siemens_backlog}}; Mitsubishi {{f:pw.mhi_backlog}}. Rebuilt aircraft-engine units are a stopgap: ProEnergy's PE6000 units of {{f:pw.pe6000_mw}} have delivered {{f:pw.pe6000_gw}}, with delivery quoted for {{f:pw.pe6000_delivery}}. The {{f:pw.hormuz}} showed the price exposure.

### Geothermal

Installed: {{f:pw.geo_mw}}, ranking {{f:pw.geo_rank}}. Fields are in Luzon (Tiwi, Mak-Ban, Bacon-Manito), Leyte, Negros and Mindanao (Mt. Apo). New projects take {{f:pw.geo_years}} and plants sit where the steam is, far from Clark. Flash geothermal uses {{f:pw.geo_water}}, about {{f:pw.geo_factor}} water than the coal-heavy grid.

### Wind

Installed wind is {{f:pw.wind_installed}}, all onshore. Offshore technical potential is {{f:pw.osw_potential}}, mostly in deep water that needs floating turbines. Turbines must be built for typhoons and earthquakes.

### Diesel

Diesel is the backup, not a supply. Large gensets take {{f:pw.genset_lead}} to deliver, and {{f:pw.diesel_backup_share}} of operators use diesel backup. Off-grid diesel tariffs run {{f:pw.diesel_tariff}}. Metro Manila diesel cost {{f:pw.diesel_price}} in August 2026 after peaking {{f:pw.diesel_peak}} in March. Oil was {{f:pw.oil_share}} of 2024 generation.

### Nuclear

A regulator now exists: {{f:pw.philatom}}. The official target for first nuclear power is {{f:pw.nuke_official}}, while the DOE's own nuclear director has given {{f:pw.nuke_director}}. Either date is after the zone's stated first phases. Details on the [carbon and nuclear page]({{u:/power/carbon-and-nuclear}}).

Build your own mix in the [firm-power calculator]({{u:/calculators/firm}}).

## What is not known

- No published load-flow study shows how many gigawatts the Luzon grid could deliver to Capas, or what it would cost.
- No locator has disclosed a load, a cooling design or a power contract.
- No source gives the share of 2026 forced outages that were avoidable, which decides which of the two reliability readings above is right.

{{box:change}}
A published NGCP system impact study for the zone, a signed power supply agreement with a locator, the GEA-5 result, or a full year without Luzon alerts would change this page.
{{/box}}
