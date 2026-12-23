# Journal

A lightweight chronological record of completed work, decisions, and learning. Add entries after a development slice rather than using this as a backlog.

## 2026-12-23 — Harness bootstrap

- Established project-local Pi configuration under `.pi/`.
- Added explicit Tutor, Reviewer, Pair, and Delegate modes with Tutor as the default.
- Added approval gates for bash, Pair-mode edits, and mode changes; blocked commits and other high-risk Git operations from agent bash calls.
- Added reusable development-loop, Go testing, and Go learning skills.
- Added prompts for orientation, specification, testing, review, and conclusion.
- Added initial `ROADMAP.md` and `DESIGN.md` scaffolding.

### Learning

- `AGENTS.md` supplies persistent project instructions.
- Skills carry reusable, detailed workflows and load on demand.
- Prompt templates provide short explicit slash commands.
- Pi extensions are required for actual enforcement; prose instructions alone are not a security boundary.
