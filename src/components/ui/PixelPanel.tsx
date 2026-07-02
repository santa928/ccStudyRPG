import clsx from "clsx";

export function PixelPanel({ children, className }: Readonly<{ children: React.ReactNode; className?: string }>) {
  return (
    <section
      className={clsx(
        "border-2 border-cyan-300/70 bg-[#050714]/80 p-4 shadow-[0_0_24px_rgba(56,232,255,0.18)] backdrop-blur-sm",
        className
      )}
    >
      {children}
    </section>
  );
}
