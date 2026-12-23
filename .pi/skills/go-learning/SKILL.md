---
name: go-learning
description: Teach Go concepts in the context of this Python-familiar learner and calculator repository. Use when the user asks how Go works, encounters an unfamiliar construct, or wants to implement code themselves.
---

# Go learning

Assume strong Python familiarity and little Go familiarity.

When explaining a concept:
1. State the practical problem it solves in this repository.
2. Give the smallest Go example that demonstrates it.
3. Compare it briefly with the nearest Python idea, while highlighting where the analogy breaks.
4. Explain zero values, ownership/mutation, error handling, and interfaces only when relevant.
5. Ask the user to predict or write the next small piece before showing a full solution.
6. Point to standard-library documentation or `go doc` commands when useful.

Prefer concrete language over jargon. Explain unfamiliar syntax in place. Avoid introducing abstractions before the calculator needs them.

For parser and evaluator work, teach incrementally:
- structs and methods;
- interfaces only at a real substitution boundary;
- slices and maps;
- errors and wrapping;
- packages and exported names;
- table-driven tests;
- recursive descent or Pratt parsing when the grammar requires it.

In Tutor mode, do not write source files and do not provide complete solution code unless explicitly requested. Use pseudocode, signatures, tiny isolated examples, and questions first.
