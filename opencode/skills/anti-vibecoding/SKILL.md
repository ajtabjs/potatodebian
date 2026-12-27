---
name: anti-vibecoding
description: "Apply during substantial feature implementation or integration to prevent speculative APIs, fake functionality and unverified changes."
---

# Anti Vibecoding

Apply preventative checks while implementing the requested feature. With no feature specified, review the current diff without edits.

Stay within the requested project and preserve unrelated edits. Treat audit-only and review-only as read-only, including when using another skill. Use isolated test data. Never modify CraxVault. Report skipped checks and distinguish observed results from inference.

Before editing, write a concrete acceptance example with starting state, user action, observable result and persistent effect. Find a comparable working path. Trace its direct callers, validation, data ownership, error contract, styling and tests. Confirm installed APIs using local types, versioned docs and nextjs-source-guard when relevant.

Build a complete thin slice first. Connect real controls to actual handlers, data and recovery. Keep fixtures in explicit test or demo boundaries. Do not mask failures with success toasts, invented values, disabled checks or arbitrary timers. Keep sensitive operations behind existing server-side checks. Preserve user input and avoid logging secrets.

For each asynchronous write decide who owns it, how duplicate submissions behave, what cancellation means and how a stale response is ignored. Reconcile optimistic changes on rejection. Verify a refresh shows the committed state. For a read, distinguish no results, unavailable data and pending requests.

Inspect the diff for accidental rewrites, speculative options, redundant dependencies, inconsistent conventions and broad type suppressions. Exercise one success and the likeliest failure plus the nearest affected consumer. Report the acceptance result and any gap. Keep unrelated debt out of the patch.

## Optional checklists

Read only applicable files relative to this skill directory. Veil-only material applies exclusively to Veil. Ignore any example that conflicts with the active mode.

- [Implementation safety](references/implementation-safety.md)
