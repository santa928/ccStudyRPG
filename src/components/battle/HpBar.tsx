export function HpBar({ value, max, label }: Readonly<{ value: number; max: number; label: string }>) {
  const percent = Math.max(0, Math.min(100, (value / max) * 100));

  return (
    <div>
      <div className="mb-1 text-xs text-cyan-100">
        {label}: {value}/{max}
      </div>
      <div className="h-3 border border-cyan-300 bg-black">
        <div className="h-full bg-yellow-200" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
