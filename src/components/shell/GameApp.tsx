"use client";

import { useState } from "react";

import { BattleScreen } from "@/components/screens/BattleScreen";
import { NovelScreen } from "@/components/screens/NovelScreen";
import { QuizScreen } from "@/components/screens/QuizScreen";
import { RewardScreen } from "@/components/screens/RewardScreen";
import { SettingsScreen } from "@/components/screens/SettingsScreen";
import { TerminalLessonScreen } from "@/components/screens/TerminalLessonScreen";
import { TitleScreen } from "@/components/screens/TitleScreen";
import { WorldMapScreen } from "@/components/screens/WorldMapScreen";
import { courseRegistry } from "@/domain/course/registry";
import type { ChapterId, QuizId } from "@/domain/course/types";
import {
  completeChapter,
  completeLesson,
  completeQuizzes,
  completeScene,
  earnRewards,
  recordBattleRank,
  unlockNextChapter
} from "@/domain/progress/progressReducer";
import type { GameProgress } from "@/domain/progress/types";
import { useGame } from "@/game/useGame";

export type ScreenName = "title" | "world" | "settings" | "lesson";

export function GameApp() {
  const { progress, settings, setProgress } = useGame();
  const [screen, setScreen] = useState<ScreenName>("title");

  function goWorld(): void {
    setScreen("world");
  }

  function goNext(nextSceneId?: string, baseProgress: GameProgress = progress): void {
    const currentScene = courseRegistry.scenes.find((scene) => scene.id === baseProgress.currentSceneId);
    if (!currentScene || !nextSceneId) {
      setScreen("world");
      return;
    }

    setProgress(
      completeScene(baseProgress, baseProgress.currentChapterId, currentScene.id, nextSceneId as typeof currentScene.id)
    );
  }

  function selectChapter(chapterId: ChapterId): void {
    const chapter = courseRegistry.chapters.find((candidate) => candidate.id === chapterId);
    const chapterProgress = progress.chapters[chapterId];
    const nextSceneId = chapterProgress.completed && chapter ? chapter.firstSceneId : chapterProgress.currentSceneId;

    setProgress({
      ...progress,
      currentChapterId: chapterId,
      currentSceneId: nextSceneId
    });
    setScreen("lesson");
  }

  if (screen === "world") {
    return <WorldMapScreen onBack={() => setScreen("title")} onSelectChapter={selectChapter} />;
  }

  if (screen === "settings") {
    return <SettingsScreen onBack={() => setScreen("title")} />;
  }

  if (screen === "lesson") {
    const scene = courseRegistry.scenes.find((candidate) => candidate.id === progress.currentSceneId);

    if (!scene) {
      return <WorldMapScreen onBack={() => setScreen("title")} onSelectChapter={selectChapter} />;
    }

    if (scene.kind === "terminal" && scene.terminalLessonId) {
      const session = courseRegistry.terminalSessions[scene.terminalLessonId];
      const chapter = courseRegistry.chapters.find((candidate) => candidate.id === progress.currentChapterId)!;
      const briefing = courseRegistry.terminalBriefings[scene.terminalLessonId];
      const topicIds = new Set(briefing.learningTopicIds);
      const learningTopics = courseRegistry.learningTopics.filter((topic) => topicIds.has(topic.id));
      const lessonNumber = Number(scene.terminalLessonId.split("-").at(-1));

      return (
        <TerminalLessonScreen
          key={scene.id}
          chapterLabel={`第${chapter.order}章 / 演習${lessonNumber}`}
          title={scene.title}
          initialSession={session}
          learningTopics={learningTopics}
          backgroundId={scene.backgroundId}
          showCommandChips={settings.showCommandChips}
          onComplete={() => {
            const nextProgress = completeLesson(progress, progress.currentChapterId, scene.terminalLessonId!);
            goNext(scene.nextSceneId, nextProgress);
          }}
        />
      );
    }

    if (scene.kind === "quiz" && scene.quizIds?.length) {
      const quizIds = scene.quizIds as readonly QuizId[];
      const quizIdSet = new Set<QuizId>(quizIds);
      const quizzes = courseRegistry.quizzes.filter((candidate) => quizIdSet.has(candidate.id));
      if (quizzes.length > 0) {
        return (
          <QuizScreen
            quizzes={quizzes}
            backgroundId={scene.backgroundId}
            onComplete={() => {
              const nextProgress = completeQuizzes(progress, progress.currentChapterId, quizIds);
              goNext(scene.nextSceneId, nextProgress);
            }}
          />
        );
      }
    }

    if (scene.kind === "battle" && scene.battleId) {
      const battle = courseRegistry.battles.find((candidate) => candidate.id === scene.battleId);
      if (battle) {
        const quizIds = new Set(battle.quizIds);
        const quizzes = courseRegistry.quizzes.filter((quiz) => quizIds.has(quiz.id));
        return (
          <BattleScreen
            battle={battle}
            quizzes={quizzes}
            backgroundId={scene.backgroundId}
            soundEnabled={settings.soundEnabled}
            masterVolume={settings.masterVolume}
            onWin={(rank) => {
              const nextProgress = recordBattleRank(progress, progress.currentChapterId, battle.id, rank);
              goNext(scene.nextSceneId, nextProgress);
            }}
          />
        );
      }
    }

    if (scene.kind === "reward") {
      const rewardIds = new Set(scene.rewardIds ?? []);
      const rewards = courseRegistry.rewards.filter((reward) => rewardIds.has(reward.id));
      return (
        <RewardScreen
          rewards={rewards}
          backgroundId={scene.backgroundId}
          onNext={() => {
            const withRewards = earnRewards(progress, scene.rewardIds ?? []);
            const completed = completeChapter(withRewards, progress.currentChapterId, scene.id);
            setProgress(unlockNextChapter(completed, courseRegistry.chapters, progress.currentChapterId));
            setScreen("world");
          }}
        />
      );
    }

    return <NovelScreen scene={scene} onNext={() => goNext(scene.nextSceneId)} />;
  }

  return <TitleScreen onStart={goWorld} onSettings={() => setScreen("settings")} />;
}
