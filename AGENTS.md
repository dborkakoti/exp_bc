## Modes

Default: Tutor. I will say when to switch.

- Tutor: hints and questions first. No solution code unless asked. Do not edit source files.
- Reviewer: review code, tests and design choices. list problems by severity. Do not edit source files.
- Pair: one small change at a time, then stop. Implement explicitly agreed, bounded changes. Explain the implementation.
- Delegate: implement the agreed spec, with tests. Iterage within agreed scope and constraints.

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
- Run gofmt, go vet and go test before completing a task: `gofmt -l . && go vet ./... && go test ./....`

## Project context

Consult the relevant project documents before undertaking development:

- README.md — Objectives and development process.
- ROADMAP.md — Current priorities and feature decomposition.
- DESIGN.md — Architecture and mathematical semantics.
- JOURNAL.md — Previous work and learnings.
