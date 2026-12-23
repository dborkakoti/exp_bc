# Roadmap

This document captures the **Decide** and **Decompose** stages. Keep only the current direction and near-term slices here; completed work and learning belong in `JOURNAL.md`.

## Current milestone: first end-to-end integer calculator

Goal: evaluate a deliberately small integer expression language through a REPL while keeping the interface, parser, AST, evaluator, and formatter separable.

## Candidate next features

1. Echo REPL interface with clean EOF and exit behaviour.
2. Expression grammar and AST for integer literals, parentheses, and binary operators.
3. Lexer/parser with documented precedence and associativity.
4. Integer evaluator with explicit division-by-zero and overflow semantics.
5. End-to-end CLI integration and error presentation.

## Recommended first slice

Specify the minimum expression language and architectural package boundaries before creating the Go module. In particular, decide:

- supported operators for the first milestone;
- unary operator support;
- exponentiation semantics and resource limits;
- integer division semantics;
- overflow policy for the initial bounded-integer evaluator;
- error categories and source locations;
- CLI exit commands and EOF behaviour.

## Later milestones

- Arbitrary-precision integers.
- Rational and real numbers.
- Formatting and alternate representations.
- Variables, functions, and standard functions.
- Symbolic manipulation and calculus.
- Lists, matrices, complex numbers, optimisation, and statistics.

## Definition of done for a slice

- Behaviour is specified before implementation.
- Tests cover normal, boundary, and error cases.
- The implementation remains within the agreed scope.
- `gofmt -l .`, `go vet ./...`, and `go test ./...` have been run when a Go module exists.
- Learnings and durable decisions are proposed for `JOURNAL.md` and `DESIGN.md`.
