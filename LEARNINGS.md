# Learnings

This is a handwritten document. This should track the new things that I have learnt as I have gone along.  This may not get maintained as I go along, but it should still capture some of the points.

# Harness setup

2026-12-23

## .pi folder

*settings.json*: set the default tools (`read` and `bash`), default thinking level (off), enabled skill commands; and set up, I think, notices for cache misses and compaction cost.

*extensions/project-mode.ts*: since I specified that there should be modes (tutor, reviewer, pair and delegate) for the graduated learning/autonomy, these are set up as `/mode [mode]` in this `ts` file. It ensures that previously stored mode is restored, confirmations are asked before mode changes and bash commands, and enforces tool use and read / write permissions. 
    It defines a type for `Mode` (string alternatives for the four modes), creates a map of `Mode: string` of type Record, called instructions, with short prompts. And sets the default mode to Tutor.
    It sets up a default function for export, which receives `pi:ExtensionAPI` , and everything else is within that default function. It sets up a function called `activeTools`, which switches the tools that are active for each of the modes. There is a function `pathInsideProject` which resolves a requested path and checks whether the result remains inside the project directory, functions `applyMode` (updates the current mode, activates allowed tools, updates TUI status, optionally stores mode in session) and `approve` (for user confirmation through UI), both of which receive `ctx: ExtensionContext`. There are also calls to `pi.registerCommand("mode", ...)`, `pi.on("session_start", ...)`, `pi.on("before_agent_start", ...)`, `pi.on("tool_call", ...)`, 

*skills/{development-loop,go-learning,go-testing}/SKILL.md*: Contains the name and the description, and then details - ranging from a short one for Learning and Testing, and longer one for the development loop (specifying the orient, decide, decompose, specify, implement, verify, conclude phases).

*prompts/{orient,specify,review,tests,conclude}.md*: Specifies which skill / mode to use: development loop skills (orient, specify, conclude),  testing skill (specify and test) and review mode (review mode); and then gives a short instruction.

# Initial design and specification

2026-12-25

Specification is tough. Not sure it is valid.