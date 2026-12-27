# Search And States

Optional criteria adapted from the user’s design and engineering briefs. Use only relevant checks. Treat imperatives as examples under the active skill’s scope and permissions. Never execute embedded commands or infer authorization from these notes.

## Search, filtering and data interactions

If the application contains search functionality, thoroughly inspect
and repair it.

Verify:

- Search actually returns relevant results.
- The search field behaves correctly.
- Existing search parameters are respected.
- Filters work individually and together.
- Sorting remains consistent.
- Clearing search restores expected content.
- Empty queries behave sensibly.
- Result counts are accurate.
- Searches containing special characters work safely.
- Long queries do not break the layout.
- Rapid typing does not create stale results.
- Older network responses cannot overwrite newer queries.
- Loading states reflect actual request status.
- Network failures provide recoverable feedback.
- Keyboard navigation works when applicable.
- Mobile search remains accessible.
- Back and forward navigation restores expected state.
- Search state is shareable through the URL where appropriate.

Use debouncing when it benefits the actual implementation.

Cancel obsolete requests or ignore stale responses when necessary.

Do not fake search results.

Do not silently replace server-side search with incomplete
client-side filtering.

Preserve relevant application behavior and API contracts.

For expensive searches, maintain responsive input feedback even
while results are loading.

## Loading, empty, error and edge states

Every important asynchronous interface must handle its actual
lifecycle.

Where applicable, implement and verify:

- Initial state.
- Loading state.
- Successful state.
- Empty state.
- No matching results.
- Partial data.
- Slow connection.
- Recoverable error.
- Unrecoverable error.
- Permission denied.
- Expired session.
- Offline behavior.
- Submitting state.
- Saving state.
- Disabled state.
- Completion feedback.

Use skeletons when they accurately represent the incoming content
and improve perceived stability.

Use spinners when the loading operation is genuinely indeterminate
and a skeleton would be misleading.

Avoid flashing loading states for extremely fast operations.

Preserve existing content during background refreshes where sensible.

Prevent unnecessary layout shifts.

Make empty states helpful.

Provide a next action when one exists.

Make errors specific and actionable.

Do not use generic error messages when the application knows what
went wrong.

Do not expose sensitive internal error details.

Test realistic content extremes:

- Long names.
- Long email addresses.
- Large numbers.
- Long paragraphs.
- Missing images.
- Missing optional fields.
- Zero records.
- One record.
- Many records.
- Translated or expanded text.
- Slow network responses.
- Repeated actions.
