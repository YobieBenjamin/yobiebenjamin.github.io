---
title: Cooling methods, and why new data centers use little water
nav: Cooling methods
slug: /data-centers/cooling
group: Data centers
order: 41
asof: 2026-12-11
summary: "AI chips run too hot for air alone, so new builds use liquid in sealed loops. Sealed loops circulate the same coolant for years instead of evaporating it, which is why on-site water use per unit of computing has fallen."
key:
  - {f: dc.wue_evap, l: "Legacy evaporative tower"}
  - {f: dc.wue_aws, l: "AWS fleet, latest"}
  - {f: dc.fw_wue, l: "Fairwater Atlanta"}
  - {f: dc.rack_ai, l: "AI rack power"}
---

## Why liquid

An average rack draws {{f:dc.rack_avg}}. AI training racks draw {{f:dc.rack_ai}}. Fairwater racks run at {{f:dc.fw_rack}}.

<figure><svg class="diagram" viewBox="0 0 720 300" role="img" aria-label="Diagram: heat path in a closed-loop liquid-cooled data center. Heat moves from the chip to a cold plate, through a coolant distribution unit, to dry coolers outside, and the same coolant returns.">
<rect class="bx" x="20" y="110" width="120" height="70" rx="6"/><text x="80" y="140" text-anchor="middle">Chip</text><text class="muted" x="80" y="158" text-anchor="middle">with cold plate</text>
<rect class="bx" x="200" y="110" width="140" height="70" rx="6"/><text x="270" y="140" text-anchor="middle">Coolant loop</text><text class="muted" x="270" y="158" text-anchor="middle">sealed, inside hall</text>
<rect class="bx" x="400" y="110" width="140" height="70" rx="6"/><text x="470" y="140" text-anchor="middle">Heat exchanger</text><text class="muted" x="470" y="158" text-anchor="middle">distribution unit</text>
<rect class="bx hl" x="580" y="110" width="120" height="70" rx="6"/><text x="640" y="140" text-anchor="middle">Dry coolers</text><text class="muted" x="640" y="158" text-anchor="middle">outdoor air</text>
<path class="ln" d="M140 135 H200 M340 135 H400 M540 135 H580" marker-end="url(#a)"/><path class="ln" d="M580 160 H540 M400 160 H340 M200 160 H140" stroke-dasharray="4 3"/>
<text class="muted" x="360" y="230" text-anchor="middle">Solid arrows: heat out. Dashed: cooled liquid returns. No water evaporates in this loop.</text>
<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="currentColor"/></marker></defs>
</svg><figcaption class="nmeta">Illustrative diagram drawn by this site.</figcaption></figure>

## The methods compared

| Method | How it works | On-site water | Trade-off |
| --- | --- | --- | --- |
| Open evaporative tower (legacy) | Water evaporates to reject heat; {{f:dc.evap_loss}} of withdrawn water is lost | {{f:dc.wue_evap}} | Being phased out of new designs by some operators (for example Microsoft since August 2024) |
| Air-cooled with dry coolers | Fans push heat to outdoor radiators | None | More electricity, especially in hot weather |
| Hybrid or adiabatic | Dry most of the year; sprays water on the hottest days | Near zero | Less effective in humid air |
| Direct-to-chip liquid, closed loop | Cold plates on chips; sealed coolant loop | Near zero after a one-time fill of {{f:dc.fw_fill}} | Standard for current GPU racks |
| Immersion, closed loop | Servers submerged in non-conductive fluid | Near zero | Specialized hardware and maintenance |

## What operators report

AWS {{f:dc.wue_aws}}; Meta (buildings completed in 2021) {{f:dc.wue_meta}}; Microsoft {{f:dc.wue_ms}}. Microsoft says each zero-water design saves {{f:dc.ms_saving}}, with a small increase in energy use. A Google project in Chile was {{f:dc.chile}}.

{{box:caveat}}
In a hot, humid climate, dry coolers and adiabatic systems work harder, so a closed-loop design trades water for somewhat more electricity. No Philippine data center publishes a water-use figure; that is a gap, not a zero.
{{/box}}

Try different cooling and power choices in the [water calculator]({{u:/calculators/water}}).
