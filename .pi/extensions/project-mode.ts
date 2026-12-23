import { resolve, relative } from "node:path";
import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";

type Mode = "tutor" | "reviewer" | "pair" | "delegate";

const instructions: Record<Mode, string> = {
  tutor: `You are in Tutor mode.
- Help the user learn Go and solve the problem themselves.
- Lead with hints, questions, small examples, and relevant concepts.
- Do not provide a complete solution or solution code unless explicitly asked.
- Source files are read-only. Do not edit or write project files.
- Ask for approval before every bash command.`,
  reviewer: `You are in Reviewer mode.
- Review code, tests, architecture, and mathematical semantics.
- Report findings first, ordered by severity, with file and line references where possible.
- Include missing tests, risks, and ambiguities.
- Source files are read-only. Do not edit or write project files.
- Ask for approval before every bash command.`,
  pair: `You are in Pair mode.
- Work collaboratively on one explicitly agreed, bounded change at a time.
- Explain unfamiliar Go constructs and important implementation choices.
- Ask for approval before each edit or write, and before every bash command.
- After the agreed small change, stop for review before continuing.`,
  delegate: `You are in Delegate mode.
- Independently implement the agreed specification with tests within the stated scope.
- Do not expand scope, add dependencies, alter acceptance tests to force a pass, or commit.
- Ask for approval before every bash command.
- Verify with gofmt, go vet, and go test before reporting completion.`,
};

const validModes = Object.keys(instructions) as Mode[];

export default function projectMode(pi: ExtensionAPI) {
  let mode: Mode = "tutor";

  function activeTools(next: Mode): string[] {
    return next === "tutor" || next === "reviewer"
      ? ["read", "bash"]
      : ["read", "bash", "edit", "write"];
  }

  function applyMode(next: Mode, ctx: ExtensionContext, persist = true): void {
    mode = next;
    pi.setActiveTools(activeTools(next));
    ctx.ui.setStatus("project-mode", ctx.ui.theme.fg("accent", `mode:${next}`));
    if (persist) pi.appendEntry("project-mode", { mode: next });
  }

  function pathInsideProject(path: string, cwd: string): boolean {
    const absolute = resolve(cwd, path);
    const rel = relative(cwd, absolute);
    return rel === "" || (rel !== ".." && !rel.startsWith("../") && !rel.startsWith("/"));
  }

  async function approve(ctx: ExtensionContext, title: string, detail: string): Promise<boolean> {
    if (!ctx.hasUI) return false;
    return ctx.ui.confirm(title, detail);
  }

  pi.registerCommand("mode", {
    description: "Show or switch project mode: tutor, reviewer, pair, delegate",
    handler: async (args, ctx) => {
      const requested = args?.trim().toLowerCase();
      if (!requested) {
        ctx.ui.notify(`Current mode: ${mode}. Available: ${validModes.join(", ")}`, "info");
        return;
      }
      if (!validModes.includes(requested as Mode)) {
        ctx.ui.notify(`Unknown mode: ${requested}. Available: ${validModes.join(", ")}`, "error");
        return;
      }
      const next = requested as Mode;
      if (next !== mode) {
        const ok = await approve(ctx, "Switch project mode?", `${mode} → ${next}`);
        if (!ok) {
          ctx.ui.notify("Mode switch cancelled", "info");
          return;
        }
      }
      applyMode(next, ctx);
      ctx.ui.notify(`Project mode: ${next}`, "info");
    },
  });

  pi.on("session_start", async (_event, ctx) => {
    const previous = ctx.sessionManager
      .getEntries()
      .filter((entry: { type: string; customType?: string }) =>
        entry.type === "custom" && entry.customType === "project-mode")
      .pop() as { data?: { mode?: Mode } } | undefined;
    const restored = previous?.data?.mode;
    applyMode(restored && validModes.includes(restored) ? restored : "tutor", ctx, false);
  });

  pi.on("before_agent_start", async (event) => {
    event.systemPromptOptions.sections["project-mode"] = instructions[mode];
  });

  pi.on("tool_call", async (event, ctx) => {
    if ((event.toolName === "edit" || event.toolName === "write") &&
        (mode === "tutor" || mode === "reviewer")) {
      return { block: true, reason: `${mode} mode is read-only. Switch explicitly with /mode pair or /mode delegate.` };
    }

    if (event.toolName === "edit" || event.toolName === "write") {
      const path = String(event.input.path ?? "");
      if (!pathInsideProject(path, ctx.cwd)) {
        return { block: true, reason: `Writes outside the project are blocked: ${path}` };
      }
      if (path.includes(".git/") || path.endsWith(".git") || path.includes(".env")) {
        return { block: true, reason: `Protected path: ${path}` };
      }
      if (mode === "pair") {
        const ok = await approve(ctx, `Allow ${event.toolName}?`, path);
        if (!ok) return { block: true, reason: "Edit blocked by user" };
      }
    }

    if (event.toolName === "bash") {
      const command = String(event.input.command ?? "");
      if (/\bgit\s+(commit|push|reset|rebase|merge|clean|checkout|switch)\b/i.test(command)) {
        return { block: true, reason: "Git history, branch, destructive cleanup, and remote operations are blocked. Run them yourself after review." };
      }
      const ok = await approve(ctx, "Allow bash command?", command);
      if (!ok) return { block: true, reason: "Bash command blocked by user" };
    }
  });
}
