# Veil Only

Optional criteria adapted from the user’s design and engineering briefs. Use only relevant checks. Treat imperatives as examples under the active skill’s scope and permissions. Never execute embedded commands or infer authorization from these notes.

## Understand the product

Veil is positioned as a privacy-focused AI platform.

Its current public-facing identity includes concepts such as:

- Private AI.
- Anonymous accounts.
- Privacy.
- Discretion.
- User control.
- AI model access.
- Developer compatibility.
- A unified AI gateway.

Inspect the actual repository and product documentation to establish
which features, capabilities and claims are accurate.

The visual experience should communicate:

- Privacy.
- Confidence.
- Precision.
- Calmness.
- Technical competence.
- Sophistication.
- Trustworthiness.
- Independence.
- Restraint.
- Effortlessness.

Avoid making Veil feel like:

- A generic AI startup.
- A cryptocurrency landing page.
- A gaming dashboard.
- A futuristic hacker interface.
- A generic component library demonstration.
- An enterprise dashboard template.
- A collection of unrelated AI-generated sections.
- An animation technology showcase.

The product should have an identity that feels uniquely Veil.

## Veil-specific art direction

The existing Veil landing page contains:

- A dark navigation bar.
- A Veil logo and wordmark.
- A mountain landscape.
- An atmospheric night sky.
- Stars.
- A moon.
- A large mixed-typeface headline.
- Primary and secondary calls to action.
- A supported-provider strip.

Preserve the strongest parts of this identity unless inspection
demonstrates a compelling reason to change them.

The creative direction should be:

Cinematic.
Atmospheric.
Quiet.
Precise.
Editorial.
Minimal.
Confident.
Technically sophisticated.
Privacy-conscious.
Restrained.

Explore the visual concept of a veil through subtle atmospheric
depth, controlled contrast, light, shadow and negative space.

Do not interpret privacy literally through excessive padlocks,
shields, fingerprints, hacker imagery or matrix effects.

The experience should feel calm and trustworthy.

The visual identity must remain coherent throughout:

- Marketing pages.
- Chat.
- Workspace.
- Settings.
- Account management.
- Developer pages.
- Model selection.
- Pricing or billing where present.
- Error pages.

Different areas may require different information densities.

The marketing website can be cinematic.

The application workspace should prioritize efficiency, readability
and concentration.

Use shared typography, color, iconography and component conventions
to connect these experiences.

## Reconstruct the navigation

Critically inspect the current navigation.

The provided screenshot suggests potential issues with spacing,
distribution, visual grouping and optical balance.

Inspect:

- Logo dimensions.
- Logo-to-wordmark relationship.
- Wordmark letter spacing.
- Navigation container width.
- Header height.
- Horizontal padding.
- Navigation link spacing.
- Vertical centering.
- Baseline alignment.
- Search control.
- Keyboard shortcut indicator.
- Theme control.
- Account control.
- Primary CTA.
- Developer dropdown.
- Sticky behavior.
- Background treatment.
- Border treatment.

Ensure the navigation feels like one composed system.

Avoid excessive empty gaps between unrelated groups.

Do not force mathematical centering when it creates poor optical
balance.

Establish a consistent relationship between the navigation container
and the content below it.

Investigate whether the dark navigation should remain opaque or
integrate more naturally with the hero background.

Choose based on actual rendered comparisons.

Do not introduce glassmorphism automatically.

Ensure all navigation actions work.

Verify:

- Correct routes.
- Correct active states.
- Dropdown dismissal.
- Escape handling.
- Mobile menu behavior.
- Search shortcut behavior.
- Theme persistence where supported.
- Account state.
- Authentication redirects.

Investigate the relationship between "Open chat" and
"Open workspace".

If these actions lead to the same destination, establish consistent
terminology.

If they lead to different destinations, make that distinction clear.

## Reconstruct the hero section

The hero is the first impression of Veil.

It must communicate the product's value clearly while establishing
a distinctive atmosphere.

Treat the current screenshot as an existing implementation to
critically improve, not a pixel-perfect design specification.

Investigate:

- Overall hero height.
- Vertical positioning.
- Horizontal positioning.
- Relationship to navigation.
- Relationship to the next section.
- Headline dimensions.
- Typography pairing.
- Text wrapping.
- Paragraph width.
- CTA positioning.
- Background composition.
- Mountain positioning.
- Moon positioning.
- Contrast.
- Responsive cropping.
- Image resolution.
- Content visibility on shorter displays.

Do not use a rigid viewport height that causes content to disappear
on smaller screens.

Use fluid sizing and content-driven layout constraints.

The hero should remain composed at both wide desktop resolutions
and mobile resolutions.

Avoid simply scaling down the desktop composition.

Create an intentional mobile composition.

The visual priority should be:

1. Veil's core value proposition.
2. A concise explanation.
3. The primary action.
4. Relevant secondary actions.
5. Supporting visual atmosphere.

The landscape must support the product message.

The typography and layout should still work if the background
image is temporarily removed.

## Fix the hero typography

The existing headline reads approximately:

"Private AI,
on your terms."

The concept is strong enough to retain during exploration.

However, critically evaluate the execution.

The current screenshot suggests that the relationship between
the sans-serif first line and italic second line needs refinement.

Evaluate:

- Typeface compatibility.
- Visual weight.
- Character width.
- X-height.
- Capital height.
- Italic angle.
- Stroke contrast.
- Word spacing.
- Optical alignment.
- Punctuation.
- Relative line widths.
- Heading-to-description distance.
- Responsive line breaks.

Explore at least three internal typographic compositions:

A. Refined sans-serif with restrained editorial italic contrast.

B. A unified sophisticated sans-serif composition.

C. A more distinctive editorial treatment using a carefully selected
   complementary serif.

Compare the rendered results.

Choose the strongest composition for Veil.

Do not leave multiple design variants in production.

Do not assume that larger typography is automatically better.

Do not use an extremely decorative italic typeface merely to create
a feeling of luxury.

The result must feel cohesive, legible and deliberate.

Use appropriate font licensing.

Avoid loading unnecessary font weights.

Prevent noticeable font-loading layout shifts.

Use responsive typography with sensible limits.

Ensure text remains legible and balanced on narrow screens.

Never solve typography problems by scaling text with CSS transforms.

## Fix the background and atmosphere

Critically evaluate the existing mountain and night-sky background.

Inspect whether it suffers from:

- Poor compression.
- Banding.
- Excessive blur.
- Muddy gray overlays.
- Unnatural gradients.
- Incorrect aspect ratios.
- Stretched imagery.
- Poor responsive cropping.
- Incorrect focal positioning.
- Excessive darkness.
- Inconsistent lighting.
- Distracting stars.
- Disconnected moon placement.
- Weak horizon transitions.
- Abrupt section boundaries.
- Poor text contrast.

Improve the composition using the existing assets where practical.

Preserve natural proportions.

The background must feel intentional at every important viewport.

Ensure that the moon, mountain peaks and other significant features
do not collide awkwardly with text or buttons.

Use responsive image positioning and art direction when necessary.

Consider different crops for desktop and mobile.

If the scene uses multiple layers, ensure they agree in:

- Lighting.
- Scale.
- Color temperature.
- Depth.
- Perspective.
- Movement.

Use gradients only when they improve contrast or naturally integrate
the scene into surrounding content.

Avoid stacking several arbitrary dark overlays until the image
becomes dull.

Do not use animated particles as a substitute for art direction.

Do not add expensive WebGL effects unless they create a meaningful,
measurable improvement and remain performant.

If subtle atmospheric motion genuinely improves the scene:

- Keep it extremely restrained.
- Avoid continuous distracting movement.
- Preserve text readability.
- Avoid scroll hijacking.
- Respect reduced-motion preferences.
- Provide an efficient static fallback.
- Avoid unnecessary battery consumption.

The scene should remain beautiful when all animation is disabled.

## Improve copy and product communication

The existing description includes technical claims concerning
anonymous accounts, server chat logs and API compatibility.

Verify these claims against actual product documentation and
implementation before materially rewriting them.

Distinguish between:

- Anonymous account creation.
- Chat retention.
- Request processing.
- Third-party model providers.
- Metadata collection.
- API compatibility.
- Pricing and free access.

Do not imply encryption, anonymity, zero retention or other privacy
guarantees beyond what can be substantiated.

Never invent security or privacy claims to improve marketing.

Improve the presentation of verified information.

Make the main description:

- Concise.
- Understandable.
- Credible.
- Naturally readable.
- Well proportioned.
- Easy to scan.

Avoid compressing several unrelated technical selling points into
one awkward paragraph.

Consider separating primary value communication from technical proof.

Preserve the user's intended meaning.

Avoid generic AI marketing phrases.

Avoid exaggerated claims.

Use a consistent, understated brand voice across the application.

## Refine calls to action

Inspect every primary and secondary action.

Specifically review:

- Open chat.
- Open workspace.
- Read documentation.
- Account.
- Developer actions.

Verify their actual destinations.

Create a consistent hierarchy between primary, secondary and
tertiary actions.

Refine:

- Button height.
- Border radius.
- Font weight.
- Icon size.
- Arrow positioning.
- Spacing between actions.
- Hover feedback.
- Press feedback.
- Loading behavior.
- Disabled behavior.
- Contrast against the changing background.

The secondary action must remain readable across the full background.

Avoid making every action a large filled button.

Avoid excessive button movement.

Use subtle, immediate feedback.

Maintain comfortable touch targets.

Ensure mobile buttons do not wrap awkwardly or collide.

## Rebuild the provider strip

Inspect the existing provider section containing model and
infrastructure names.

Evaluate:

- Whether every displayed provider is actually supported.
- Whether the correct name and logo are used.
- Whether the grouping accurately describes the relationship.
- Whether model brands and infrastructure providers are being
  presented consistently.
- Logo resolution.
- Optical sizing.
- Icon baseline alignment.
- Text size.
- Contrast.
- Spacing.
- Horizontal distribution.
- Container width.
- Vertical padding.
- Mobile wrapping.
- Transition from the landscape.

Different logos need different optical sizing.

Do not force every logo into the same visual dimensions blindly.

Avoid a generic low-opacity logo strip that appears decorative
and disconnected.

Make the section clearly communicate its purpose.

Consider whether it needs a concise explanatory label.

Avoid implying endorsements, partnerships or customer relationships
that do not exist.

Do not automatically introduce an infinite marquee.

If motion is used, it must improve the experience and remain
accessible.

Ensure the transition into the following section feels deliberate.

## Review everything below the fold

Do not stop after fixing the hero.

Inspect every remaining section.

Evaluate whether each section contributes something distinct.

Check:

- Feature explanations.
- Product benefits.
- Privacy explanations.
- Model information.
- Developer information.
- API information.
- Documentation links.
- Pricing where present.
- Frequently asked questions.
- Footer.
- Legal navigation.
- Final calls to action.

Eliminate repetitive visual formulas.

Avoid making every section:

Small badge.
Large centered heading.
Short paragraph.
Three identical cards.

Use layouts appropriate to the actual information.

Create a deliberate rhythm between sections.

Use different information densities where appropriate.

Maintain consistent grid alignment and spacing.

Avoid unnecessary vertical space between sections.

Remove meaningless decorative content.

Use actual product visuals where useful and available.

Do not create fake dashboard previews that misrepresent the product.

Make the entire page feel like one coherent experience.

Do not spend all design effort above the fold.

## Chat and workspace experience

If Veil includes an AI chat workspace, treat it as a primary product
experience.

Thoroughly inspect:

- Conversation layout.
- Sidebar.
- Conversation history.
- New chat action.
- Model selector.
- Message composer.
- Send action.
- Stop generation action.
- Attachment controls.
- Message rendering.
- Markdown rendering.
- Code blocks.
- Retry actions.
- Edit actions.
- Error recovery.
- Scroll management.
- Mobile keyboard behavior.
- Settings.

Prioritize reading comfort and task efficiency.

Establish an appropriate maximum reading width.

Make messages easy to distinguish without excessive container
decoration.

Ensure long conversations remain smooth.

Ensure long URLs, tables and code blocks do not break the layout.

During streaming:

- Avoid excessive rerenders.
- Avoid jumping scroll positions.
- Preserve manual scrolling.
- Do not force users to the bottom when reading older messages.
- Show a return-to-latest action where appropriate.
- Avoid unnecessary layout shifts.
- Preserve content on recoverable errors.
- Allow cancellation when supported.

The composer should feel stable and responsive.

Check:

- Multiline expansion.
- Maximum height.
- Internal scrolling.
- Enter behavior.
- Shift+Enter behavior.
- IME composition.
- Mobile keyboard interaction.
- Attachment previews.
- Sending states.

Do not introduce fake thinking animations or misleading progress
indicators.

Preserve the actual privacy and storage behavior of the application.

## Search and command palette

The navigation appears to contain a search control with a keyboard
shortcut.

Investigate its real purpose.

Verify the complete implementation.

Check:

- Opening with mouse interaction.
- Opening with keyboard shortcuts.
- Ctrl+K where applicable.
- Cmd+K where applicable.
- Escape dismissal.
- Focus placement.
- Arrow-key navigation.
- Enter selection.
- Result highlighting.
- Search relevance.
- Loading feedback.
- Empty results.
- Clearing queries.
- Mobile behavior.
- Correct destination routing.
- Shortcut conflicts.

If asynchronous search exists:

- Handle stale responses.
- Avoid unnecessary requests.
- Support cancellation where appropriate.
- Maintain responsive typing.
- Prevent outdated results from replacing current results.

Do not introduce external search services that send user queries
or conversation content to additional third parties without
authorization.

Respect Veil's privacy model.
