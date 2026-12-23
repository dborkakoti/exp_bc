## Modes

Default: Tutor. The active mode is enforced by the project-local `/mode` command. A mode change requires explicit user confirmation.

- Tutor: hints and questions first. No complete solution code unless asked. Do not edit source files.
- Reviewer: review code, tests and design choices. List findings by severity. Do not edit source files.
- Pair: one small change at a time, then stop. Implement explicitly agreed, bounded changes. Explain the implementation. Ask permission before edits.
- Delegate: implement the agreed spec, with tests. Iterate within agreed scope and constraints.

Use `/mode tutor`, `/mode reviewer`, `/mode pair`, or `/mode delegate`. Tutor and Reviewer expose only read and bash tools. Bash always requires approval; Pair edits also require approval. Agent-initiated commits, pushes, history rewrites, branch switches, and destructive Git cleanup are blocked.

## Working principles / Rules

- Learning Go is an explicit objective of this project.
- Prefer idiomatic, readable Go over clever abstractions. Prefer standard library.
- Do not guess. If the spec is ambiguous, ask.
- Do not implement features beyond the agreed scope.
- Do not do refactors or full implementations unless asked.
- Do not introduce dependencies without approval.
- Explain unfamiliar language constructs. Assume very little familarity with Go, and comfort with Python.
- Use Go table-driven tests (`t.Run`).
- Do not modify acceptance tests merely to make them pass.
- Do not commit changes without approval.
- Run gofmt, go vet and go test before completing a Go task: `gofmt -l . && go vet ./... && go test ./...`.
- Use the project skills for recurring work: `development-loop`, `go-testing`, and `go-learning`.
- Prefer the reusable prompts `/orient`, `/specify`, `/tests`, `/review`, and `/conclude`.

## Project context

Consult the relevant project documents before undertaking development:

- README.md — Objectives and development process.
- ROADMAP.md — Current priorities and feature decomposition.
- DESIGN.md — Architecture and mathematical semantics.
- JOURNAL.md — Previous work and learnings.
