# Design System

Optional criteria adapted from the user’s design and engineering briefs. Use only relevant checks. Treat imperatives as examples under the active skill’s scope and permissions. Never execute embedded commands or infer authorization from these notes.

## Phase three — build a coherent design system

Audit and improve the existing design system before introducing
isolated component-level fixes.

Create or consolidate semantic design tokens.

COLOR TOKENS

Where relevant, establish tokens for:

- Application background.
- Primary surface.
- Secondary surface.
- Elevated surface.
- Primary text.
- Secondary text.
- Muted text.
- Primary action.
- Primary action hover.
- Primary action active.
- Borders.
- Focus indicators.
- Success.
- Warning.
- Error.
- Information.
- Disabled states.
- Selection states.
- Overlay backgrounds.

Avoid scattering arbitrary hexadecimal values throughout components.

Use semantic naming that communicates purpose.

TYPOGRAPHY TOKENS

Define a clear typographic hierarchy for:

- Display headings.
- Page titles.
- Section headings.
- Subheadings.
- Body text.
- Small body text.
- Labels.
- Captions.
- Data values.
- Code and monospaced content.

Define deliberate:

- Font families.
- Font sizes.
- Font weights.
- Line heights.
- Letter spacing.
- Maximum readable line lengths.

SPACING TOKENS

Use a coherent spacing scale.

A potential starting point is:

4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px.

Adapt the scale to the existing system and application density.

Do not use arbitrary spacing values simply to patch a broken layout.

OTHER TOKENS

Establish consistent values for:

- Border radii.
- Border widths.
- Shadows.
- Elevation.
- Icon sizes.
- Control heights.
- Container widths.
- Content gutters.
- Z-index layers.
- Animation durations.
- Animation easing.
- Responsive breakpoints.

Prefer a limited, coherent set of values.

Avoid creating a massive abstraction layer for a small project.

Every token should have a useful purpose.

If dark mode exists, audit and refine it independently.

Do not implement dark mode by blindly inverting colors.

Maintain consistency between existing supported themes.

## Typography — professional quality

Treat typography as a primary design tool.

Audit every major text style.

Choose typography that reflects the character and purpose of the
application.

Do not automatically use the same fashionable font for every project.

Preserve quality existing typography when appropriate.

Where new fonts are justified, consider suitable families such as:

- Geist
- Inter
- Manrope
- IBM Plex Sans
- DM Sans
- Instrument Sans
- Source Sans 3
- Plus Jakarta Sans
- Space Grotesk
- Appropriate serif or display fonts
- Suitable platform-native system fonts

Check licensing, availability, language coverage and loading cost.

Use a restrained number of font families and weights.

Improve:

- Heading proportions.
- Line height.
- Paragraph spacing.
- Font rendering.
- Text alignment.
- Label readability.
- Numeric alignment.
- Multiline wrapping.
- Long-content handling.
- Visual relationships between titles and descriptions.

Use tabular numerals where aligned numerical data benefits from them.

Use responsive typography where appropriate.

Use CSS clamp() thoughtfully.

Avoid:

- Huge headings that consume unnecessary space.
- Tiny labels used to force content into a layout.
- Excessive uppercase text.
- Unnecessary bold text.
- Excessively light font weights.
- Low-contrast body text.
- Negative letter spacing applied indiscriminately.
- Forced line breaks that break responsive layouts.

Make the hierarchy understandable even without colors or decoration.

## Color, surfaces and visual depth

Build a deliberate color system around the existing brand and
application requirements.

Use color to communicate:

- Importance.
- Interaction.
- Selection.
- Status.
- Feedback.
- Relationships.
- Brand identity.

Avoid excessive accent colors competing for attention.

Ensure primary actions are easy to identify.

Use neutral surfaces intelligently.

Use borders, elevation, whitespace and background variations only
where they improve grouping or separation.

A section does not automatically require a card.

A card does not automatically require a shadow.

A button does not automatically require a gradient.

Use hierarchy before decoration.

Check contrast across:

- Default states.
- Hover states.
- Selected states.
- Focus states.
- Light and dark themes.

Target WCAG 2.2 AA accessibility.

For applicable text, target at least:

- 4.5:1 contrast for normal text.
- 3:1 contrast for large text.

Check applicable non-text contrast requirements for controls,
indicators and essential graphical elements.

Never communicate critical information through color alone.

## Layout and composition

Evaluate the interface as a complete composition.

Improve:

- Content hierarchy.
- Main content width.
- Grid structure.
- Alignment.
- Page margins.
- Section spacing.
- Content grouping.
- Navigation placement.
- Primary action placement.
- Reading order.
- Visual balance.

Prefer native CSS layout mechanisms.

Use:

- CSS Grid where two-dimensional structure is appropriate.
- Flexbox where one-dimensional alignment is appropriate.
- Intrinsic sizing.
- minmax().
- min().
- max().
- clamp().
- Container queries where useful and supported.
- Responsive content-driven breakpoints.

Avoid:

- Absolute positioning for ordinary layouts.
- Fixed heights that clip natural content.
- Magic-number offsets.
- Excessive negative margins.
- Fragile viewport calculations.
- Layouts that only work at one resolution.
- Arbitrary maximum widths.
- Hidden overflow used to conceal layout bugs.
- Desktop layouts simply compressed onto mobile.

Align related elements to shared visual axes.

Give related information tighter spacing.

Give unrelated groups clearer separation.

Remove unnecessary containers and wrappers.

Give important content appropriate visual weight.

Make every screen feel intentionally composed.
