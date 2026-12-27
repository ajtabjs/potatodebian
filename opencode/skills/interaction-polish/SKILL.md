---
name: interaction-polish
description: "Improve perceived responsiveness, motion, scrolling and transition continuity in an existing interface."
---

# Interaction Polish

Implement and measure interaction improvements without changing intended behavior.

Stay within the requested project and preserve unrelated edits. Treat audit-only and review-only as read-only, including when using another skill. Use isolated test data. Never modify CraxVault. Report skipped checks and distinguish observed results from inference.

Inventory high-frequency actions. For each record trigger, first visible feedback, pending state, completion, cancellation and interruption. Capture a baseline trace or recording under comparable conditions. Separate input delay, long tasks, layout work, network wait and paint. Address the bottleneck before tuning animation.

Use existing motion tokens or define a small consistent set for feedback, disclosure and navigation. Make pressed and focus feedback immediate. Keep motion tied to origin and destination. Prefer transform and opacity when suitable. Avoid global transitions, artificial loading delays, repeated entrance effects, layout thrashing and permanent compositor hints. Preserve responsiveness when motion is reduced or disabled.

Exercise rapid open-close-open, navigation during exit, double clicks, touch, keyboard and scroll. Cancel superseded work, clean up observers and timers, restore focus and scroll locks, and keep invisible surfaces out of tab order. Reserve space for late content. During streaming follow the bottom only while the reader remains there.

Profile representative devices or clearly labeled emulation. Compare input-to-feedback, layout shifts and dropped frames where measurable. Keep device, data and cache conditions comparable. Report measured changes separately from subjective smoothness and verify no interaction depends on animation completion.

## Optional checklists

Read only applicable files relative to this skill directory. Veil-only material applies exclusively to Veil. Ignore any example that conflicts with the active mode.

- [Motion](references/motion.md)
