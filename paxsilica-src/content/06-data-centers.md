---
title: "Data centers: power, water, land, noise and jobs"
nav: Data centers
slug: /data-centers
group: Data centers
order: 40
card: "Power is the binding constraint; on-site water is largely solved; jobs are few."
asof: 2026-12-11
summary: "For a modern AI data center, electricity is the binding constraint. On-site water use has fallen sharply with closed-loop cooling; most of the remaining water is used at power plants. Permanent jobs per megawatt are low."
key:
  - {f: dc.live_mw, l: "Philippine live load"}
  - {f: dc.wue_aws, l: "AWS water per kWh"}
  - {f: dc.jobs_mw, l: "Permanent jobs"}
  - {f: dc.wri, l: "WorldRiskIndex"}
---

## Power

One gigawatt of IT load, the scale of the largest AI campuses, uses {{f:dc.gw_twh}}. Philippine data centers today run {{f:dc.live_mw}}, with {{f:dc.built_mw}}; {{f:dc.metro_share}} of that sits in Metro Manila. A mid-sized campus running a full year would use {{f:dc.c350_twh}} and pay {{f:dc.c350_bill}} for power (the note shows the assumed size and efficiency).

At Clark, the local distribution utility runs on {{f:dc.clark_mva}}. NGCP's 230 kV substation is targeted for {{f:ps.ngcp_date}}. BCDA's own estimate of the zone's power need has moved from {{f:ps.power_5gw}} to {{f:ps.power_3gw}}.

## Water: the on-site problem is largely solved

New AI data centers use closed-loop liquid cooling that consumes very little water on site. Reported fleet figures: AWS {{f:dc.wue_aws}} in 2025, down {{f:dc.wue_aws_drop}} since 2021; Meta's newest facilities {{f:dc.wue_meta}}; Microsoft {{f:dc.wue_ms}}, and every Microsoft design since {{f:dc.ms_zero_since}} uses zero-evaporation cooling. Microsoft's Fairwater Atlanta campus reports {{f:dc.fw_ops}} of operating water, which works out to {{f:dc.fw_wue}}. The legacy evaporative towers behind earlier headlines used {{f:dc.wue_evap}}.

{{chart:wue}}

The widely quoted figure of {{f:ps.water_claim}} corresponds to a campus of {{f:dc.5mgd_mw}} running on legacy evaporative cooling, not a modern closed-loop build. See [cooling methods]({{u:/data-centers/cooling}}).

## Where the remaining water is: the power plant

Thermal power plants use water to make electricity. In 2023, US data centers used {{f:dc.us_onsite}} of water on site and {{f:dc.us_offsite}} through electricity generation.

{{chart:us_water}}

On Luzon's coal-heavy grid, the same campus with closed-loop cooling would use {{f:dc.c350_onsite}} on site and {{f:dc.c350_offsite}} at the power plants. The power source is therefore the main water lever; flash geothermal uses about {{f:pw.geo_factor}} water than the coal-heavy grid for the same load. BCDA's zone-wide estimate of {{f:dc.zone_water}} predates any published cooling design.

## Land

Philippine sites use {{f:dc.land_ph}}. JLL's US benchmark is {{f:dc.land_us}}.

## Noise

Complaints near data centers usually concern the constant hum rather than loudness. Low-frequency and tonal sound is poorly captured by standard decibel limits. In Prince William County, Virginia, residents reported noise above a local {{f:dc.noise_limit}} limit; the operator disputed it. Backup diesel tests add noise and fumes.

## Jobs

Virginia measures {{f:dc.jobs_mw}}. A campus in the mid-sized range therefore supports {{f:dc.jobs_350}} permanent jobs. Construction peaks at {{f:dc.constr_ratio}} the permanent headcount and lasts {{f:dc.constr_months}}.

## Hazard

The Philippines ranks {{f:dc.wri}} on the WorldRiskIndex. Most national capacity sits in Metro Manila near the West Valley Fault; PHIVOLCS's scenario for a rupture is {{f:dc.bigone}}.

{{box:steelman}}
Critics note that operators self-report water figures, that the Fairwater figure comes from an analyst rather than an audit, and that a hot, humid climate makes dry cooling less efficient, raising electricity use and therefore power-plant water. No Philippine data center publishes a water-use figure.
{{/box}}

{{box:change}}
An audited Philippine water-use figure, a published cooling design for the zone, or a change in Luzon's generation mix would change the water numbers on this page.
{{/box}}
