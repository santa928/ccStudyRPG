import type { TerminalSession } from "@/domain/terminal/types";

export function TerminalView({ session }: Readonly<{ session: TerminalSession }>) {
  return (
    <div className="h-full min-h-0 overflow-auto border border-cyan-300/50 bg-black/80 p-3 font-mono text-xs leading-5 text-green-200 sm:text-sm sm:leading-6">
      <div className="text-cyan-200">{session.cwd} — claude-sim</div>
      {session.history.map((entry, index) => (
        <div key={`${entry.command}-${index}`} className="mt-3">
          <div className="text-yellow-100">$ {entry.command}</div>
          <pre className="whitespace-pre-wrap text-green-100">{entry.output}</pre>
        </div>
      ))}
    </div>
  );
}
