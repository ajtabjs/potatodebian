# Verification evidence

Read existing evidence before making claims. Update a ledger only if requested or required by the repository. Preserve historical runs. A review or readiness question alone is read-only.

Record the revision including uncommitted inputs, artifact digest or build ID when applicable, timestamp, environment, commands, actual counts, routes, widths, browser versions, results and evidence paths. Record performance settings and distinguish emulated from physical devices. Keep source tests separate from artifact checks.

For each check use passed, failed, blocked, skipped or stale. Compare changed inputs to the coverage of each check. Retain unaffected evidence with its original provenance. Mark uncertain dependencies stale. Do not combine different runs into a single claimed build.

For release sign-off match the candidate to its recorded inputs and exact artifact evidence. Recheck all required gates on changed candidates. Missing evidence leaves the relevant gate open. List outstanding checks and blockers. A successful build, responsive server or automated scan alone cannot establish release readiness.
