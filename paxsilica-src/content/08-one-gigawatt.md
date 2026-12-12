---
title: What a 1 GW AI campus means
nav: What 1 GW means
slug: /data-centers/one-gigawatt
group: Data centers
order: 42
asof: 2026-12-11
summary: "A generic, not project-specific, look at a one-gigawatt AI campus: its electricity, cost, land, water and jobs, derived from published benchmarks. Change the inputs in the calculator."
key:
  - {f: gw.energy, l: "Electricity"}
  - {f: gw.share_gen, l: "Share of national generation"}
  - {f: gw.bill, l: "Power bill"}
  - {f: gw.jobs, l: "Permanent jobs"}
---

## Scale

A campus of 1 GW of IT load is training scale, in the range of US Stargate sites ({{f:dc.gw_range}}) and Microsoft's Fairwater Atlanta ({{f:dc.fw_mw}}, growing to {{f:dc.fw_ultimate}}). Inference campuses are {{f:dc.inference_mw}}. Every figure below is derived from benchmarks shown elsewhere on this site, and no specific project is described.

| Measure | 1 GW of IT load |
| --- | --- |
| Electricity drawn | {{f:gw.energy}} |
| Share of Philippine generation | {{f:gw.share_gen}} of {{f:gw.ph_gen}} |
| Share of Luzon peak demand | {{f:gw.share_peak}} of {{f:gw.luzon_peak}} |
| Power bill | {{f:gw.bill}} |
| Building and infrastructure cost | {{f:gw.capex}} at {{f:dc.capex_w}} |
| Land | {{f:gw.land}} |
| On-site water, closed-loop cooling | {{f:gw.onsite}} |
| Water at the power plants | {{f:gw.offsite_coal}} on the coal-heavy grid; {{f:gw.offsite_geo}} on flash geothermal |
| Permanent jobs | {{f:gw.jobs}} |
| Construction workforce | Fairwater Atlanta: {{f:dc.fw_construction}} at peak, for {{f:dc.constr_months}} |
| Grid connection | Dedicated high-voltage supply; Clark today has {{f:dc.clark_mva}} |

{{chart:gw_water}}

## In plain terms

One such campus would use roughly a twelfth of the electricity the whole country generates, would need its own high-voltage connection and firm generation, and would employ about as many permanent staff as a large hospital.

{{calc:footprint}}

{{box:caveat}}
These are benchmark ranges, not forecasts. A real campus is built in phases, may not run at full load, and may use more efficient or less efficient equipment than assumed.
{{/box}}
