---
title: What a modern AI data center looks like, and where it fits best
nav: Design and location
slug: /data-centers/design-and-location
group: Data centers
order: 43
asof: 2026-12-11
summary: "An illustrative layout, the design requirements specific to the Philippines, and the published strengths and constraints of five candidate locations. No location has every input."
key:
  - {f: ps.nccity_ha, l: "New Clark City"}
  - {f: ps.ngcp_date, l: "230 kV at Capas"}
  - {f: dc.wri, l: "WorldRiskIndex"}
---

## Typical layout

<figure><svg class="diagram" viewBox="0 0 720 330" role="img" aria-label="Illustrative site plan: substation with two feeds, data hall buildings in rows, cooling yard, backup generators and batteries, fiber entries from separate routes, and a security perimeter.">
<rect x="10" y="10" width="700" height="300" rx="10" fill="none" stroke="currentColor" stroke-dasharray="8 5" opacity=".5"/><text class="muted" x="20" y="30">Security perimeter</text>
<rect class="bx hl" x="30" y="50" width="130" height="80" rx="6"/><text x="95" y="85" text-anchor="middle">Substation</text><text class="muted" x="95" y="103" text-anchor="middle">two independent feeds</text>
<g><rect class="bx" x="200" y="50" width="110" height="60" rx="4"/><rect class="bx" x="320" y="50" width="110" height="60" rx="4"/><rect class="bx" x="440" y="50" width="110" height="60" rx="4"/><rect class="bx" x="200" y="120" width="110" height="60" rx="4"/><rect class="bx" x="320" y="120" width="110" height="60" rx="4"/><rect class="bx" x="440" y="120" width="110" height="60" rx="4"/><text x="375" y="200" text-anchor="middle">Data halls in repeated modules</text></g>
<rect class="bx" x="200" y="225" width="350" height="55" rx="4"/><text x="375" y="250" text-anchor="middle">Cooling yard: dry coolers or chillers</text><text class="muted" x="375" y="268" text-anchor="middle">closed loop, one-time fill</text>
<rect class="bx" x="580" y="50" width="110" height="130" rx="4"/><text x="635" y="105" text-anchor="middle">Backup</text><text class="muted" x="635" y="123" text-anchor="middle">generators</text><text class="muted" x="635" y="139" text-anchor="middle">and batteries</text>
<rect class="bx" x="30" y="160" width="130" height="120" rx="4"/><text x="95" y="205" text-anchor="middle">Fiber entries</text><text class="muted" x="95" y="223" text-anchor="middle">from separate routes</text>
</svg><figcaption class="nmeta">Illustrative, not to scale, drawn by this site. Fairwater Atlanta plans {{f:dc.fw_ultimate}}.</figcaption></figure>

## Philippine design requirements

- Seismic: build to the highest national seismic category.
- Typhoon: the country ranks {{f:dc.wri}} on the WorldRiskIndex; roofs, cooling yards and substations need hardening.
- Flood and liquefaction: site above floodplains and check each parcel with PHIVOLCS HazardHunterPH and geotechnical tests.
- Climate: hot, humid air reduces dry-cooler efficiency, so cooling uses more electricity.
- Gap: no published seismic or typhoon design basis exists for any Philippine data center or for New Clark City.

## Candidate locations

{{map:sites}}

| Location | Strengths | Constraints |
| --- | --- | --- |
| New Clark City, Tarlac | {{f:ps.nccity_ha}} under one BCDA title; {{f:site.ncc_elev}}; airport, expressway and Subic port | 230 kV connection {{f:ps.ngcp_date}}; water questions; BCDA says {{f:status.nohyper}}; no cable landing |
| PHIVIDEC, Misamis Oriental | {{f:site.phividec}}; deepwater port | No cable landing; small technical workforce |
| Freeport Area of Bataan | {{f:site.fab_coal}}; harbor | Coal power conflicts with buyers' clean-energy targets |
| Davao | Three trans-Pacific systems; low typhoon frequency | {{f:site.cotabato}} |
| Manila ring (Sta. Rosa, Cainta, General Trias, Malvar) | Near customers; proven builds; suited to {{f:dc.inference_mw}} inference | Not sized for 1 GW; fault and volcano exposure |

Published criteria rule out Metro Manila's core (the West Valley Fault) and Hacienda Luisita ({{f:site.luisita}}).

Weight the criteria yourself in the [site comparison calculator]({{u:/calculators/sites}}).

{{box:steelman}}
Each location's advocates can point to a decisive advantage: land in one title, spare Mindanao power, a dedicated plant, cable access, or proximity to customers. A ranking depends entirely on which constraint a builder treats as binding.
{{/box}}
