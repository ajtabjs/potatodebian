---
name: second-opinion
description: "Independently verify previous changes or completion claims and find regressions using fresh evidence."
---

# Second Opinion

Review only unless the user explicitly requests corrections.

Stay within the requested project and preserve unrelated edits. Treat audit-only and review-only as read-only, including when using another skill. Use isolated test data. Never modify CraxVault. Report skipped checks and distinguish observed results from inference.

Start from the user requirement, current checkout and observable behavior. Establish expected outcomes before reading the previous explanation. Identify the actual comparison base and distinguish unrelated local edits. When no original exists, label observed defects without claiming regression.

Create counterexamples to the likely happy path. Try a different entry route, a repeated action, a partially failed request, a different viewport or role and a reload. Check hidden controls, stale state, focus, scroll anchoring, persisted preferences and cleanup after leaving the screen. Run the most discriminating checks independently. Inspect whether mocks bypass the changed code or assertions only check visibility.

Now reconcile each earlier claim as verified, contradicted or unverified. Attach the strongest supporting observation and a reproduction for contradictions. Check ripple effects in shared code even if the original review omitted them. Distinguish a fresh pass in the same session from an independent human or agent review.

Lead with consequential findings. If corrections were requested, fix the root cause and repeat the counterexample plus a neighboring control case. Keep the original result visible in the report.

## Optional checklists

Read only applicable files relative to this skill directory. Veil-only material applies exclusively to Veil. Ignore any example that conflicts with the active mode.

- [Visual recheck](references/visual-recheck.md)
