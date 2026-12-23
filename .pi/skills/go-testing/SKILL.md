---
name: go-testing
description: Design and review tests for the Go calculator, including table-driven, boundary, fuzz, property, differential, and benchmark tests. Use when specifying behaviour, adding tests, investigating failures, or reviewing test quality.
---

# Go calculator testing

Start from observable semantics, not implementation details. If semantics are missing, ask before encoding assumptions.

## Default progression

1. Table-driven unit tests using `t.Run`.
2. Boundary and malformed-input cases.
3. Regression tests for every fixed bug.
4. Property tests for mathematical invariants where preconditions are explicit.
5. Fuzz tests for lexer/parser/evaluator robustness.
6. Differential tests against Python where Python semantics match the project's documented semantics.
7. Benchmarks only after correctness and with a named performance question.

## Calculator concerns

Cover as applicable:
- whitespace and empty input;
- precedence and associativity;
- parentheses and nesting;
- unary versus binary operators;
- division by zero;
- integer boundaries and documented overflow behaviour;
- invalid tokens and incomplete expressions;
- very large or adversarial expressions such as exponent towers;
- useful error locations and stable error categories;
- parse/print/parse round trips once formatting exists.

For algebraic properties, state domain restrictions. Examples:
- `a + b == b + a` only when the current numeric representation and overflow policy permit it;
- `(a + b) + c == a + (b + c)` may fail for bounded integers under overflow;
- `a * 1 == a` and `a + 0 == a` are usually safer initial properties.

## Differential testing

Use a small generated corpus and a Python helper as an oracle only for the shared subset. Avoid `eval` on untrusted input. Prefer a constrained expression generator and explicit timeout/resource limits.

## Review format

Report missing coverage by severity. Distinguish:
- semantic gaps;
- false confidence caused by testing implementation details;
- flaky or nondeterministic tests;
- expensive tests that belong behind a separate command;
- test helpers that obscure failures.
