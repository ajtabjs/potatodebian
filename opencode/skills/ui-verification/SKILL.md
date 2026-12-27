---
name: ui-verification
description: Test rendered UI, responsive layouts, interactions, accessibility or browser compatibility. Also reconcile verification evidence and release readiness.
---

# UI verification

For evidence-only questions, inspect existing results using [the evidence guide](references/evidence.md). Run additional checks only within task scope.

Use the project's scripts, browser tooling, test fixtures and supported targets. Choose coverage from the request and risk. Honor explicit project gates and requested widths.

- Quick for a local change. Reproduce the affected state at the relevant viewport and check the nearest boundary if layout can shift.
- Standard for a feature. Exercise the main flow on desktop and mobile, including relevant empty, failure, loading, keyboard, theme and dialog states. Check either side of changed breakpoints.
- Release for comprehensive checks. Use the project's release matrix. If absent, derive widths from supported extremes and breakpoints, cover Chromium, Firefox and WebKit where available, and document gaps. Include applicable accessibility, interaction and performance checks.

For before/after comparisons keep fixtures, viewport, theme and state constant. Wait for data and fonts to settle. Save evidence by run, route, browser, viewport and state. Use sanitized fixtures. Keep test processes separate from user previews.

Inspect full pages and active controls for clipping, unintended scroll, overlap and obscured focus. Record console errors and reproduce failures. Check keyboard navigation and focus return for interactive changes. Use axe when relevant and distinguish automated results from manual checks. Label device emulation and performance simulation.

Report tested scope, failures with reproduction details, and gaps. Use [the evidence guide](references/evidence.md) for release claims or requested ledger updates.
