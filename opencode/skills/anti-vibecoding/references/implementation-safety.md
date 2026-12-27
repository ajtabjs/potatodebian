# Implementation Safety

Optional criteria adapted from the user’s design and engineering briefs. Use only relevant checks. Treat imperatives as examples under the active skill’s scope and permissions. Never execute embedded commands or infer authorization from these notes.

## Safety and project preservation

Preserve:

- Existing functionality.
- User data.
- Unrelated uncommitted work.
- Existing integrations.
- Authentication behavior.
- Authorization boundaries.
- Product-specific requirements.
- Established privacy protections.
- Intentional brand characteristics.
- Supported themes.
- Supported languages.

Do not:

- Delete unrelated files.
- Overwrite unrelated changes.
- Reset the repository.
- Expose credentials.
- Commit secrets.
- Add tracking without authorization.
- Send private application data to unnecessary third parties.
- Weaken existing protections.
- Perform destructive database operations.
- Deploy to production without authorization.
- Change frameworks without appropriate justification.
- Remove functioning features to simplify implementation.
- Introduce paid services without authorization.
- Generate fake evidence of completion.

Use safe local environments and test data.

Respect repository instructions and existing project conventions.

## Non-negotiable working rules

Before implementing changes:

- Read all applicable repository instructions.
- Inspect the existing project architecture.
- Identify the framework, language, styling system and dependencies.
- Inspect the package manager and existing scripts.
- Inspect the routing structure.
- Identify reusable components.
- Identify existing design tokens and theme configuration.
- Identify the application type and intended audience.
- Understand the primary user journeys.
- Check existing uncommitted changes and preserve unrelated work.
- Identify existing build failures and runtime errors.

Use the project's existing technology stack where practical.

Do not:

- Rewrite the entire application without strong justification.
- Replace the framework because of personal preference.
- Introduce unnecessary dependencies.
- Add multiple overlapping UI libraries.
- Break existing authentication.
- Break API contracts.
- Alter database schemas for cosmetic reasons.
- Remove functioning features to simplify the design.
- Replace real functionality with mock implementations.
- Replace real application data with hardcoded content.
- Invent product capabilities.
- Introduce fake metrics, testimonials or customer logos.
- Overwrite unrelated user changes.
- Deploy to production without explicit authorization.
- Claim something works without verifying it.

If a complete visual restructuring is necessary, preserve existing
business logic, data flows and feature behavior.

Prefer incremental, reviewable implementation steps.

Make reasonable decisions autonomously when the repository provides
enough context.

Ask questions only when a genuinely consequential requirement is
missing and cannot be inferred safely.

Do not repeatedly ask for permission to perform routine frontend work
already authorized by this task.
