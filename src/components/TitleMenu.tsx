import { Play } from 'lucide-react';
import { MEADOW_BACKDROP_URL } from '../data/gameConfig';
import { ResilientImage } from './ResilientImage';

interface TitleMenuProps {
  onStartGame: () => void;
}

export function TitleMenu({ onStartGame }: TitleMenuProps) {
  return (
    <main className="relative flex-1 min-h-0 flex flex-col justify-between overflow-hidden">
      <ResilientImage
        src={MEADOW_BACKDROP_URL}
        alt="Sunlit woodland meadow clearing with wildflowers and oak trees"
        fallbackLabel="Sunny Meadow Dash"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#2C1E16]/55 via-[#2C1E16]/25 to-[#2C1E16]/80"
        aria-hidden="true"
      />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-between px-6 pt-16 pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
        <h1 className="font-display text-4xl font-bold tracking-tight text-white text-center text-balance leading-tight drop-shadow-md">
          Sunny Meadow Dash
        </h1>

        <button
          type="button"
          onClick={onStartGame}
          className="w-full max-w-[300px] min-h-[58px] inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#1B4332] hover:bg-[#2D6A4F] active:scale-[0.98] text-white font-display text-2xl font-bold rounded-2xl border-2 border-[#FFFDF8]/30 shadow-xl transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Play className="w-6 h-6 fill-current" aria-hidden="true" />
          <span>Start Game</span>
        </button>
      </div>
    </main>
  );
}
