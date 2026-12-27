---
name: design-review
description: Critique rendered interface quality, usability and visual hierarchy. Make changes only when requested.
---

# Design review

For critique, stop after findings. For requested fixes, work within the requested scope. Preserve the existing visual direction and behavior unless the brief calls for changes.

Inspect supplied screens or capture relevant live states with ui-verification. Identify the screen, viewport and interaction state. If only source is available, label hypotheses and avoid claims about rendered results.

Rank by impact and frequency. Use one short bullet per finding with evidence and user impact. For findings only, omit fixes, positive checks and speculative filler. Otherwise include the smallest useful change. Add repro steps only when the trigger is unclear.

When implementing, capture the affected state before editing and inspect the same state afterward. Check neighboring layouts for regressions. Distinguish observed, fixed and rechecked, and still unverified findings.
