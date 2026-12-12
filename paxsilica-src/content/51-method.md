---
title: Method
nav: Method
slug: /method
group: Reference
order: 101
asof: 2026-12-11
summary: "How the site handles evidence: every number is stored once with its source, its date and a label for the kind of evidence behind it."
---

## Evidence labels

| Label | Meaning |
| --- | --- |
| <span class="tb tb-M">MEASURED</span> | Counted or recorded by a statistics agency, regulator, company filing or direct record |
| <span class="tb tb-P">OFFICIAL PROJECTION</span> | A forecast or target from a government or official body |
| <span class="tb tb-E">INDUSTRY ESTIMATE</span> | An estimate by a company, analyst or industry group |
| <span class="tb tb-D">DISPUTED</span> | Credible sources disagree; each position is shown |
| <span class="tb tb-X">DERIVED</span> | Calculated by this site from sourced inputs; the formula is in the note |
| <span class="tb tb-N">NO DATA</span> | No source found on a comparable basis |

## Rules

- Every number is stored once in a fact file, with value, label, as-of date and sources. Pages refer to facts by name; the build stops if a page contains a number that is not a fact.
- Derived numbers are recalculated at every build and the build stops if the stored value drifts from the formula.
- Divergent sources are never averaged.
- Facts about the current status (signings, signatories, groundbreakings) are marked as live and must be re-checked every thirty days; the build stops after sixty.
- Language: the build rejects a list of loaded words in the site's own prose. Quoted statements are reproduced as made.
- Changes to published facts must be entered on the corrections page, or the build stops.
- Some facts cite this project's own research files, which compile primary sources; those are named as such.
- News headlines are other publishers' work and are not verified by this site.

## What this site does not do

It does not forecast, recommend or rate people. It does not name or assess any specific data-center project.
