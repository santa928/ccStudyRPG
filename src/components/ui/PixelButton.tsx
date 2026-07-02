import clsx from "clsx";

export function PixelButton({
  children,
  className,
  ...props
}: Readonly<React.ButtonHTMLAttributes<HTMLButtonElement>>) {
  return (
    <button
      className={clsx(
        "min-h-11 border-2 border-cyan-200 bg-[#071027] px-4 py-3 text-sm font-bold text-yellow-100 shadow-[4px_4px_0_#17274f] transition hover:-translate-y-0.5 hover:bg-[#10204a] focus:outline-none focus:ring-2 focus:ring-yellow-200 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
