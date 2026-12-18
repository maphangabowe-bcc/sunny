import { Award, Play, RotateCcw, SlidersHorizontal, Trophy } from 'lucide-react';
import { SMART_LINK_URL, TROPHIES } from '../data/gameConfig';
import { CritterProfile, GameSummary } from '../types/game';
import { ResilientImage } from './ResilientImage';

interface PauseModalProps {
  onResume: () => void;
  onRestart: () => void;
  onFinishRound: () => void;
  onOpenOptions: () => void;
  onOpenPrivacyPolicy: () => void;
  onBackToMenu: () => void;
}

export function PauseModal({
  onResume,
  onRestart,
  onFinishRound,
  onOpenOptions,
  onOpenPrivacyPolicy,
  onBackToMenu,
}: PauseModalProps) {
  return (
    <div
      className="absolute inset-0 z-40 flex items-end justify-center bg-[#2C1E16]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-heading"
    >
      <div className="w-full bg-[#FFFDF8] border-t border-[#E5DEC9] rounded-t-3xl p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-xl text-center max-h-[88%] overflow-y-auto">
        <div
          className="w-10 h-1.5 bg-[#D6CBB8] rounded-full mx-auto mb-4"
          aria-hidden="true"
        />
        <h2
          id="pause-heading"
          className="font-display text-2xl sm:text-3xl font-bold text-[#2C1E16] mb-1.5 sm:mb-2"
        >
          Picnic Paused
        </h2>
        <p className="text-sm text-[#5C4738] mb-5 sm:mb-6">
          Take a quick breather in the shade. Ready when you are!
        </p>

        <div className="flex flex-col gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onResume}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-semibold rounded-xl transition-colors whitespace-nowrap"
          >
            <Play className="w-4 h-4" aria-hidden="true" />
            <span>Resume Game</span>
          </button>
          <button
            type="button"
            onClick={onFinishRound}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#F4F8F2] hover:bg-[#E4EFE0] border border-[#C9DEC4] text-[#1B4332] font-semibold rounded-xl transition-colors whitespace-nowrap"
          >
            <Trophy className="w-4 h-4" aria-hidden="true" />
            <span>Finish &amp; Save Score</span>
          </button>
          <a
            href={SMART_LINK_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onOpenOptions}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#F3EDE0] hover:bg-[#E8DFCC] text-[#2C1E16] font-semibold rounded-xl transition-colors whitespace-nowrap"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
            <span>Options &amp; Critters</span>
          </a>
          <button
            type="button"
            onClick={onRestart}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#F3EDE0] hover:bg-[#E8DFCC] text-[#2C1E16] font-semibold rounded-xl transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Restart</span>
          </button>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={onBackToMenu}
              className="min-h-[44px] px-4 py-2 text-sm font-medium text-[#5C4738] hover:text-[#2C1E16] transition-colors whitespace-nowrap"
            >
              Back to Start
            </button>
            <button
              type="button"
              onClick={onOpenPrivacyPolicy}
              className="min-h-[44px] px-4 py-2 text-sm font-medium text-[#5C4738] hover:text-[#2C1E16] transition-colors whitespace-nowrap"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface GameOverModalProps {
  summary: GameSummary;
  critter: CritterProfile;
  highScore: number;
  pointsBalance: number;
  onPlayAgain: () => void;
  onOpenOptions: () => void;
  onOpenPrivacyPolicy: () => void;
  onBackToMenu: () => void;
}

export function GameOverModal({
  summary,
  critter,
  highScore,
  pointsBalance,
  onPlayAgain,
  onOpenOptions,
  onOpenPrivacyPolicy,
  onBackToMenu,
}: GameOverModalProps) {
  const unlockedDetails = TROPHIES.filter((t) =>
    summary.newlyUnlockedTrophies.includes(t.id),
  );

  return (
    <div
      className="absolute inset-0 z-40 flex items-end justify-center bg-[#2C1E16]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gameover-heading"
    >
      <div className="w-full bg-[#FFFDF8] border-t border-[#E5DEC9] rounded-t-3xl p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-xl max-h-[90%] overflow-y-auto">
        <div
          className="w-10 h-1.5 bg-[#D6CBB8] rounded-full mx-auto mb-4"
          aria-hidden="true"
        />
        <div className="flex items-center gap-4 mb-4 sm:mb-5">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-[#E5DEC9] shrink-0">
            <ResilientImage
              src={critter.portraitUrl}
              alt={`${critter.name} the ${critter.species}`}
              fallbackLabel={critter.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#1B4332]">
              {summary.reason === 'finished'
                ? 'Sunny Picnic Saved'
                : 'Basket Overflowed'}
              {' · '}Level {summary.levelReached}
            </p>
            <h2
              id="gameover-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#2C1E16] leading-tight"
            >
              {summary.isNewBest
                ? `New High Score, ${critter.name}!`
                : `Great Harvest, ${critter.name}!`}
            </h2>
          </div>
        </div>

        {/* Clean 4-metric summary grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3.5 sm:py-4 border-y border-[#EFE8D8] mb-4 sm:mb-5">
          <div>
            <div className="text-xs text-[#6E5849]">Final Score</div>
            <div className="font-mono tabular-nums text-xl font-bold text-[#1B4332]">
              {summary.score}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#6E5849]">Best Score</div>
            <div className="font-mono tabular-nums text-xl font-bold text-[#2C1E16]">
              {highScore}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#6E5849]">Treats Caught</div>
            <div className="font-mono tabular-nums text-xl font-bold text-[#2C1E16]">
              {summary.itemsCaught}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#6E5849]">Best Streak</div>
            <div className="font-mono tabular-nums text-xl font-bold text-[#D95D39]">
              {summary.bestCombo}x
            </div>
          </div>
        </div>

        <div className="text-sm text-[#5C4738] mb-4 sm:mb-5 space-y-1.5">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[#C27803] shrink-0" aria-hidden="true" />
            <span>
              Picnic cravings filled:{' '}
              <strong className="font-mono tabular-nums text-[#2C1E16]">
                {summary.ordersCompleted}
              </strong>
            </span>
          </div>
          <div className="text-xs sm:text-sm text-[#1B4332] font-medium">
            +{summary.score} pts added to your critter wallet · Wallet total:{' '}
            <strong className="font-mono tabular-nums">{pointsBalance} pts</strong>
          </div>
        </div>

        {unlockedDetails.length > 0 && (
          <div className="bg-[#F4F8F2] border border-[#D4E4D1] rounded-xl p-4 mb-5 sm:mb-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1B4332] mb-2">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>New Woodland Trophies Unlocked</span>
            </div>
            <ul className="space-y-1 text-sm text-[#2C1E16]">
              {unlockedDetails.map((trophy) => (
                <li key={trophy.id}>
                  <span className="font-semibold">{trophy.title}</span>
                  <span className="text-[#5C4738]"> — {trophy.requirement}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onPlayAgain}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-semibold rounded-xl transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Play Again</span>
          </button>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={SMART_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onOpenOptions}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#F3EDE0] hover:bg-[#E8DFCC] text-[#2C1E16] font-semibold rounded-xl transition-colors whitespace-nowrap text-sm"
            >
              <SlidersHorizontal
                className="w-4 h-4 text-[#1B4332]"
                aria-hidden="true"
              />
              <span>Options</span>
            </a>
            <button
              type="button"
              onClick={onBackToMenu}
              className="min-h-[48px] px-4 py-3 bg-[#FAF6EC] hover:bg-[#EFE8D8] border border-[#E5DEC9] text-[#5C4738] font-semibold rounded-xl transition-colors whitespace-nowrap text-sm"
            >
              Start Screen
            </button>
          </div>
          <button
            type="button"
            onClick={onOpenPrivacyPolicy}
            className="w-full min-h-[44px] px-4 py-2 text-xs font-medium text-[#6E5849] hover:text-[#2C1E16] transition-colors whitespace-nowrap"
          >
            Privacy Policy
          </button>
        </div>
      </div>
    </div>
  );
}
