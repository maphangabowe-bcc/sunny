import {
  CritterProfile,
  DifficultyConfig,
  DifficultyId,
  TrophyId,
} from '../types/game';

export const MEADOW_BACKDROP_URL =
  '/src/assets/images/meadow_backdrop_1796209763402.jpg';

export const SMART_LINK_URL = 'https://playabledownload.com/1924476';

export const CRITTERS: CritterProfile[] = [
  {
    id: 'pip',
    name: 'Pip',
    species: 'Woodland Fox',
    tagline: 'Quick paws and a lucky leaf scarf',
    portraitUrl: '/src/assets/images/critter_pip_fox_1796209764197.jpg',
    unlockCost: 0,
    accentColor: '#D95D39',
    furPrimary: '#E76F3C',
    furSecondary: '#FFF4E6',
    scarfColor: '#2D6A4F',
  },
  {
    id: 'milo',
    name: 'Milo',
    species: 'Honey Bear',
    tagline: 'Big hugs and a golden picnic bandana',
    portraitUrl: '/src/assets/images/critter_milo_bear_1796209766425.jpg',
    unlockCost: 25,
    accentColor: '#C27803',
    furPrimary: '#9C6644',
    furSecondary: '#EDE0D4',
    scarfColor: '#F59E0B',
  },
  {
    id: 'luna',
    name: 'Luna',
    species: 'Meadow Bunny',
    tagline: 'Floppy ears that bounce for every berry',
    portraitUrl: '/src/assets/images/critter_luna_bunny_1796209765143.jpg',
    unlockCost: 50,
    accentColor: '#0284C7',
    furPrimary: '#F7EDE2',
    furSecondary: '#F6BD60',
    scarfColor: '#38BDF8',
  },
  {
    id: 'oliver',
    name: 'Oliver',
    species: 'Barn Owl',
    tagline: 'Sharp eyes, soft wings, and a teal bow tie',
    portraitUrl: '/src/assets/images/critter_oliver_owl_1796211455608.jpg',
    unlockCost: 90,
    accentColor: '#0F766E',
    furPrimary: '#D4A373',
    furSecondary: '#FEF3C7',
    scarfColor: '#14B8A6',
  },
  {
    id: 'hazel',
    name: 'Hazel',
    species: 'Berry Hedgehog',
    tagline: 'Cozy pink scarf and a nose for sweet fruit',
    portraitUrl: '/src/assets/images/critter_hazel_hedgehog_1796211456320.jpg',
    unlockCost: 140,
    accentColor: '#BE185D',
    furPrimary: '#F3E3D3',
    furSecondary: '#FFF8F0',
    scarfColor: '#EC4899',
  },
  {
    id: 'maple',
    name: 'Maple',
    species: 'Oak Squirrel',
    tagline: 'Fluffy tail and fast acorn reflexes',
    portraitUrl: '/src/assets/images/critter_maple_squirrel_1796211455116.jpg',
    unlockCost: 200,
    accentColor: '#15803D',
    furPrimary: '#C86D3B',
    furSecondary: '#FFF1E6',
    scarfColor: '#4ADE80',
  },
];

export const DIFFICULTIES: Record<DifficultyId, DifficultyConfig> = {
  sprout: {
    id: 'sprout',
    label: 'Little Sprout',
    subtitle: 'Gentle speed · No hazards',
    baseSpeed: 155,
    spawnIntervalMs: 900,
    pineconeChance: 0,
    beeChance: 0,
    startingLives: 5,
    basketWidth: 112,
    windEnabled: false,
  },
  explorer: {
    id: 'explorer',
    label: 'Meadow Explorer',
    subtitle: 'Zig-zag bees, wind gusts & combos',
    baseSpeed: 220,
    spawnIntervalMs: 720,
    pineconeChance: 0.14,
    beeChance: 0.09,
    startingLives: 3,
    basketWidth: 102,
    windEnabled: true,
  },
  dash: {
    id: 'dash',
    label: 'Super Dash',
    subtitle: 'Fast drops, tighter basket & fierce gusts',
    baseSpeed: 295,
    spawnIntervalMs: 540,
    pineconeChance: 0.18,
    beeChance: 0.15,
    startingLives: 3,
    basketWidth: 90,
    windEnabled: true,
  },
};

export const LEVEL_THEMES = [
  { level: 1, name: 'Morning Meadow', tint: 'rgba(255, 252, 240, 0.16)' },
  { level: 2, name: 'Sunny Orchard', tint: 'rgba(254, 240, 199, 0.22)' },
  { level: 3, name: 'Golden Glade', tint: 'rgba(253, 224, 155, 0.26)' },
  { level: 4, name: 'Twilight Picnic', tint: 'rgba(224, 231, 255, 0.26)' },
];

export interface TrophyMeta {
  id: TrophyId;
  title: string;
  requirement: string;
}

export const TROPHIES: TrophyMeta[] = [
  {
    id: 'first_harvest',
    title: 'First Harvest',
    requirement: 'Finish your first meadow picnic round',
  },
  {
    id: 'berry_basket',
    title: 'Berry Basket',
    requirement: 'Catch 25 treats in a single game',
  },
  {
    id: 'combo_star',
    title: 'Combo Star',
    requirement: 'Reach an 8x catching streak',
  },
  {
    id: 'picnic_chef',
    title: 'Picnic Chef',
    requirement: 'Complete 3 picnic cravings in one round',
  },
  {
    id: 'star_dasher',
    title: 'Star Dasher',
    requirement: 'Catch 3 speedy shooting stars in one round',
  },
  {
    id: 'meadow_champion',
    title: 'Meadow Legend',
    requirement: 'Score 75 points or more',
  },
];

export const ITEM_METADATA: Record<
  | 'strawberry'
  | 'blueberry'
  | 'acorn'
  | 'honey'
  | 'magnet'
  | 'bubble'
  | 'star'
  | 'pinecone'
  | 'bee',
  { name: string; points: number; shortHint: string }
> = {
  strawberry: { name: 'Strawberry', points: 1, shortHint: '+1 pt' },
  blueberry: { name: 'Blueberry', points: 1, shortHint: '+1 pt' },
  acorn: { name: 'Golden Acorn', points: 2, shortHint: '+2 pts' },
  honey: { name: 'Honey Jar', points: 4, shortHint: '+4 pts' },
  magnet: { name: 'Berry Magnet', points: 2, shortHint: 'Pulls treats 6s' },
  bubble: { name: 'Bubble Shield', points: 2, shortHint: 'Blocks 1 bonk' },
  star: { name: 'Shooting Star', points: 10, shortHint: '+10 pts fast!' },
  pinecone: { name: 'Grumpy Pinecone', points: 0, shortHint: 'Dodge!' },
  bee: { name: 'Buzzing Bee', points: 0, shortHint: 'Weaves! Dodge!' },
};
