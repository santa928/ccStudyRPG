export type VirtualNode = VirtualFile | VirtualDirectory;

export interface VirtualFile {
  readonly type: "file";
  readonly content: string;
}

export interface VirtualDirectory {
  readonly type: "directory";
  readonly children: Readonly<Record<string, VirtualNode>>;
}

export interface GitState {
  readonly branch: string;
  readonly stagedFiles: readonly string[];
  readonly modifiedFiles: readonly string[];
}

export interface TerminalSession {
  readonly cwd: string;
  readonly files: VirtualDirectory;
  readonly git: GitState;
  readonly history: readonly TerminalHistoryEntry[];
}

export interface TerminalHistoryEntry {
  readonly command: string;
  readonly output: string;
  readonly success: boolean;
}

export interface CommandResult {
  readonly session: TerminalSession;
  readonly output: string;
  readonly success: boolean;
}
