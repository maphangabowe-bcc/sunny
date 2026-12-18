import { useState } from 'react';
import {
  Award,
  Check,
  Coins,
  FileText,
  Lock,
  Shield,
  Smartphone,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CRITTERS, DIFFICULTIES, SMART_LINK_URL, TROPHIES } from '../data/gameConfig';
import { CritterId, DifficultyId, TrophyId } from '../types/game';
import { PWAInstallButton } from './PWAInstallButton';
import { ResilientImage } from './ResilientImage';

type OptionsTab = 'setup' | 'critters' | 'trophies';

interface OptionsSheetProps {
  selectedCritter: CritterId;
  selectedDifficulty: DifficultyId;
  highScore: number;
  pointsBalance: number;
  totalCaught: number;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  unlockedCritters: CritterId[];
  unlockedTrophies: TrophyId[];
  onSelectCritter: (id: CritterId) => void;
  onUnlockCritter: (id: CritterId) => void;
  onSelectDifficulty: (id: DifficultyId) => void;
  onToggleSound: () => void;
  onToggleHaptics: () => void;
  onOpenPrivacyPolicy: () => void;
  onClose: () => void;
}

const SHORT_DIFFICULTY_LABELS: Record<DifficultyId, string> = {
  sprout: 'Sprout',
  explorer: 'Explorer',
  dash: 'Super Dash',
};

export function OptionsSheet({
  selectedCritter,
  selectedDifficulty,
  highScore,
  pointsBalance,
  totalCaught,
  soundEnabled,
  hapticsEnabled,
  unlockedCritters,
  unlockedTrophies,
  onSelectCritter,
  onUnlockCritter,
  onSelectDifficulty,
  onToggleSound,
  onToggleHaptics,
  onOpenPrivacyPolicy,
  onClose,
}: OptionsSheetProps) {
  const [optionsTab, setOptionsTab] = useState<OptionsTab>('setup');
  const activeDifficulty = DIFFICULTIES[selectedDifficulty];

  return (
    <div
      className="absolute inset-0 z-50 flex items-end justify-center bg-[#2C1E16]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="options-heading"
    >
      <div className="w-full bg-[#FFFDF8] border-t border-[#E5DEC9] rounded-t-3xl shadow-xl flex flex-col max-h-[90%] overflow-hidden">
        {/* Sheet Header */}
        <div className="px-4 pt-3 pb-3 border-b border-[#EFE8D8] shrink-0">
          <div
            className="w-10 h-1.5 bg-[#D6CBB8] rounded-full mx-auto mb-3"
            aria-hidden="true"
          />
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h2
                id="options-heading"
                className="font-display text-2xl font-bold text-[#2C1E16]"
              >
                Options
              </h2>
              <div className="text-xs font-mono tabular-nums text-[#5C4738]">
                Wallet {pointsBalance} pts · Best {highScore} · {totalCaught}{' '}
                caught
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close options"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl bg-[#F3EDE0] hover:bg-[#E8DFCC] text-[#2C1E16] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Options Section Tabs */}
          <div
            className="grid grid-cols-3 gap-1.5 p-1 bg-[#F3EDE0] rounded-xl mt-3"
            role="tablist"
            aria-label="Options categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={optionsTab === 'setup'}
              onClick={() => setOptionsTab('setup')}
              className={`min-h-[40px] px-2 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap truncate ${
                optionsTab === 'setup'
                  ? 'bg-[#FFFDF8] text-[#2C1E16] shadow-xs'
                  : 'text-[#5C4738] hover:text-[#2C1E16]'
              }`}
            >
              Setup
            </button>
            <a
              href={SMART_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              role="tab"
              aria-selected={optionsTab === 'critters'}
              onClick={() => setOptionsTab('critters')}
              className={`min-h-[40px] inline-flex items-center justify-center px-2 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap truncate ${
                optionsTab === 'critters'
                  ? 'bg-[#FFFDF8] text-[#2C1E16] shadow-xs'
                  : 'text-[#5C4738] hover:text-[#2C1E16]'
              }`}
            >
              Critters ({unlockedCritters.length}/{CRITTERS.length})
            </a>
            <button
              type="button"
              role="tab"
              aria-selected={optionsTab === 'trophies'}
              onClick={() => setOptionsTab('trophies')}
              className={`min-h-[40px] px-2 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap truncate ${
                optionsTab === 'trophies'
                  ? 'bg-[#FFFDF8] text-[#2C1E16] shadow-xs'
                  : 'text-[#5C4738] hover:text-[#2C1E16]'
              }`}
            >
              Trophies ({unlockedTrophies.length}/{TROPHIES.length})
            </button>
          </div>
        </div>

        {/* Scrollable Sheet Content */}
        <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-4">
          {optionsTab === 'setup' && (
            <>
              {/* Difficulty Selector */}
              <div>
                <div className="text-sm font-semibold text-[#2C1E16] mb-2">
                  Game Pace
                </div>
                <div
                  className="grid grid-cols-3 gap-1.5 p-1.5 bg-[#F3EDE0] rounded-xl"
                  role="radiogroup"
                  aria-label="Game difficulty"
                >
                  {(Object.keys(DIFFICULTIES) as DifficultyId[]).map(
                    (diffId) => {
                      const isActive = diffId === selectedDifficulty;
                      return (
                        <button
                          key={diffId}
                          type="button"
                          role="radio"
                          aria-checked={isActive}
                          onClick={() => onSelectDifficulty(diffId)}
                          className={`px-2 py-2.5 rounded-lg text-center transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                            isActive
                              ? 'bg-[#FFFDF8] text-[#2C1E16] shadow-xs font-semibold'
                              : 'text-[#5C4738] hover:text-[#2C1E16]'
                          }`}
                        >
                          <div className="text-xs leading-tight whitespace-nowrap truncate">
                            {SHORT_DIFFICULTY_LABELS[diffId]}
                          </div>
                        </button>
                      );
                    },
                  )}
                </div>
                <p className="mt-2 text-xs text-[#6E5849]">
                  {activeDifficulty.subtitle} · {activeDifficulty.startingLives}{' '}
                  hearts · Continuous play
                </p>
              </div>

              {/* Sound Effects Toggle */}
              <div className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-[#FAF6EC] border border-[#E5DEC9]">
                <div>
                  <div className="text-sm font-semibold text-[#2C1E16]">
                    Sound Effects
                  </div>
                  <div className="text-xs text-[#5C4738]">
                    Critter giggles, hurt cries &amp; chimes
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onToggleSound}
                  aria-pressed={soundEnabled}
                  className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    soundEnabled
                      ? 'bg-[#1B4332] text-white'
                      : 'bg-[#E8DFCC] text-[#2C1E16]'
                  }`}
                >
                  {soundEnabled ? (
                    <>
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                      <span>On</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-4 h-4" aria-hidden="true" />
                      <span>Off</span>
                    </>
                  )}
                </button>
              </div>

              {/* Mobile Vibration / Haptics Toggle */}
              <div className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-[#FAF6EC] border border-[#E5DEC9]">
                <div>
                  <div className="text-sm font-semibold text-[#2C1E16]">
                    Touch Vibration
                  </div>
                  <div className="text-xs text-[#5C4738]">
                    Haptic taps on catches and bonks
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onToggleHaptics}
                  aria-pressed={hapticsEnabled}
                  className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    hapticsEnabled
                      ? 'bg-[#1B4332] text-white'
                      : 'bg-[#E8DFCC] text-[#2C1E16]'
                  }`}
                >
                  <Smartphone className="w-4 h-4" aria-hidden="true" />
                  <span>{hapticsEnabled ? 'On' : 'Off'}</span>
                </button>
              </div>

              {/* Mobile App Install Prompt */}
              <PWAInstallButton />

              {/* How to Play Summary */}
              <div className="p-3.5 rounded-2xl bg-[#FAF6EC] border border-[#E5DEC9]">
                <div className="text-sm font-semibold text-[#2C1E16] mb-2.5">
                  How to Play
                </div>
                <ul className="space-y-2 text-xs text-[#5C4738]">
                  <li className="flex items-start gap-2.5">
                    <Star
                      className="w-4 h-4 text-[#D97706] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[#2C1E16]">Slide or Tap</strong>{' '}
                      anywhere on the meadow or hold the Left/Right thumb pads
                      to move your basket.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Sparkles
                      className="w-4 h-4 text-[#E63946] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[#2C1E16]">
                        Keep Your Streak:
                      </strong>{' '}
                      Missing a craved treat resets your combo; every 3
                      completed cravings restores +1 heart.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Shield
                      className="w-4 h-4 text-[#0284C7] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[#2C1E16]">
                        Level 2+ Hazards:
                      </strong>{' '}
                      Dodge bees and wind gusts, and dash for shooting stars
                      (+10 pts).
                    </span>
                  </li>
                </ul>
              </div>

              {/* Privacy Policy */}
              <button
                type="button"
                onClick={onOpenPrivacyPolicy}
                className="w-full min-h-[52px] flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FAF6EC] hover:bg-[#F3EDE0] border border-[#E5DEC9] text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FileText
                    className="w-4 h-4 text-[#1B4332] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#2C1E16]">
                      Privacy Policy
                    </div>
                    <div className="text-xs text-[#5C4738]">
                      On-device saves, offline play &amp; data controls
                    </div>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#1B4332] whitespace-nowrap shrink-0">
                  View
                </span>
              </button>
            </>
          )}

          {optionsTab === 'critters' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-[#5C4738]">
                  Spend round points to unlock new critters
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono tabular-nums font-bold text-[#1B4332] whitespace-nowrap">
                  <Coins
                    className="w-4 h-4 text-[#C27803]"
                    aria-hidden="true"
                  />
                  {pointsBalance} pts
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {CRITTERS.map((critter) => {
                  const isUnlocked = unlockedCritters.includes(critter.id);
                  const isSelected = critter.id === selectedCritter;
                  const canAfford = pointsBalance >= critter.unlockCost;
                  const unlockPct =
                    critter.unlockCost > 0
                      ? Math.min(
                          100,
                          Math.round(
                            (pointsBalance / critter.unlockCost) * 100,
                          ),
                        )
                      : 100;

                  return (
                    <div
                      key={critter.id}
                      className={`rounded-2xl p-3.5 border transition-all flex flex-col justify-between gap-3 ${
                        isSelected
                          ? 'bg-[#FFFDF8] border-[#1B4332] ring-2 ring-[#1B4332]/20'
                          : isUnlocked
                            ? 'bg-[#FFFDF8] border-[#E5DEC9]'
                            : canAfford
                              ? 'bg-[#FFFBEB] border-[#D97706]'
                              : 'bg-[#FAF6EC] border-[#E5DEC9]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded-xl overflow-hidden border border-[#E5DEC9] shrink-0 bg-[#FAF6EC]">
                          <ResilientImage
                            src={critter.portraitUrl}
                            alt={`${critter.name} the ${critter.species}`}
                            fallbackLabel={critter.name}
                            className={`w-full h-full object-cover ${
                              isUnlocked ? '' : 'opacity-75 grayscale-[25%]'
                            }`}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-lg font-bold text-[#2C1E16] truncate">
                              {critter.name}
                            </span>
                            {isSelected ? (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4332] whitespace-nowrap shrink-0">
                                <Check
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                                Active
                              </span>
                            ) : !isUnlocked ? (
                              <span className="inline-flex items-center gap-1 text-xs font-mono tabular-nums font-semibold text-[#6E5849] whitespace-nowrap shrink-0">
                                <Lock
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                                {critter.unlockCost} pts
                              </span>
                            ) : null}
                          </div>
                          <div className="text-xs font-medium text-[#6E5849]">
                            {critter.species}
                          </div>
                          <p className="text-xs text-[#5C4738] leading-snug mt-0.5">
                            {critter.tagline}
                          </p>
                        </div>
                      </div>

                      {isUnlocked ? (
                        <button
                          type="button"
                          onClick={() => onSelectCritter(critter.id)}
                          aria-pressed={isSelected}
                          className={`w-full min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                            isSelected
                              ? 'bg-[#F4F8F2] text-[#1B4332] border border-[#C9DEC4]'
                              : 'bg-[#F3EDE0] hover:bg-[#E8DFCC] text-[#2C1E16]'
                          }`}
                        >
                          {isSelected
                            ? `Playing as ${critter.name}`
                            : `Play as ${critter.name}`}
                        </button>
                      ) : (
                        <div className="space-y-2">
                          <div
                            className="w-full h-1.5 bg-[#E5DEC9] rounded-full overflow-hidden"
                            aria-hidden="true"
                          >
                            <div
                              className={`h-full transition-all duration-200 ${
                                canAfford ? 'bg-[#D97706]' : 'bg-[#A69580]'
                              }`}
                              style={{ width: `${unlockPct}%` }}
                            />
                          </div>
                          <button
                            type="button"
                            disabled={!canAfford}
                            onClick={() => onUnlockCritter(critter.id)}
                            className={`w-full min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                              canAfford
                                ? 'bg-[#D97706] hover:bg-[#B45309] text-white shadow-xs'
                                : 'bg-[#EFE8D8] text-[#7C6858] cursor-not-allowed'
                            }`}
                          >
                            {canAfford
                              ? `Unlock ${critter.name} · ${critter.unlockCost} pts`
                              : `Need ${critter.unlockCost - pointsBalance} more pts`}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {optionsTab === 'trophies' && (
            <div className="grid grid-cols-1 gap-2.5">
              {TROPHIES.map((trophy) => {
                const unlocked = unlockedTrophies.includes(trophy.id);
                return (
                  <div
                    key={trophy.id}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border ${
                      unlocked
                        ? 'bg-[#F4F8F2] border-[#C9DEC4]'
                        : 'bg-[#FAF6EC] border-[#EFE8D8] opacity-75'
                    }`}
                  >
                    <Award
                      className={`w-5 h-5 mt-0.5 shrink-0 ${
                        unlocked ? 'text-[#1B4332]' : 'text-[#A69580]'
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-sm font-semibold text-[#2C1E16]">
                        {trophy.title}
                      </div>
                      <div className="text-xs text-[#5C4738]">
                        {trophy.requirement}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sheet Footer */}
        <div className="px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] border-t border-[#EFE8D8] bg-[#FFFDF8] shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[48px] px-6 py-3 bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-semibold rounded-xl transition-colors whitespace-nowrap"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
