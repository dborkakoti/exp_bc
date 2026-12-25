# Roadmap

This document captures the **Decide** and **Decompose** stages. Keep only the current direction and near-term slices here; completed work and learning belong in `JOURNAL.md`.

## Current milestone: first end-to-end integer calculator

Goal: evaluate a deliberately small integer expression language through a REPL while keeping the interface, parser, AST, evaluator, and formatter separable.

## Approved direction

The minimum integer expression language is specified in `DESIGN.md`. It uses syntax-oriented integer AST nodes and an `int64` evaluator, with unary `+` and `-`, parentheses, and binary `+`, `-`, `*`, exact `/`, `%`, and right-associative `^`.

Do not introduce a generic `Number` interface until multiple numeric implementations establish a concrete substitution boundary.

## Candidate next features

1. Create the Go module and minimal package boundaries for syntax, parsing, evaluation, formatting, and the CLI.
2. Implement integer literal lexing/parsing and AST representation, including underscores and `MinInt64` boundary forms.
3. Implement unary operators, parentheses, and incomplete-input classification for multiline REPL use.
4. Implement binary precedence and associativity with checked `int64` arithmetic and exact division.
5. Integrate the REPL, stdout/stderr separation, prompts, exit commands, EOF handling, and resource limits.

## Recommended first implementation slice

Build an integer-literal vertical slice through the real architecture:

```text
input -> lexer/parser -> AST -> int64 evaluator -> formatter -> output
```

Include decimal literals, valid underscore placement, leading zeros, surrounding whitespace, overflow classification, and both valid forms of `MinInt64`. Test normal, malformed, and boundary cases using table-driven tests before adding operators.

## First-milestone decomposition

1. Go module and explicit package APIs.
2. Literal tokens, source spans, AST node, parsing, evaluation, and formatting.
3. Parentheses and unary operators, including nesting-depth accounting.
4. Multiplicative operators: `*`, exact `/`, and `%`.
5. Additive operators: `+` and `-`.
6. Right-associative exponentiation with checked exponentiation by squaring.
7. Complete/incomplete/invalid parser outcomes and multiline buffering.
8. REPL integration, prompts, stdout/stderr, `exit`, `quit`, and EOF.
9. Resource and adversarial tests, including depth 256/257, 300-term flat sums, and exponent towers.

## Later milestones

### Arbitrary-precision integers

- Replace bounded `int64` evaluation while preserving expression syntax and AST meaning.
- Remove integer overflow for operations whose resource use remains acceptable.
- Revisit limits for large literals, powers, and intermediate values.

### First-class rational numbers

- Make inexact division such as `7/3` produce a normalized exact rational rather than `NonIntegerResultError`.
- Make negative powers such as `2^-3` produce exact rational values.
- Decide canonical normalization, denominator signs, formatting, mixed integer/rational operations, and zero-to-negative-power errors.
- Introduce a shared numeric abstraction only when integer and rational implementations demonstrate the need.

### Resource hardening

- Revisit the initial parser/expression nesting limit of 256.
- Choose and document input-size and token-count limits.
- Ensure very large flat expressions are parsed and evaluated iteratively where appropriate.
- Add cancellation or time budgets for expensive arbitrary-precision work.
- Test adversarial exponent towers, deeply nested input, large literals, and memory use.

### Richer multiline interaction

- Support multiline function calls and future collection literals through delimiter-aware incomplete parsing.
- Add an explicit way to cancel accumulated incomplete input.
- Consider explicit continuation syntax where a complete expression must span lines.
- Revisit one-error-per-submission recovery as the grammar grows.

### Broader calculator features

- Real numbers and numeric approximation.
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
