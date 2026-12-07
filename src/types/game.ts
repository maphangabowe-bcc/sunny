export type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

export type DifficultyId = 'sprout' | 'explorer' | 'dash';

export type CritterId = 'pip' | 'milo' | 'luna' | 'oliver' | 'hazel' | 'maple';

export type ItemKind =
  | 'strawberry'
  | 'blueberry'
  | 'acorn'
  | 'honey'
  | 'magnet'
  | 'bubble'
  | 'star'
  | 'pinecone'
  | 'bee';

export type TrophyId =
  | 'first_harvest'
  | 'berry_basket'
  | 'combo_star'
  | 'picnic_chef'
  | 'star_dasher'
  | 'meadow_champion';

export interface CritterProfile {
  id: CritterId;
  name: string;
  species: string;
  tagline: string;
  portraitUrl: string;
  unlockCost: number;
  accentColor: string;
  furPrimary: string;
  furSecondary: string;
  scarfColor: string;
}

export interface DifficultyConfig {
  id: DifficultyId;
  label: string;
  subtitle: string;
  baseSpeed: number;
  spawnIntervalMs: number;
  pineconeChance: number;
  beeChance: number;
  startingLives: number;
  basketWidth: number;
  windEnabled: boolean;
}

export interface PicnicCraving {
  itemKind: 'strawberry' | 'blueberry' | 'acorn';
  label: string;
  targetCount: number;
  collected: number;
  bonusPoints: number;
}

export interface FallingItem {
  id: number;
  kind: ItemKind;
  x: number;
  y: number;
  vy: number;
  vx: number;
  radius: number;
  rotation: number;
  rotationSpeed: number;
  wobblePhase: number;
  swayAmp: number;
  swayFreq: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  shape: 'circle' | 'star' | 'leaf';
}

export interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  alpha: number;
  scale: number;
  life: number;
  maxLife: number;
}

export interface HudSnapshot {
  score: number;
  combo: number;
  bestCombo: number;
  lives: number;
  maxLives: number;
  level: number;
  levelName: string;
  elapsedSec: number;
  itemsCaught: number;
  ordersCompleted: number;
  starsCaught: number;
  magnetTimeLeft: number;
  hasBubbleShield: boolean;
  windDir: -1 | 0 | 1;
  craving: PicnicCraving;
}

export interface GameSummary {
  score: number;
  isNewBest: boolean;
  bestCombo: number;
  itemsCaught: number;
  ordersCompleted: number;
  starsCaught: number;
  levelReached: number;
  reason: 'finished' | 'out_of_hearts';
  newlyUnlockedTrophies: TrophyId[];
}

export interface SavedProgress {
  highScore: number;
  pointsBalance: number;
  totalCaught: number;
  unlockedCritters: CritterId[];
  unlockedTrophies: TrophyId[];
  selectedCritter: CritterId;
  selectedDifficulty: DifficultyId;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
}
