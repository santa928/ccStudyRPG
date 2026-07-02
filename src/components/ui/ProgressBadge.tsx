export function ProgressBadge({ label, active }: Readonly<{ label: string; active: boolean }>) {
  return (
    <span className={active ? "font-bold text-yellow-200" : "text-slate-500"}>
      {active ? "◆" : "◇"} {label}
    </span>
  );
}
