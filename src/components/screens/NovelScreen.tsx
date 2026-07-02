"use client";

import { PixelButton } from "@/components/ui/PixelButton";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { SceneBackground } from "@/components/ui/SceneBackground";
import type { Scene } from "@/domain/course/types";

export function NovelScreen({ scene, onNext }: Readonly<{ scene: Scene; onNext: () => void }>) {
  return (
    <SceneBackground backgroundId={scene.backgroundId}>
      <section className="mx-auto flex min-h-dvh max-w-4xl flex-col justify-end gap-4 px-4 py-6">
        <PixelPanel>
          <h1 className="mb-3 text-xl font-bold text-yellow-200">{scene.title}</h1>
          <div className="space-y-3">
            {scene.lines.map((line, index) => (
              <p key={`${line.speakerId}-${index}`} className="leading-8 text-slate-100">
                <span className="text-cyan-200">{line.speakerId}: </span>
                {line.text}
              </p>
            ))}
          </div>
          {scene.body && <p className="mt-4 leading-8 text-slate-200">{scene.body}</p>}
        </PixelPanel>
        <PixelButton onClick={onNext}>進む</PixelButton>
      </section>
    </SceneBackground>
  );
}
