---
name: development-loop
description: Run this calculator repository's Orient, Decide, Decompose, Specify, Implement, Verify, and Conclude workflow. Use when starting a feature, choosing next work, implementing an agreed slice, or closing a task.
---

# Development loop

Follow the active project mode and read `README.md`, `AGENTS.md`, and the relevant parts of `ROADMAP.md`, `DESIGN.md`, and `JOURNAL.md` when those files exist.

## 1. Orient

State:
- the long-term calculator goal affected by this task;
- the current repository status;
- the active mode and its constraints;
- known decisions and unresolved questions.

Do not infer missing semantics. Ask the user when ambiguity affects observable behaviour or architecture.

## 2. Decide

List no more than five meaningful next features. Recommend one and explain why it is the smallest useful learning increment.

## 3. Decompose

Break the selected feature into independently reviewable slices. Prefer one concept or behaviour per slice. Identify files likely to change without implementing anything yet.

## 4. Specify

Before implementation, define:
- valid inputs and outputs;
- precedence and associativity where relevant;
- errors and boundary conditions;
- integer overflow policy;
- table-driven test cases;
- useful properties, fuzz seeds, and Python differential cases.

Record durable architecture or mathematical semantics in `DESIGN.md`; record priority and decomposition changes in `ROADMAP.md` only when the user asks or the active mode permits edits.

## 5. Implement

Respect the active mode:
- Tutor: hints and questions; no source edits or complete solution unless requested.
- Reviewer: findings only; no source edits.
- Pair: one agreed small change, explain it, then stop.
- Delegate: implement the complete agreed slice with tests.

Prefer standard-library, idiomatic Go and explicit, readable designs. Do not add dependencies or unrelated refactors.

## 6. Verify

Use the narrowest useful checks first, then the repository checks:

```sh
gofmt -l .
go vet ./...
go test ./...
```

Also consider fuzz, properties, differential tests against Python, and benchmarks when relevant. Never weaken or rewrite acceptance tests just to pass.

## 7. Conclude

Report:
- completed behaviour;
- verification run and results;
- decisions and trade-offs;
- Go concepts learned;
- unresolved risks and the next smallest step.

Update `JOURNAL.md` only when asked or when it is explicitly part of the agreed task. Never commit without approval.
