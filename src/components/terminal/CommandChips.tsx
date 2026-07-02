import { PixelButton } from "@/components/ui/PixelButton";

export function CommandChips({
  commands,
  onCommand
}: Readonly<{ commands: readonly string[]; onCommand: (command: string) => void }>) {
  return (
    <div className="grid min-w-0 grid-cols-2 gap-2 sm:grid-cols-4">
      {commands.map((command) => (
        <PixelButton key={command} onClick={() => onCommand(command)} className="min-w-0 px-2 py-2 text-xs">
          {command}
        </PixelButton>
      ))}
    </div>
  );
}
