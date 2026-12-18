import { useCallback, useEffect, useState } from 'react';
import { soundStudio } from './audio/soundEffects';
import { GameCanvas } from './components/GameCanvas';
import { OptionsSheet } from './components/OptionsSheet';
import { GameOverModal, PauseModal } from './components/Overlays';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { TitleMenu } from './components/TitleMenu';
import { TopHud } from './components/TopHud';
import { CRITTERS } from './data/gameConfig';
import { useOnlineStatus } from './hooks/usePWAInstall';
import {
  CritterId,
  DifficultyId,
  GameState,
  GameSummary,
  HudSnapshot,
  SavedProgress,
  TrophyId,
} from './types/game';
import { haptics } from './utils/haptics';

const STORAGE_KEY = 'sunny-meadow-dash-save-v1';

const DEFAULT_SAVE: SavedProgress = {
  highScore: 0,
  pointsBalance: 0,
  totalCaught: 0,
  unlockedCritters: ['pip'],
  unlockedTrophies: [],
  selectedCritter: 'pip',
  selectedDifficulty: 'explorer',
  soundEnabled: true,
  hapticsEnabled: true,
};

function loadProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SAVE;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    const unlockedSet = new Set<CritterId>(
      Array.isArray(parsed.unlockedCritters) ? parsed.unlockedCritters : ['pip'],
    );
    unlockedSet.add('pip');
    if (parsed.selectedCritter) {
      unlockedSet.add(parsed.selectedCritter);
    }
    return {
      ...DEFAULT_SAVE,
      ...parsed,
      pointsBalance:
        typeof parsed.pointsBalance === 'number' && parsed.pointsBalance >= 0
          ? parsed.pointsBalance
          : 0,
      hapticsEnabled:
        typeof parsed.hapticsEnabled === 'boolean'
          ? parsed.hapticsEnabled
          : true,
      unlockedCritters: Array.from(unlockedSet),
      unlockedTrophies: Array.isArray(parsed.unlockedTrophies)
        ? parsed.unlockedTrophies
        : [],
    };
  } catch {
    return DEFAULT_SAVE;
  }
}

export default function App() {
  const [save, setSave] = useState<SavedProgress>(() => loadProgress());
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [roundKey, setRoundKey] = useState(1);
  const [hud, setHud] = useState<HudSnapshot | null>(null);
  const [summary, setSummary] = useState<GameSummary | null>(null);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.location.pathname === '/privacy' ||
      new URLSearchParams(window.location.search).get('privacy') === '1'
    );
  });
  const isOnline = useOnlineStatus();

  useEffect(() => {
    soundStudio.setEnabled(save.soundEnabled);
    haptics.setEnabled(save.hapticsEnabled);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {
      // Ignore storage quota errors
    }
  }, [save]);

  const activeCritter =
    CRITTERS.find((c) => c.id === save.selectedCritter) ?? CRITTERS[0];

  const handleSelectCritter = (id: CritterId) => {
    if (!save.unlockedCritters.includes(id)) return;
    soundStudio.playButtonClick();
    setSave((prev) => ({ ...prev, selectedCritter: id }));
  };

  const handleUnlockCritter = (id: CritterId) => {
    const target = CRITTERS.find((c) => c.id === id);
    if (!target) return;
    setSave((prev) => {
      if (prev.unlockedCritters.includes(id)) {
        return { ...prev, selectedCritter: id };
      }
      if (prev.pointsBalance < target.unlockCost) {
        return prev;
      }
      soundStudio.playUnlockCritter();
      haptics.tapBonus();
      return {
        ...prev,
        pointsBalance: prev.pointsBalance - target.unlockCost,
        unlockedCritters: [...prev.unlockedCritters, id],
        selectedCritter: id,
      };
    });
  };

  const handleSelectDifficulty = (id: DifficultyId) => {
    soundStudio.playButtonClick();
    setSave((prev) => ({ ...prev, selectedDifficulty: id }));
  };

  const handleToggleSound = () => {
    setSave((prev) => {
      const next = !prev.soundEnabled;
      soundStudio.setEnabled(next);
      if (next) soundStudio.playButtonClick();
      return { ...prev, soundEnabled: next };
    });
  };

  const handleToggleHaptics = () => {
    setSave((prev) => {
      const next = !prev.hapticsEnabled;
      haptics.setEnabled(next);
      soundStudio.playButtonClick();
      if (next) haptics.tapCatch();
      return { ...prev, hapticsEnabled: next };
    });
  };

  const handleStartGame = () => {
    soundStudio.playButtonClick();
    haptics.tapCatch();
    setOptionsOpen(false);
    setSummary(null);
    setRoundKey((k) => k + 1);
    setGameState('PLAYING');
  };

  const handleTogglePause = useCallback(() => {
    soundStudio.playButtonClick();
    setOptionsOpen(false);
    setGameState((prev) => {
      if (prev === 'PLAYING') return 'PAUSED';
      if (prev === 'PAUSED') return 'PLAYING';
      return prev;
    });
  }, []);

  const handleReturnHome = () => {
    soundStudio.playButtonClick();
    setOptionsOpen(false);
    setPrivacyOpen(false);
    setSummary(null);
    setGameState('TITLE_MENU');
  };

  const handleResetProgress = () => {
    soundStudio.playButtonClick();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setSave(DEFAULT_SAVE);
  };

  const handleGameOver = useCallback(
    (rawSummary: GameSummary) => {
      setSave((prev) => {
        const earnedNow: TrophyId[] = [];
        const checkUnlock = (id: TrophyId, condition: boolean) => {
          if (condition && !prev.unlockedTrophies.includes(id)) {
            earnedNow.push(id);
          }
        };

        checkUnlock('first_harvest', true);
        checkUnlock('berry_basket', rawSummary.itemsCaught >= 25);
        checkUnlock('combo_star', rawSummary.bestCombo >= 8);
        checkUnlock('picnic_chef', rawSummary.ordersCompleted >= 3);
        checkUnlock('star_dasher', rawSummary.starsCaught >= 3);
        checkUnlock('meadow_champion', rawSummary.score >= 75);

        const mergedTrophies = [...prev.unlockedTrophies, ...earnedNow];

        setSummary({
          ...rawSummary,
          isNewBest: rawSummary.score > prev.highScore && rawSummary.score > 0,
          newlyUnlockedTrophies: earnedNow,
        });

        return {
          ...prev,
          highScore: Math.max(prev.highScore, rawSummary.score),
          pointsBalance: prev.pointsBalance + rawSummary.score,
          totalCaught: prev.totalCaught + rawSummary.itemsCaught,
          unlockedTrophies: mergedTrophies,
        };
      });
      setGameState('GAME_OVER');
    },
    [],
  );

  const handleFinishRound = useCallback(() => {
    soundStudio.playGameOver();
    if (hud) {
      handleGameOver({
        score: hud.score,
        isNewBest: hud.score > save.highScore && hud.score > 0,
        bestCombo: hud.bestCombo,
        itemsCaught: hud.itemsCaught,
        ordersCompleted: hud.ordersCompleted,
        starsCaught: hud.starsCaught,
        levelReached: hud.level,
        reason: 'finished',
        newlyUnlockedTrophies: [],
      });
    } else {
      setGameState('TITLE_MENU');
    }
  }, [hud, save.highScore, handleGameOver]);

  const isPlayingView = gameState !== 'TITLE_MENU';

  return (
    <div className="min-h-dvh w-full bg-[#EAE2D0] sm:flex sm:items-center sm:justify-center sm:p-4">
      <div className="relative w-full h-dvh sm:max-w-[440px] sm:h-[min(840px,calc(100dvh-2rem))] sm:rounded-[32px] sm:border-[5px] sm:border-[#2C1E16] sm:shadow-2xl overflow-hidden flex flex-col bg-[#F8F5EE] text-[#2C1E16]">
        {isPlayingView && (
          <TopHud
            gameState={gameState}
            highScore={save.highScore}
            pointsBalance={save.pointsBalance}
            soundEnabled={save.soundEnabled}
            hud={hud}
            onToggleSound={handleToggleSound}
            onTogglePause={handleTogglePause}
            onReturnHome={handleReturnHome}
          />
        )}

        {isPlayingView && !isOnline && (
          <div className="px-3 py-1 bg-[#FEF3C7] border-b border-[#F59E0B]/40 text-center text-xs font-medium text-[#92400E] shrink-0">
            Offline Mode · Saved critters &amp; scores remain available
          </div>
        )}

        <div className="flex-1 min-h-0 flex flex-col">
          {gameState === 'TITLE_MENU' ? (
            <TitleMenu onStartGame={handleStartGame} />
          ) : (
            <GameCanvas
              gameState={gameState}
              roundKey={roundKey}
              critter={activeCritter}
              difficultyId={save.selectedDifficulty}
              highScore={save.highScore}
              onHudUpdate={setHud}
              onGameOver={handleGameOver}
              onTogglePause={handleTogglePause}
            />
          )}
        </div>

        {gameState === 'PAUSED' && (
          <PauseModal
            onResume={handleTogglePause}
            onFinishRound={handleFinishRound}
            onRestart={handleStartGame}
            onOpenOptions={() => {
              soundStudio.playButtonClick();
              setOptionsOpen(true);
            }}
            onOpenPrivacyPolicy={() => {
              soundStudio.playButtonClick();
              setPrivacyOpen(true);
            }}
            onBackToMenu={handleReturnHome}
          />
        )}

        {gameState === 'GAME_OVER' && summary && (
          <GameOverModal
            summary={summary}
            critter={activeCritter}
            highScore={save.highScore}
            pointsBalance={save.pointsBalance}
            onPlayAgain={handleStartGame}
            onOpenOptions={() => {
              soundStudio.playButtonClick();
              setOptionsOpen(true);
            }}
            onOpenPrivacyPolicy={() => {
              soundStudio.playButtonClick();
              setPrivacyOpen(true);
            }}
            onBackToMenu={handleReturnHome}
          />
        )}

        {isPlayingView && optionsOpen && (
          <OptionsSheet
            selectedCritter={save.selectedCritter}
            selectedDifficulty={save.selectedDifficulty}
            highScore={save.highScore}
            pointsBalance={save.pointsBalance}
            totalCaught={save.totalCaught}
            soundEnabled={save.soundEnabled}
            hapticsEnabled={save.hapticsEnabled}
            unlockedCritters={save.unlockedCritters}
            unlockedTrophies={save.unlockedTrophies}
            onSelectCritter={handleSelectCritter}
            onUnlockCritter={handleUnlockCritter}
            onSelectDifficulty={handleSelectDifficulty}
            onToggleSound={handleToggleSound}
            onToggleHaptics={handleToggleHaptics}
            onOpenPrivacyPolicy={() => {
              soundStudio.playButtonClick();
              setPrivacyOpen(true);
            }}
            onClose={() => {
              soundStudio.playButtonClick();
              setOptionsOpen(false);
            }}
          />
        )}

        {privacyOpen && (
          <PrivacyPolicyModal
            onResetProgress={handleResetProgress}
            onClose={() => {
              soundStudio.playButtonClick();
              setPrivacyOpen(false);
              if (
                typeof window !== 'undefined' &&
                window.location.pathname === '/privacy'
              ) {
                window.history.replaceState(null, '', '/');
              }
            }}
          />
        )}
      </div>
    </div>
  );
}
