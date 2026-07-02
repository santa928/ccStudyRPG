import { GameApp } from "@/components/shell/GameApp";
import { GameProvider } from "@/game/GameProvider";

export default function HomePage() {
  return (
    <GameProvider>
      <GameApp />
    </GameProvider>
  );
}
