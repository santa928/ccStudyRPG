import clsx from "clsx";

import { NeonParticles } from "@/components/visual/NeonParticles";

const backgroundPaths: Record<string, string> = {
  title: "assets/backgrounds/title.jpg",
  world: "assets/backgrounds/chapter-0.jpg",
  settings: "assets/backgrounds/chapter-6.jpg",
  "chapter-0": "assets/backgrounds/chapter-0.jpg",
  "chapter-1": "assets/backgrounds/chapter-1.jpg",
  "chapter-2": "assets/backgrounds/chapter-2.jpg",
  "chapter-3": "assets/backgrounds/chapter-3.jpg",
  "chapter-4": "assets/backgrounds/chapter-4.jpg",
  "chapter-5": "assets/backgrounds/chapter-5.jpg",
  "chapter-6": "assets/backgrounds/chapter-6.jpg",
  "chapter-7": "assets/backgrounds/chapter-7.jpg",
  "chapter-8": "assets/backgrounds/chapter-8.jpg",
  "bg-chapter-0": "assets/backgrounds/chapter-0.jpg",
  "bg-chapter-1": "assets/backgrounds/chapter-1.jpg",
  "bg-chapter-2": "assets/backgrounds/chapter-2.jpg",
  "bg-chapter-3": "assets/backgrounds/chapter-3.jpg",
  "bg-chapter-4": "assets/backgrounds/chapter-4.jpg",
  "bg-chapter-5": "assets/backgrounds/chapter-5.jpg",
  "bg-chapter-6": "assets/backgrounds/chapter-6.jpg",
  "bg-chapter-7": "assets/backgrounds/chapter-7.jpg",
  "bg-chapter-8": "assets/backgrounds/chapter-8.jpg"
};

function resolveBackgroundPath(backgroundId: string): string {
  return backgroundPaths[backgroundId] ?? backgroundPaths.title;
}

/**
 * Provides the shared 2DHD-style scene treatment behind all game screens.
 */
export function SceneBackground({
  children,
  className,
  backgroundId = "title"
}: Readonly<{ children: React.ReactNode; className?: string; backgroundId?: string }>) {
  const backgroundPath = resolveBackgroundPath(backgroundId);

  return (
    <main className={clsx("relative h-dvh overflow-hidden bg-[#050714] text-white", className)}>
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center opacity-85"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(5, 7, 20, 0.14), rgba(5, 7, 20, 0.42) 58%, rgba(2, 3, 11, 0.8)), url("${backgroundPath}")`
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(56,232,255,0.16),transparent_28%),radial-gradient(circle_at_75%_22%,rgba(255,79,139,0.12),transparent_26%),linear-gradient(180deg,rgba(5,7,20,0.04),rgba(7,16,39,0.18)_48%,rgba(2,3,11,0.58))]" />
      <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(90deg,transparent,rgba(255,230,109,0.2),transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:100%_6px] opacity-25" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-[linear-gradient(180deg,transparent,rgba(56,232,255,0.08))]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(56,232,255,0.08)_1px,transparent_1px)] bg-[length:42px_100%] opacity-20" />
      <NeonParticles />
      <div className="relative z-10 h-full min-h-0">{children}</div>
    </main>
  );
}
