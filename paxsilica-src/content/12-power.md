---
title: "Power realities: solar, wind, geothermal, gas and diesel"
nav: Power
slug: /power
group: Power
order: 60
card: "What it takes to deliver firm power from each source, and where the sources are."
asof: 2026-12-11
summary: "A data center needs power around the clock. Each source can supply part of that, with different land, time, water and cost. Coal still provides most Philippine generation."
key:
  - {f: pw.coal_share, l: "Coal share, 2024"}
  - {f: pw.geo_mw, l: "Geothermal installed"}
  - {f: pw.wind_installed, l: "Wind installed"}
  - {f: pw.gev_slots, l: "Next turbine slots"}
---

## The grid today

{{chart:genmix}}

Coal provided {{f:pw.coal_share}} of 2024 generation. A coal moratorium has an own-use carve-out for PEZA-registered locators since {{f:pw.coal_carveout}}.

{{map:power}}

## Solar

NREL's US benchmark is {{f:pw.nrel_acres}}. MTerra Solar plans {{f:pw.mterra}}, with {{f:pw.mterra_storage}} of storage. Philippine solar capacity factor runs {{f:pw.solar_cf}}.

Serving a 1 GW load around the clock would take {{f:pw.solar_1gw}} of panels on energy alone, on {{f:pw.solar_1gw_land}}, before storage and monsoon losses. This site's firm-power analysis puts monsoon overbuild at {{f:pw.overbuild}} and firmed cost at {{f:pw.firmed_cost}}. BloombergNEF puts utility solar at {{f:pw.bnef_solar}} and solar with four-hour storage at {{f:pw.bnef_storage}}.

## Wind

Installed wind: {{f:pw.wind_installed}}, all onshore. Offshore technical potential is {{f:pw.osw_potential}}, mostly in deep water that needs floating turbines. The first offshore auction: {{f:pw.gea5}}. Turbines must be built for typhoons and earthquakes.

## Geothermal

Installed: {{f:pw.geo_mw}}, ranking {{f:pw.geo_rank}}. Fields are in Luzon (Tiwi, Mak-Ban, Bacon-Manito), Leyte, Negros and Mindanao (Mt. Apo). Plants sit where the steam is, and new projects take {{f:pw.geo_years}}. Flash geothermal uses {{f:pw.geo_water}}.

## Gas turbines

New heavy-duty gas turbines are sold out for years. GE Vernova's backlog and reservations reached {{f:pw.gev_backlog}}, with slots in {{f:pw.gev_slots}}; Siemens Energy {{f:pw.siemens_backlog}}; Mitsubishi {{f:pw.mhi_backlog}}.

Refurbished jet engines are a stopgap. ProEnergy rebuilds retired widebody-airliner engine cores into PE6000 units of {{f:pw.pe6000_mw}}, has delivered {{f:pw.pe6000_gw}}, and quotes delivery in {{f:pw.pe6000_delivery}}.

Philippine gas: Malampaya depletes {{f:pw.malampaya}}; LNG is {{f:pw.lng_note}}; the {{f:pw.hormuz}} showed the exposure.

## Diesel

Large gensets take {{f:pw.genset_lead}} to deliver, and {{f:pw.diesel_backup_share}} of operators use diesel backup. Off-grid diesel tariffs run {{f:pw.diesel_tariff}}. Metro Manila diesel cost {{f:pw.diesel_price}} in August 2026 after peaking {{f:pw.diesel_peak}} in March 2026. Oil was {{f:pw.oil_share}} of 2024 generation.

## Nuclear

A regulator now exists: {{f:pw.philatom}}. Details on the [carbon and nuclear page]({{u:/power/carbon-and-nuclear}}).

Build your own mix in the [firm-power calculator]({{u:/calculators/firm}}).

{{box:change}}
The GEA-5 auction result, a new turbine allocation for the Philippines, or a firm geothermal commitment near a candidate site would change this page.
{{/box}}
