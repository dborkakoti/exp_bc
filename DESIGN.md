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

## Minimum integer expression language

### Architecture and values

The first evaluator returns exact `int64` values. The AST represents expression syntax rather than a concrete numeric implementation:

- an integer-literal node retains its source text or unsigned magnitude and source span;
- unary and binary expression nodes retain their operator, operands, and source span;
- parentheses determine grouping but need not have their own AST node.

Do not introduce a common `Number` interface yet. A future arbitrary-precision or rational evaluator should be able to interpret the same syntax-oriented AST without redesigning it.

### Lexical grammar

Only ASCII decimal integer literals are supported initially. Leading zeros are valid and have no octal meaning. Python-style underscores are valid only between digits.

```ebnf
digit   = "0" … "9" ;
integer = digit, { digit | ("_", digit) } ;
```

Examples:

- valid: `0`, `00042`, `1_000`, `12_345_678`;
- invalid: `_1`, `1_`, `1__0`, `12.3`, `0xff`, `1e6`, and non-ASCII digits.

Unknown characters are errors and are never silently ignored. Whitespace is ignored between tokens, but must not join tokens: `12 34` is a syntax error, not `1234`.

Recognised operators and punctuation are `+`, `-`, `*`, `/`, `%`, `^`, `(`, and `)`. `^` means exponentiation, following calculator and `bc` convention; `**` is not an alias in this milestone.

### Grammar

```ebnf
expression     = additive ;
additive       = multiplicative, { ("+" | "-"), multiplicative } ;
multiplicative = unary, { ("*" | "/" | "%"), unary } ;
unary          = ("+" | "-"), unary | power ;
power          = primary, [ "^", unary ] ;
primary        = integer | "(", expression, ")" ;
```

Unary signs are operators rather than part of integer tokens. Exponentiation is right-associative; the other binary operators are left-associative. From highest binding to lowest:

1. literals and parentheses;
2. exponentiation `^`;
3. unary `+` and `-`;
4. `*`, `/`, and `%`;
5. `+` and `-`.

Consequently:

- `2^3^2` is `2^(3^2)` and evaluates to `512`;
- `-2^2` is `-(2^2)` and evaluates to `-4`;
- `(-2)^2` evaluates to `4`.

### Arithmetic semantics

Addition, subtraction, and multiplication return their exact mathematical result only when it fits in `int64`.

Division `/` is exact integer division. It succeeds only when the dividend is evenly divisible by the divisor. For example, `6/3` is `2`, while `7/3` produces `NonIntegerResultError`. Division by zero produces `DivisionByZeroError`.

Remainder `%` follows Go semantics: the quotient is truncated toward zero and the remainder has the sign of the dividend or is zero. It remains valid when `/` would reject an inexact quotient; for example, `-7%3` is `-1`.

Exponentiation accepts non-negative integer exponents only. Negative exponents produce `NonIntegerResultError` in this milestone, including mathematically integral cases such as `1^-1`. Define `0^0` as `1`.

### Bounds and overflow

Any syntactically valid literal or exact operation result outside the `int64` range produces `OverflowError`. The evaluator returns no wrapped or clamped numeric value with that error. Every intermediate operation must also be representable.

The minimum `int64` value is expressible in both forms:

```text
-9223372036854775808
-(9223372036854775808)
```

The positive magnitude `9223372036854775808` may therefore be retained syntactically until an enclosing unary minus is applied. By itself, under unary plus, or under a second negation, it produces `OverflowError`.

Important boundaries include:

- `2^62` is `4611686018427387904`;
- `2^63` produces `OverflowError`;
- `(-2)^63` is `-9223372036854775808`;
- `(-2)^64` produces `OverflowError`;
- `-9223372036854775808 / -1` produces `OverflowError`.

Exponentiation must use checked exponentiation by squaring or an equivalently bounded algorithm. It must not perform work proportional to the numeric exponent. Expressions such as `9^9^9` must terminate gracefully with an arithmetic or resource error rather than hang or panic.

### Errors and source locations

Stable error categories are:

- `LexicalError`;
- `SyntaxError`;
- `IncompleteInput`;
- `DivisionByZeroError`;
- `NonIntegerResultError`;
- `OverflowError`;
- `ResourceLimitError`.

Errors should carry a byte offset plus one-based line and byte-column locations. Tests should assert stable categories and relevant locations rather than complete incidental prose. Successful values and prompts go to stdout; errors go to stderr.

### Resource limits

Maximum parser or expression nesting depth is 256. Depth 256 is accepted and depth 257 produces `ResourceLimitError`. This limit applies to nested parentheses, unary expressions, and right-associated exponentiation, not to flat operator count.

Flat left-associative input such as a 300-term `1+1+...+1` expression should be accepted and handled without recursive parsing or evaluation proportional to the chain length where practical. Separate input-size and token-count limits will be chosen during implementation.

### REPL behaviour

A blank or whitespace-only submission has no value and no error. After each line, the parser classifies the accumulated input as complete, incomplete, or invalid:

- complete expressions are evaluated immediately and the buffer is cleared;
- incomplete expressions retain the buffer and continue reading;
- invalid expressions write one error to stderr and clear the buffer.

Newlines act as whitespace only while an expression is incomplete. Therefore lines `10` and then `- 3` are two expressions producing `10` and `-3`; lines `10 +` and then `3` form one expression producing `13`.

At an empty buffer, trimmed `exit` and `quit` terminate successfully. EOF at an empty buffer exits silently and successfully. EOF during incomplete input reports unexpected EOF and terminates unsuccessfully. EOF does not repeat the last result.

Use `> ` for a new interactive expression and `... ` for continuation. Non-interactive or piped input has no prompts. Prompt policy should be configurable without adding a terminal-detection dependency initially.

## Testing direction

Begin with table-driven tests using `t.Run`, covering:

- valid and malformed literals, underscores, whitespace, and unknown characters;
- precedence, associativity, parentheses, and unary operators;
- exact and inexact division, remainder signs, and division by zero;
- `int64` boundaries, especially both forms of `MinInt64`;
- exponent boundaries including `2^62`, `2^63`, `(-2)^63`, and explosive towers;
- complete, incomplete, invalid, multiline, EOF, exit, stdout, and stderr behaviour;
- nesting depths 256 and 257 and a valid 300-term flat sum.

Useful properties, with explicit overflow preconditions, include additive and multiplicative identities, commutativity, unary negation away from `MinInt64`, remainder reconstruction, parenthesis invariance, whitespace invariance, and underscore invariance.

Fuzz the lexer, parser, evaluator, and end-to-end pipeline for termination, absence of panics, complete token consumption, valid source spans, stable error classification, and enforcement of resource limits.

Use constrained Python differential tests as an exact oracle. Python arbitrary-precision integers determine whether a result equals an `int64` value or should produce `OverflowError`; `fractions.Fraction` can determine whether division is integral. Generate trusted bounded ASTs rather than evaluating arbitrary input strings, and apply depth, exponent, and process-time limits.
