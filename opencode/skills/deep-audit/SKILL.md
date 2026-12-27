---
name: deep-audit
description: "Investigate an existing project's correctness, integration, performance and UX across workflows. Read-only evidence-based audit."
---

# Deep Audit

Read-only. Report findings and scope. Never apply fixes in this command.

Stay within the requested project and preserve unrelated edits. Treat audit-only and review-only as read-only, including when using another skill. Use isolated test data. Never modify CraxVault. Report skipped checks and distinguish observed results from inference.

Freeze the scope and baseline. Do not edit project files, install dependencies, regenerate snapshots or mutate user data. Inspect test scripts before running them. Use disposable fixtures or a separate temporary copy for writing checks. Treat old reports as hypotheses.

Inventory routes, roles, data stores, background tasks, public promises, environment assumptions and tests. Match visible actions to handlers and actual outcomes. Use workflow-trace for high-impact paths. Compare client and server validation, retry behavior, persistence, lifecycle cleanup, migration compatibility and failure messages. Look for placeholder branches and silent catches. Distinguish intentional demos.

For UI use design-review and ui-verification. Cross small and wide layouts with keyboard, zoom, long content, theme and slow or interrupted requests. Check console and network failures against visible impact. Trace performance from interaction to paint and identify the slow segment before recommending changes. Use ponytail-audit for unnecessary complexity only.

For each finding record severity, confidence, affected user, preconditions, reproduction, expected versus observed, path and symbol or line, evidence, smallest correction and regression check. Group symptoms by root cause. Prioritize data loss or unavailable core paths, then recoverable failures, then polish. Put unconfirmed questions separately. If clean, report tested coverage and gaps without manufacturing findings.

## Optional checklists

Read only applicable files relative to this skill directory. Veil-only material applies exclusively to Veil. Ignore any example that conflicts with the active mode.

- [Inspection](references/inspection.md)
- [Coverage](references/coverage.md)
