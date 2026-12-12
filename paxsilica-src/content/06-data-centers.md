---
title: "Data centers: what the Philippines can realistically host, and at what cost"
nav: Data centers
slug: /data-centers
group: Data centers
order: 40
card: "Market size, forecasts, the Malaysia comparison, economics, constraints, and what a data center gives back."
asof: 2026-12-12
summary: "Estimates of how much data center capacity the Philippines has differ by a factor of four, depending on whether they count live load, built capacity or announcements. On any measure the market is a fraction of Johor's alone. Official targets would make data centers a significant share of national electricity, while the job gains are small and the projected job numbers do not match measured experience. The binding constraints are power and its price, not land or water."
key:
  - {f: dc.live_mw, l: "Live IT load today"}
  - {f: dc2.fc_paiim, l: "Government target"}
  - {f: dc2.gw15_share, l: "1.5 GW as share of 2024 generation"}
  - {f: dc2.jobs_ratio, l: "Projected vs measured jobs per MW"}
---

## What kind of data center?

"Data center" covers facilities with very different needs. AI training campuses run at {{f:dc.gw_range}} and can sit anywhere with cheap, firm power, because training does not need to be near users. Inference and cloud sites, which answer users in real time, run at {{f:dc.inference_mw}} and need to be close to users and to the cable network. Colocation buildings rent space to many tenants and are smaller still.

Analysts expect the Philippines to win {{f:dc2.mid_scale}}. That matters for every number below: a market of inference and colocation sites grows in tens of megawatts per project, not gigawatts.

## How big is the market now? The estimates disagree

| Estimate | Figure | What it counts |
| --- | --- | --- |
| AI-oriented capacity (masterplan baseline) | {{f:dc2.size_ai}} | Facilities built for high-density AI |
| BMI | {{f:dc2.size_bmi}} | Installed capacity |
| Operators' association (DCPH) | {{f:dc2.size_dcph_live}} | Current capacity |
| Bottom-up and official | {{f:dc.live_mw}} | Live IT load |
| Data Center Association (DCAP) | {{f:dc2.size_dcap}} | Capacity, with utilization |
| Operators' association, members' total | {{f:dc2.size_dcph_it}} | Aggregate IT power capacity |
| White & Case | {{f:dc.built_mw}} | Built or design capacity |
| Mordor Intelligence | {{f:dc2.size_mordor}} | Undisclosed method |

The spread is a matter of definitions, not errors. Live IT load is what servers actually draw; built capacity is what the electrical plant could carry; announced capacity includes buildings not yet fitted out. DCAP's own figure implies roughly two-thirds of built capacity was unused. For questions about power demand, live load is the right measure, and this site uses it. For questions about investment, built capacity matters. Averaging these figures would produce a number that measures nothing.

{{f:dc.metro_share}} of capacity sits in Metro Manila and the southern corridor.

## Forecasts: from under one gigawatt to eighteen

| Forecast | Figure |
| --- | --- |
| BMI pipeline | {{f:dc2.pipe_bmi}} |
| Mordor Intelligence | {{f:dc2.fc_mordor}} |
| TransitionZero and others | {{f:dc2.fc_tz}} |
| Government masterplan (PAIIM) | {{f:dc2.fc_paiim}} |
| DICT, earlier statement | {{f:dc2.fc_dict28}} |
| DICT Secretary, ambition | {{f:dc2.fc_dict18}} |

Independent analysts cluster below one gigawatt by the early 2030s. Official targets run higher, and the most ambitious has no published basis. What is under construction is the best short-run guide: {{f:dc2.pipe_bmi}}. Power use by data centers is reported to be growing {{f:dc2.growth}}, but from a small base.

Demand signals that are firmer than forecasts:

- {{f:dc2.hyperscalers}}.
- Amazon: {{f:dc2.aws}}.
- DAMAC Digital: {{f:dc2.damac}}.
- STT GDC (Globe and Ayala): {{f:dc2.stt}}.
- PLDT's next site: {{f:dc2.pldt_next}}, the clearest statement that operators choose sites by power.

## The comparison that matters: Johor

Johor, across the strait from Singapore, absorbed the demand that Singapore's moratorium turned away. Its {{f:dc2.johor_live}} is about {{f:dc2.peer_ratio}} the whole Philippine market, and its {{f:dc2.johor_pipe}}. In the same 2025 comparison that put the Philippines at {{f:dc2.ph_2025}}, peers were at {{f:dc2.peers_2025}}.

Malaysia as a whole has {{f:dc2.my_live}}. Johor also shows what comes next. Malaysia's energy ministry projects data center peak demand in Peninsular Malaysia of {{f:dc2.my_2030}} by 2030, and the government has responded with {{f:dc2.my_reject}}. The Philippine case for winning overflow therefore rests partly on Malaysia tightening, and partly on whether the Philippines can offer power that Malaysia can no longer promise.

## Economics

Construction costs {{f:dc2.capex_tnw}} in Southeast Asia, against {{f:dc.capex_w}} in another benchmark; the two are not reconcilable without knowing what each includes (cooling, fit-out, GPUs are excluded from both). The masterplan prices its whole programme at {{f:dc2.paiim_cost}}, with {{f:dc2.paiim_split}}; DICT says only {{f:dc2.paiim_new}} is new money.

Power is the largest operating cost. A mid-sized campus running a full year would use {{f:dc.c350_twh}} and pay {{f:dc.c350_bill}} at contracted large-load prices of {{f:dc.price_ll}}. The tax code softens this: the CREATE MORE Act grants a {{f:dc2.createmore}}. A full deduction lowers taxable income, not the price of power, so it helps profitable operators most and does nothing for one making losses in its early years.

White & Case attributes the slow pace so far to {{f:dc2.wc_drag}}.

## Constraints, in order of how binding they are

### 1. Power

The masterplan's {{f:dc2.fc_paiim}} would mean, at full load, {{f:dc2.gw15_twh}}, about {{f:dc2.gw15_share}} of the country's 2024 generation of {{f:dc2.ph_gen24}}. For the Clark zone, DICT projects {{f:dc2.zone_dict}}; the connection planned there today is {{f:pw2.capas_mw}}. The power page sets out the grid's reliability and the price record: [Power]({{u:/power}}).

### 2. Connectivity

Data centers locate near landing stations and diverse fibre routes. The proposed zone has no landing of its own. See [why cables matter]({{u:/cables/why-it-matters}}).

### 3. Hazard

The Philippines ranks {{f:dc.wri}} on the WorldRiskIndex. Most national capacity sits in Metro Manila near the West Valley Fault; PHIVOLCS's scenario for a rupture is {{f:dc.bigone}}. Insurers and hyperscalers price this in, and it argues for spreading capacity outside Metro Manila, which supports a site like Clark.

### 4. Water: largely solved on site, not at the power plant

New AI data centers use closed-loop liquid cooling that consumes very little water on site. Reported fleet figures: AWS {{f:dc.wue_aws}} in 2025, down {{f:dc.wue_aws_drop}} since 2021; Meta's newest facilities {{f:dc.wue_meta}}; Microsoft {{f:dc.wue_ms}}, with every Microsoft design since {{f:dc.ms_zero_since}} using zero-evaporation cooling. Microsoft's Fairwater Atlanta campus reports {{f:dc.fw_ops}} of operating water, which works out to {{f:dc.fw_wue}}. Legacy evaporative towers used {{f:dc.wue_evap}}.

{{chart:wue}}

The widely quoted {{f:ps.water_claim}} corresponds to a campus of {{f:dc.5mgd_mw}} on legacy evaporative cooling. See [cooling methods]({{u:/data-centers/cooling}}).

Most of the remaining water is used at power plants. In 2023, US data centers used {{f:dc.us_onsite}} on site and {{f:dc.us_offsite}} through electricity generation.

{{chart:us_water}}

On Luzon's coal-heavy grid, a mid-sized closed-loop campus would use {{f:dc.c350_onsite}} on site and {{f:dc.c350_offsite}} at the power plants. Flash geothermal uses about {{f:pw.geo_factor}} water than the coal-heavy grid. BCDA's zone-wide estimate of {{f:dc.zone_water}} predates any cooling design.

### 5. Land and noise

Philippine sites use {{f:dc.land_ph}}; JLL's US benchmark is {{f:dc.land_us}}. Land is not the constraint at these densities. Complaints near data centers usually concern the constant low-frequency hum rather than loudness, which standard decibel limits capture poorly; in Prince William County, Virginia, residents reported noise above a local {{f:dc.noise_limit}} limit, which the operator disputed. Backup diesel tests add noise and fumes.

## What a data center gives back

Permanent employment is low. Virginia measures {{f:dc.jobs_mw}}, so a mid-sized campus supports {{f:dc.jobs_350}} permanent jobs. Construction peaks at {{f:dc.constr_ratio}} the permanent headcount and lasts {{f:dc.constr_months}}.

The masterplan projects {{f:dc2.paiim_jobs}}. Divided by its capacity target that is {{f:dc2.jobs_implied}}, {{f:dc2.jobs_ratio}} what measured sites employ. The gap may partly reflect a broader definition, including construction and work elsewhere in the economy, but the masterplan does not publish the method.

The larger claimed benefit is indirect: cloud and AI services that are cheaper and faster for Philippine firms, and IT-BPM work moving up the value chain. That benefit depends on inference capacity close to users, which is the segment the Philippines is most likely to win, rather than on gigawatt training campuses.

{{box:steelman}}
The case for a large build-out: the Philippines has a population of over a hundred million, a large English-speaking IT-services workforce, cable routes that avoid China, and neighbours that are running out of power. Mid-scale inference sites near Manila would serve real domestic demand, and tax incentives now reach power costs. The case against: power is expensive and less reliable than in competing markets, the grid cannot absorb gigawatt-scale load before new generation and lines are built, the job gains are small, and announced capacity has repeatedly run ahead of what is built.
{{/box}}

{{box:caveat}}
Market figures come from consultancies and associations with commercial interests and differing methods; none is audited. Johor and Philippine figures come from different sources and dates and are compared for order of magnitude only.
{{/box}}

## What is not known

- Which of the two hyperscalers, if either, will commit, and where.
- The masterplan's method for its job and GDP projections.
- Whether the Clark zone is meant for data centers at all: DICT projects {{f:dc2.zone_dict}}, while BCDA's then-president said of hyperscalers, {{f:status.nohyper}}.
- No Philippine operator publishes audited water or power-efficiency figures.

{{box:change}}
A signed hyperscaler commitment, a published masterplan methodology, a power contract for the Clark zone, or an audited Philippine water-use figure would change this page.
{{/box}}
