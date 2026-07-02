import type { CommandResult, TerminalSession, VirtualDirectory, VirtualNode } from "@/domain/terminal/types";

function normalizePath(cwd: string, inputPath: string): string {
  const rawParts = inputPath.startsWith("/") ? inputPath.split("/") : `${cwd}/${inputPath}`.split("/");
  const parts: string[] = [];

  for (const part of rawParts) {
    if (!part || part === ".") {
      continue;
    }

    if (part === "..") {
      parts.pop();
      continue;
    }

    parts.push(part);
  }

  return `/${parts.join("/")}`;
}

function getNode(root: VirtualDirectory, absolutePath: string): VirtualNode | null {
  const parts = absolutePath.split("/").filter(Boolean);
  let current: VirtualNode = root;

  for (const part of parts) {
    if (current.type !== "directory") {
      return null;
    }

    const next: VirtualNode | undefined = current.children[part];
    if (!next) {
      return null;
    }

    current = next;
  }

  return current;
}

function withHistory(session: TerminalSession, command: string, output: string, success: boolean): TerminalSession {
  return {
    ...session,
    history: [...session.history, { command, output, success }]
  };
}

function result(session: TerminalSession, command: string, output: string, success = true): CommandResult {
  return {
    session: withHistory(session, command, output, success),
    output,
    success
  };
}

function listDirectory(session: TerminalSession, command: string, targetPath: string): CommandResult {
  const node = getNode(session.files, targetPath);
  if (!node) {
    return result(session, command, `ls: ${targetPath}: その場所は見つかりません`, false);
  }

  if (node.type !== "directory") {
    return result(session, command, `ls: ${targetPath}: ディレクトリではありません`, false);
  }

  return result(session, command, Object.keys(node.children).sort().join("\n"));
}

function readFile(session: TerminalSession, command: string, targetPath: string): CommandResult {
  const node = getNode(session.files, targetPath);
  if (!node) {
    return result(session, command, `cat: ${targetPath}: ファイルが見つかりません`, false);
  }

  if (node.type !== "file") {
    return result(session, command, `cat: ${targetPath}: ファイルではありません`, false);
  }

  return result(session, command, node.content.trimEnd());
}

function gitStatus(session: TerminalSession, command: string): CommandResult {
  const staged = session.git.stagedFiles.map((file) => `  staged: ${file}`).join("\n");
  const modified = session.git.modifiedFiles.map((file) => `  modified: ${file}`).join("\n");
  const body = [staged, modified].filter(Boolean).join("\n") || "  nothing to commit, working tree clean";

  return result(session, command, `On branch ${session.git.branch}\n${body}`);
}

/**
 * Runs a whitelisted command in the lesson terminal's virtual file system.
 */
export function runCommand(session: TerminalSession, rawCommand: string): CommandResult {
  const command = rawCommand.trim();
  const [program, ...args] = command.split(/\s+/);

  if (!program) {
    return result(session, command, "", true);
  }

  if (program === "pwd") {
    return result(session, command, session.cwd);
  }

  if (program === "ls") {
    const targetPath = normalizePath(session.cwd, args[0] ?? ".");
    return listDirectory(session, command, targetPath);
  }

  if (program === "cd") {
    const targetPath = normalizePath(session.cwd, args[0] ?? "/");
    const node = getNode(session.files, targetPath);
    if (!node || node.type !== "directory") {
      return result(session, command, `cd: ${targetPath}: 移動できません`, false);
    }

    return result({ ...session, cwd: targetPath }, command, targetPath);
  }

  if (program === "cat") {
    const targetPath = normalizePath(session.cwd, args[0] ?? "");
    return readFile(session, command, targetPath);
  }

  if (program === "git" && args[0] === "status") {
    return gitStatus(session, command);
  }

  return result(session, command, "その呪文は登録されていません。候補チップかヒントを確認してください。", false);
}
