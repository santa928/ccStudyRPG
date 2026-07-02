"use client";

import { PixelButton } from "@/components/ui/PixelButton";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { SceneBackground } from "@/components/ui/SceneBackground";
import type { Reward } from "@/domain/course/types";

export function RewardScreen({
  rewards,
  backgroundId,
  onNext
}: Readonly<{ rewards: readonly Reward[]; backgroundId?: string; onNext: () => void }>) {
  return (
    <SceneBackground backgroundId={backgroundId}>
      <section className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-4 px-4">
        <PixelPanel>
          <h1 className="mb-4 text-2xl font-black text-yellow-200">報酬を獲得</h1>
          <div className="grid gap-3">
            {rewards.map((reward) => (
              <article key={reward.id} className="border border-cyan-300/40 p-3">
                <h2 className="text-lg font-bold text-cyan-100">{reward.name}</h2>
                <p className="mt-1 text-sm leading-6 text-slate-200">{reward.description}</p>
              </article>
            ))}
          </div>
        </PixelPanel>
        <PixelButton onClick={onNext}>マップへ戻る</PixelButton>
      </section>
    </SceneBackground>
  );
}
