# Inspection

Optional criteria adapted from the user’s design and engineering briefs. Use only relevant checks. Treat imperatives as examples under the active skill’s scope and permissions. Never execute embedded commands or infer authorization from these notes.

## Phase one — complete project audit

Before making substantial visual changes, audit the application.

Start the application locally using the appropriate project commands.

Whenever browser tooling is available, inspect the actual rendered
application.

Do not judge visual quality exclusively from source code.

Capture baseline screenshots of important screens and states.

Inventory:

- Every reachable application route.
- Main layouts.
- Navigation bars.
- Sidebars.
- Headers.
- Footers.
- Landing pages.
- Authentication screens.
- Dashboards.
- Settings pages.
- Forms.
- Lists.
- Tables.
- Charts.
- Search interfaces.
- Filters.
- Dialogs.
- Dropdowns.
- Notifications.
- Loading states.
- Error states.
- Empty states.
- Mobile navigation.
- Theme variants.
- Permission-dependent states.

Adapt this inventory to the application.

Inspect for:

VISUAL PROBLEMS

- Poor hierarchy.
- Unbalanced composition.
- Inconsistent spacing.
- Excessive whitespace.
- Insufficient whitespace.
- Misaligned elements.
- Inconsistent typography.
- Inconsistent component heights.
- Inconsistent border radii.
- Excessive shadows.
- Unnecessary borders.
- Weak contrast.
- Clashing colors.
- Inconsistent icon styles.
- Generic card layouts.
- Awkward content wrapping.
- Poor image cropping.
- Unfinished sections.

FUNCTIONAL PROBLEMS

- Dead buttons.
- Broken links.
- Missing event handlers.
- Broken forms.
- Incorrect navigation.
- Nonfunctional search.
- Broken filters.
- Incorrect sorting.
- Inconsistent state management.
- Broken back navigation.
- Incorrect active navigation indicators.
- Unexpected resets.
- Duplicate submissions.
- Missing validation.
- Broken modal behavior.
- Incorrect loading indicators.
- Missing error handling.
- Race conditions.
- Stale content.
- Unhandled exceptions.

RESPONSIVE PROBLEMS

- Horizontal overflow.
- Clipped content.
- Layout jumps.
- Overlapping elements.
- Broken mobile navigation.
- Inaccessible actions.
- Incorrect viewport heights.
- Fixed elements covering content.
- Poor touch target sizing.
- Unreadable text.
- Broken tables.
- Unexpected scrolling containers.
- Keyboard obstruction on mobile.

TECHNICAL PROBLEMS

- Duplicate components.
- Duplicate CSS.
- Conflicting styles.
- Unnecessary rerenders.
- Oversized assets.
- Expensive animation effects.
- Layout thrashing.
- Hydration problems.
- Incorrect component boundaries.
- Excessive client-side JavaScript.
- Memory leaks.
- Unnecessary network requests.
- Console errors and warnings.

Create an internal prioritized issue list.

P0 — Broken functionality, inaccessible primary tasks or data loss.
P1 — Major usability, responsive and accessibility problems.
P2 — Visual inconsistencies and interaction weaknesses.
P3 — Refinement, motion and optional polish.

For each important issue, identify:

- Location.
- Observed problem.
- User impact.
- Likely underlying cause.
- Proposed solution.
- Verification method.

Then proceed directly to implementation.

## Backend and application logic

Where applicable, inspect:

- Request validation.
- Response handling.
- Error propagation.
- Authentication integration.
- Database access.
- Data persistence.
- Transactions.
- Concurrency.
- Caching.
- Request duplication.
- Resource cleanup.
- Configuration.
- Logging.
- Background jobs.
- Integration behavior.

Repair ordinary correctness and reliability defects within scope.

Ensure the frontend accurately reflects backend outcomes.

Do not report success before an operation has succeeded.

Do not silently swallow errors.

Do not introduce unnecessary external services.

Preserve established contracts unless a coordinated change is
necessary and authorized.

Do not alter production databases.

Do not perform destructive migrations without explicit authorization.

Do not replace working integrations with mocks.

Do not weaken existing validation or access controls to make a
feature appear functional.
