export function EnemySprite({ name }: Readonly<{ name: string }>) {
  return (
    <div className="grid h-16 w-16 shrink-0 grid-cols-4 grid-rows-4 gap-1 sm:h-20 sm:w-20" aria-label={name}>
      {Array.from({ length: 16 }).map((_, index) => (
        <span
          key={index}
          className={index % 3 === 0 ? "bg-cyan-300" : index % 2 === 0 ? "bg-yellow-200" : "bg-purple-400"}
        />
      ))}
    </div>
  );
}
