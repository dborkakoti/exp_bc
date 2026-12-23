# Design

This document records durable architecture and mathematical semantics. Do not treat undecided items as implicit requirements.

## Intended architecture

```text
CLI / future TUI
    -> lexer
    -> parser
    -> AST
    -> evaluator / engine
    -> formatter / representation
```

Initial design principles:

- Keep the engine independent of the interactive interface.
- Use an AST as the boundary between parsing and evaluation.
- Prefer standard-library Go and small, explicit package APIs.
- Avoid premature numeric abstractions. Introduce interfaces only when multiple numeric implementations create a real substitution boundary.
- Keep formatting separate from evaluation so alternate representations can be added later.
- Errors should be useful to a command-line user and testable without matching incidental prose.

## Initial milestone

A REPL evaluates a small expression language over bounded Go integers. It is intentionally a stepping stone to arbitrary-precision integers, not the final numeric model.

## Semantics requiring a decision

Before parser or evaluator implementation, specify:

- exact lexical grammar for integer literals;
- supported binary operators;
- whether unary `+` and `-` are included initially;
- precedence and associativity, especially exponentiation and unary minus;
- integer division and remainder semantics;
- exponent domain and handling of negative exponents;
- overflow detection versus Go wraparound;
- resource limits for deeply nested or explosive expressions such as `9^9^9`;
- error categories and whether errors carry byte, rune, line, or column locations;
- whitespace rules;
- REPL exit commands, empty-line behaviour, and EOF behaviour.

## Testing direction

Begin with table-driven tests using `t.Run`. Add boundary and malformed-input tests with each feature. Evolve toward fuzzing, mathematical properties with explicit domains, constrained differential testing against Python, and targeted benchmarks.
