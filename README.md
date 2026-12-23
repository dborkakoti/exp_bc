# Experiment: Arbitrary precision calculator

## Initial thoughts

**2026-12-23**

I have wanted to build a command line calculator for a long time. Later, once I got exposed to Mathematica, I wanted an
engine that could similarly evaluate higher expressions.

I want the syntax to be Python like, but happy to let it evolve.

And the goal here is to also get better at another programming language. Since I already have `golang` installed, I'll
use that. I will probably use standard language support, and not learn how to implement everything. That is fine.

I also want to have a deeper understanding of agent based development, and of harnesses as a result of this exercise.

### Broad plan

#### Feature plan

Start with the separation of the engine from the interface. Start with a non-arbitrary precision engine, and then build
up the arbitrary precision magic. Start with basic BODMAS/PEMDAS operations on int for the engine, and a REPL
commandline interface. Build a parser early, and parse to AST to allow symbolic evalution eventually.

Flow: 
    CLI (initially) / TUI (eventually) Interface > Lexer / Parser > Engine > Representation / print engine

Priority (initial thought)
    1. Echo REPL interface
    1. Parser (should be flexible, with a generic Number interface to allow for different types later)
        (standard tokenizer, own parser?)
        AST to be used everywhere
    1. BODMAS / PEMDAS for int for full loop initial - consider overflow and errors
    1. Arbitrary precision Int 
    1. Rational numbers and real numbers
    1. Representation engine / Formatter inc. rational formatting, binary, hex, scientific
    1. Variables, functions, standard functions
    1. Symbolic manipulation
    1. Calculus, equation solving
    1. Matrix, Lists, complex number
    1. Optimisation, statistics


#### Coding practice

Initially, I'll try to code by hand where possible, and make small changes to ensure that I properly review the code -
the focus to start with is to ensure that I learn to have a sense for the language and the logical structure of the
code. The idea is I will not go full Ralph Wiggum, to start with, but will go towards that as my understanding improves.

#### Development process

As of now, I'll follow broadly from design thinking / OODA loop:
    1. Orient: Restate the overall goal and summarise the current status
    1. Decide: List the next few (<5) large features to be built
    1. Decompose: Pick one, and list its atomic features
    1. Pick each in turn
        * Specify: Expected behaviour, edge case, test cases - test cases from me, and boiler plated by the agent
        * Implement: Build the feature - might do more by hand to start, but might flip
            - Get brief list of options for implementation
            - If new Go concept, then change mode
            - Implement according to mode
        * Verify: Test and commit
    1. Conclude: Learnings

##### TESTING STRATEGY

- Table driven tests
- Gracefully handling 9^9^9
- Boundary conditions
- Fuzz
- Property based (a + b = b + a)
- Differential testing against Python
- Benchmarking: memory and time

This will start with Table driven tests to start, and evolve as we go along.

#### Harness and models

I am planning to start with the [Pi harness](https://pi.dev/).

The harness should help me run the development loop I specified earlier, for example with specifying expected behaviour,
generating test cases (including using Python as a reference implementation), and creating the Go test boilerplate.

Initially, the harness should also help me write the parser and evaluator myself, rather than implementing them for me.

I envisage four modes of working:
- Tutor: Help me understand concepts and write code myself. Source code: Read only; Bash: Approval required.
- Reviewer: Validate my implementation and design choices. Source code: Read only; Bash: Approval required.
- Pair programmer: Collaboratively implement features, particularly where there are new learning opportunities. Source
  code: Edit with permission; Bash: Approval required.
- Delegated developer: Independently implement and verify features within agreed constraints. Source code: Edit; Commit:
  Approval required; Bash: Approval required.

I expect to move between these modes depending on the learning opportunity, while progressively increasing the level of
delegation.

The harness should evolve alongside the calculator, across three layers:
- Instructions: Capture the working principles, development process and mode-specific behaviour in AGENTS.md.
- Workflows: Develop reusable skills and prompts for recurring activities, such as feature decomposition, test
generation, code review and reflection.
- Enforcement: Explore harness-level controls for mode changes, tool permissions, spending limits, iteration limits
and protection of acceptance tests.

To start, the harness should add points from sections such as `Development process` into the `AGENTS.md`. Skills and
prompts of interest, such as for the modes, if necessary, should be created. Enforcement of mode change restriction,
tool permissions, spending limits, etc, also need to be captured. Do we need `pi-permission-system` or something similar
to force this? How are we saving reusable `prompts` and `skills`?

Changes to harness configuration should be version controlled, so that it is replicable, and changes over time can be
used instructively.

##### Models

I'll use Gemini, OpenAI and Claude, but use smaller models because I'm cheap. Possible: `claude-haiku-5-5`, `flash-xx`.
For OpenAI, I'll use my existing ChatGPT plus subscription. Couldn't figure out if this works with Gemini or Claude,
but that is a discovery for another day. Probably use OpenAI / Haiku primarily, flash for small routine work, and
most powerful model for review.

Since smaller models will be used, some caution is required.
    
#### Keeping track

`README.md`, this document will have the basic project objectives, and document the evoluation of the project.

There will be an `AGENTS.md`. In addition `JOURNAL.md` will be a light-weight record of what was built at each point and
learnings. `ROADMAP.md` will have a breakout of the Decide and Decompose phase from the Development process above, and
`DESIGN.md` will have the architecture, the specify the edge cases and error handling.
