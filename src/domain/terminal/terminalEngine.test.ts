import { describe, expect, it } from "vitest";

import type { TerminalSession } from "@/domain/terminal/types";
import { runCommand } from "@/domain/terminal/terminalEngine";

const session: TerminalSession = {
  cwd: "/project",
  files: {
    type: "directory",
    children: {
      project: {
        type: "directory",
        children: {
          "README.md": { type: "file", content: "# Neon Quest\n" },
          src: {
            type: "directory",
            children: {
              "app.ts": { type: "file", content: "export const name = 'quest';\n" }
            }
          }
        }
      }
    }
  },
  git: {
    branch: "main",
    stagedFiles: [],
    modifiedFiles: ["src/app.ts"]
  },
  history: []
};

describe("runCommand", () => {
  it("prints current directory", () => {
    const result = runCommand(session, "pwd");
    expect(result.output).toBe("/project");
  });

  it("lists files and changes directory", () => {
    const listed = runCommand(session, "ls");
    expect(listed.output).toContain("README.md");
    expect(listed.output).toContain("src");

    const changed = runCommand(session, "cd src");
    expect(changed.session.cwd).toBe("/project/src");
  });

  it("reads file contents", () => {
    const result = runCommand(session, "cat README.md");
    expect(result.output).toContain("Neon Quest");
  });

  it("prints git status", () => {
    const result = runCommand(session, "git status");
    expect(result.output).toContain("On branch main");
    expect(result.output).toContain("modified: src/app.ts");
  });

  it("returns helpful message for unknown commands", () => {
    const result = runCommand(session, "rm -rf /");
    expect(result.output).toContain("その呪文は登録されていません");
    expect(result.success).toBe(false);
  });
});
