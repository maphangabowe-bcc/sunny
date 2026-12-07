import { Heart, Home, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { GameState, HudSnapshot } from '../types/game';

interface TopHudProps {
  gameState: GameState;
  highScore: number;
  pointsBalance: number;
  soundEnabled: boolean;
  hud: HudSnapshot | null;
  onToggleSound: () => void;
  onTogglePause: () => void;
  onReturnHome: () => void;
}

export function TopHud({
  gameState,
  highScore,
  pointsBalance,
  soundEnabled,
  hud,
  onToggleSound,
  onTogglePause,
  onReturnHome,
}: TopHudProps) {
  const isPlayingOrPaused = gameState === 'PLAYING' || gameState === 'PAUSED';

  return (
    <header className="w-full border-b border-[#E5DEC9] bg-[#FFFDF8]/95 backdrop-blur-xs shrink-0">
      <div className="px-2.5 h-13 flex items-center justify-between gap-2">
        {/* Left: Home button */}
        <div className="flex items-center gap-1.5 min-w-0">
          {isPlayingOrPaused ? (
            <button
              type="button"
              onClick={onReturnHome}
              aria-label="Back to Title Menu"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#5C4738] hover:text-[#2C1E16] bg-[#F3EDE0] active:bg-[#E8DFCC] rounded-xl transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onReturnHome}
              className="font-display text-lg font-bold tracking-tight text-[#2C1E16] whitespace-nowrap truncate"
            >
              Sunny Meadow Dash
            </button>
          )}
        </div>

        {/* Center: Compact live telemetry */}
        {isPlayingOrPaused && hud ? (
          <div className="flex items-center gap-2.5 text-xs text-[#2C1E16] whitespace-nowrap min-w-0">
            <span className="font-mono tabular-nums font-bold text-[#1B4332]">
              {hud.score} pts
            </span>
            <span aria-hidden="true" className="text-[#C7B9A5]">
              ·
            </span>
            <span
              className="inline-flex items-center gap-1 font-mono tabular-nums font-semibold"
              aria-label={`Hearts: ${hud.lives} of ${hud.maxLives}`}
            >
              <Heart
                className="w-3.5 h-3.5 fill-[#E63946] text-[#E63946]"
                aria-hidden="true"
              />
              {hud.lives}/{hud.maxLives}
            </span>
            <span aria-hidden="true" className="text-[#C7B9A5]">
              ·
            </span>
            <span className="font-mono tabular-nums">Lv {hud.level}</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-xs text-[#5C4738] whitespace-nowrap shrink-0">
            <span className="font-mono tabular-nums font-bold text-[#1B4332]">
              {pointsBalance} pts
            </span>
            <span aria-hidden="true" className="text-[#C7B9A5]">
              ·
            </span>
            <span className="font-mono tabular-nums">Best {highScore}</span>
          </div>
        )}

        {/* Right: Sound + Pause */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={
              soundEnabled ? 'Mute sound effects' : 'Enable sound effects'
            }
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#2C1E16] bg-[#F3EDE0] hover:bg-[#E8DFCC] rounded-xl transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#7C6858]" aria-hidden="true" />
            )}
          </button>

          {isPlayingOrPaused && (
            <button
              type="button"
              onClick={onTogglePause}
              aria-label={gameState === 'PAUSED' ? 'Resume game' : 'Pause game'}
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-white bg-[#1B4332] hover:bg-[#2D6A4F] rounded-xl transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              {gameState === 'PAUSED' ? (
                <Play className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Pause className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
