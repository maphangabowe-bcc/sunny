import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Magnet, Shield, Sparkles, Wind } from 'lucide-react';
import { soundStudio } from '../audio/soundEffects';
import {
  drawFallingItem,
  drawFloatingTexts,
  drawParticles,
  drawPlayerCritter,
  drawWindStreaks,
} from '../canvas/drawSprites';
import {
  DIFFICULTIES,
  ITEM_METADATA,
  LEVEL_THEMES,
  MEADOW_BACKDROP_URL,
} from '../data/gameConfig';
import { haptics } from '../utils/haptics';
import {
  CritterProfile,
  DifficultyId,
  FallingItem,
  FloatingText,
  GameState,
  GameSummary,
  HudSnapshot,
  ItemKind,
  Particle,
  PicnicCraving,
} from '../types/game';

interface GameCanvasProps {
  gameState: GameState;
  roundKey: number;
  critter: CritterProfile;
  difficultyId: DifficultyId;
  highScore: number;
  onHudUpdate: (hud: HudSnapshot) => void;
  onGameOver: (summary: GameSummary) => void;
  onTogglePause: () => void;
}

const DEFAULT_LOGICAL_WIDTH = 960;
const LOGICAL_HEIGHT = 540;
const PLAYER_Y = LOGICAL_HEIGHT - 64;

function createCraving(orderIndex: number): PicnicCraving {
  const options: Array<{
    itemKind: 'strawberry' | 'blueberry' | 'acorn';
    label: string;
  }> = [
    { itemKind: 'strawberry', label: 'Strawberries' },
    { itemKind: 'blueberry', label: 'Blueberries' },
    { itemKind: 'acorn', label: 'Golden Acorns' },
  ];
  const picked = options[orderIndex % options.length];
  const targetCount = Math.min(3 + Math.floor(orderIndex / 2), 5);
  return {
    itemKind: picked.itemKind,
    label: picked.label,
    targetCount,
    collected: 0,
    bonusPoints: 100 + orderIndex * 25,
  };
}

export function GameCanvas({
  gameState,
  roundKey,
  critter,
  difficultyId,
  highScore,
  onHudUpdate,
  onGameOver,
  onTogglePause,
}: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const bgReadyRef = useRef(false);

  const [cravingBanner, setCravingBanner] = useState<PicnicCraving>(() =>
    createCraving(0),
  );
  const [comboText, setComboText] = useState(0);
  const [magnetSec, setMagnetSec] = useState(0);
  const [shieldActive, setShieldActive] = useState(false);
  const [windDirState, setWindDirState] = useState<-1 | 0 | 1>(0);

  // Mutable simulation state inside ref for 60fps loop without React re-render lag
  const simRef = useRef({
    logicalWidth: DEFAULT_LOGICAL_WIDTH,
    playerX: DEFAULT_LOGICAL_WIDTH / 2,
    playerVx: 0,
    targetPointerX: null as number | null,
    keys: { left: false, right: false },
    squashX: 1,
    squashY: 1,
    stridePhase: 0,
    dustTimer: 0,
    blinkTimer: 2.5,
    isBlinking: false,
    mood: 'normal' as 'normal' | 'giggle' | 'hurt',
    moodTimer: 0,
    shakeTime: 0,

    score: 0,
    combo: 0,
    bestCombo: 0,
    lives: 3,
    maxLives: 3,
    itemsCaught: 0,
    ordersCompleted: 0,
    starsCaught: 0,
    level: 1,

    magnetTime: 0,
    hasShield: false,
    windDir: 0 as -1 | 0 | 1,
    windTimer: 0,
    nextWindIn: 12,
    craving: createCraving(0),

    items: [] as FallingItem[],
    particles: [] as Particle[],
    floatingTexts: [] as FloatingText[],
    nextItemId: 1,
    spawnTimerMs: 0,
    elapsedSec: 0,
    hudSyncAccum: 0,
    ended: false,
  });

  const gameStateRef = useRef(gameState);
  gameStateRef.current = gameState;

  const critterRef = useRef(critter);
  critterRef.current = critter;

  // Preload meadow backdrop image
  useEffect(() => {
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.onload = () => {
      bgImgRef.current = img;
      bgReadyRef.current = true;
    };
    img.src = MEADOW_BACKDROP_URL;
  }, []);

  // Adapt logical canvas width to container aspect ratio so sprites stay 1:1 on mobile portrait and desktop
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const aspect = rect.width / rect.height;
      const nextWidth = Math.max(
        380,
        Math.min(1120, Math.round(LOGICAL_HEIGHT * aspect)),
      );
      const s = simRef.current;
      const prevWidth = s.logicalWidth || DEFAULT_LOGICAL_WIDTH;
      if (nextWidth !== prevWidth) {
        const ratio = nextWidth / prevWidth;
        s.logicalWidth = nextWidth;
        s.playerX = Math.max(48, Math.min(nextWidth - 48, s.playerX * ratio));
        for (const item of s.items) {
          item.x = Math.max(30, Math.min(nextWidth - 30, item.x * ratio));
        }
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Reset simulation whenever a new round starts
  useEffect(() => {
    const diff = DIFFICULTIES[difficultyId];
    const initialCraving = createCraving(0);
    const s = simRef.current;

    s.playerX = s.logicalWidth / 2;
    s.playerVx = 0;
    s.targetPointerX = null;
    s.squashX = 1;
    s.squashY = 1;
    s.stridePhase = 0;
    s.dustTimer = 0;
    s.blinkTimer = 2.4;
    s.isBlinking = false;
    s.mood = 'normal';
    s.moodTimer = 0;
    s.shakeTime = 0;

    s.score = 0;
    s.combo = 0;
    s.bestCombo = 0;
    s.lives = diff.startingLives;
    s.maxLives = diff.startingLives;
    s.itemsCaught = 0;
    s.ordersCompleted = 0;
    s.starsCaught = 0;
    s.level = 1;

    s.magnetTime = 0;
    s.hasShield = false;
    s.windDir = 0;
    s.windTimer = 0;
    s.nextWindIn = 12;
    s.craving = initialCraving;

    s.items = [];
    s.particles = [];
    s.floatingTexts = [];
    s.nextItemId = 1;
    s.spawnTimerMs = 250;
    s.elapsedSec = 0;
    s.hudSyncAccum = 0;
    s.ended = false;

    setCravingBanner({ ...initialCraving });
    setComboText(0);
    setMagnetSec(0);
    setShieldActive(false);
    setWindDirState(0);

    const theme = LEVEL_THEMES[0];
    onHudUpdate({
      score: 0,
      combo: 0,
      bestCombo: 0,
      lives: diff.startingLives,
      maxLives: diff.startingLives,
      level: 1,
      levelName: theme.name,
      elapsedSec: 0,
      itemsCaught: 0,
      ordersCompleted: 0,
      starsCaught: 0,
      magnetTimeLeft: 0,
      hasBubbleShield: false,
      windDir: 0,
      craving: initialCraving,
    });
  }, [roundKey, difficultyId, onHudUpdate]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        if (e.key === 'ArrowLeft') e.preventDefault();
        simRef.current.keys.left = true;
        simRef.current.targetPointerX = null;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        if (e.key === 'ArrowRight') e.preventDefault();
        simRef.current.keys.right = true;
        simRef.current.targetPointerX = null;
      } else if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        if (
          gameStateRef.current === 'PLAYING' ||
          gameStateRef.current === 'PAUSED'
        ) {
          e.preventDefault();
          onTogglePause();
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        simRef.current.keys.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        simRef.current.keys.right = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [onTogglePause]);

  const spawnBurst = useCallback(
    (
      x: number,
      y: number,
      colors: string[],
      count: number,
      shape: 'circle' | 'star' = 'circle',
    ) => {
      const s = simRef.current;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed = 70 + Math.random() * 140;
        s.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 45,
          size: 4 + Math.random() * 4,
          color: colors[i % colors.length],
          alpha: 1,
          life: 0,
          maxLife: 0.45 + Math.random() * 0.25,
          shape,
        });
      }
    },
    [],
  );

  const addFloatingText = useCallback(
    (x: number, y: number, text: string, color: string) => {
      simRef.current.floatingTexts.push({
        x,
        y,
        vy: -55,
        text,
        color,
        alpha: 1,
        scale: 1,
        life: 0,
        maxLife: 0.8,
      });
    },
    [],
  );

  // Main 60fps animation & simulation loop
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const spawnItem = (forcedKind?: ItemKind) => {
      const s = simRef.current;
      const diff = DIFFICULTIES[difficultyId];
      const levelSpeedBoost = Math.min(1.95, 1 + (s.level - 1) * 0.12);

      let kind: ItemKind = forcedKind ?? 'strawberry';
      if (!forcedKind) {
        const roll = Math.random();
        const pineChance = diff.pineconeChance;
        // Bees enter starting Level 2 for escalating challenge
        const beeChance = s.level >= 2 ? diff.beeChance : 0;
        const starChance = s.level >= 2 ? 0.055 : 0.03;

        if (roll < pineChance) {
          kind = 'pinecone';
        } else if (roll < pineChance + beeChance) {
          kind = 'bee';
        } else if (roll < pineChance + beeChance + starChance) {
          kind = 'star';
        } else if (roll < pineChance + beeChance + starChance + 0.045) {
          kind = 'bubble';
        } else if (roll < pineChance + beeChance + starChance + 0.09) {
          kind = 'magnet';
        } else if (roll < pineChance + beeChance + starChance + 0.16) {
          kind = 'honey';
        } else if (roll < pineChance + beeChance + starChance + 0.34) {
          kind = 'acorn';
        } else if (roll < pineChance + beeChance + starChance + 0.67) {
          kind = 'strawberry';
        } else {
          kind = 'blueberry';
        }

        // Gentle boost to spawn the currently craved treat so players aren't starved
        if (kind !== 'pinecone' && kind !== 'bee' && Math.random() < 0.27) {
          kind = s.craving.itemKind;
        }
      }

      const margin = kind === 'bee' ? Math.min(96, s.logicalWidth * 0.16) : 44;
      const x =
        margin + Math.random() * Math.max(40, s.logicalWidth - margin * 2);
      const speedJitter = 0.88 + Math.random() * 0.28;
      const isStar = kind === 'star';
      const isBee = kind === 'bee';

      s.items.push({
        id: s.nextItemId++,
        kind,
        x,
        y: -28,
        vy:
          diff.baseSpeed *
          levelSpeedBoost *
          speedJitter *
          (isStar ? 1.52 : isBee ? 0.92 : 1),
        vx: isStar
          ? (Math.random() < 0.5 ? -1 : 1) * 115
          : (Math.random() - 0.5) * 26,
        radius: kind === 'honey' || kind === 'pinecone' || isBee ? 22 : 20,
        rotation: (Math.random() - 0.5) * 0.3,
        rotationSpeed: isStar ? 3.2 : (Math.random() - 0.5) * 1.4,
        wobblePhase: Math.random() * Math.PI * 2,
        swayAmp: isBee ? 165 : 18,
        swayFreq: isBee ? 4.4 : 3,
      });
    };

    const tick = (now: number) => {
      const rawDt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      const s = simRef.current;
      const isPlaying = gameStateRef.current === 'PLAYING' && !s.ended;
      const dt = isPlaying ? rawDt : 0;

      if (isPlaying) {
        const diff = DIFFICULTIES[difficultyId];
        s.elapsedSec += dt;

        if (s.magnetTime > 0) {
          s.magnetTime = Math.max(0, s.magnetTime - dt);
        }
        if (s.shakeTime > 0) {
          s.shakeTime = Math.max(0, s.shakeTime - dt);
        }
        if (s.moodTimer > 0) {
          s.moodTimer = Math.max(0, s.moodTimer - dt);
          if (s.moodTimer === 0) {
            s.mood = 'normal';
          }
        }

        // Dynamic Wind Gusts starting at Level 2+
        if (diff.windEnabled && s.level >= 2) {
          if (s.windTimer > 0) {
            s.windTimer = Math.max(0, s.windTimer - dt);
            if (s.windTimer === 0) {
              s.windDir = 0;
              s.nextWindIn = 11 + Math.random() * 6;
            }
          } else {
            s.nextWindIn -= dt;
            if (s.nextWindIn <= 0) {
              s.windDir = Math.random() < 0.5 ? -1 : 1;
              s.windTimer = 5.2;
              soundStudio.playWindCue();
              addFloatingText(
                s.logicalWidth / 2,
                96,
                s.windDir === 1 ? 'BREEZY WIND →' : '← BREEZY WIND',
                '#0369A1',
              );
            }
          }
        }

        // Critter blink animation
        s.blinkTimer -= dt;
        if (s.blinkTimer <= 0) {
          s.isBlinking = !s.isBlinking;
          s.blinkTimer = s.isBlinking ? 0.13 : 2.2 + Math.random() * 2.5;
        }

        // Squash & stretch recovery
        s.squashX += (1 - s.squashX) * Math.min(1, dt * 14);
        s.squashY += (1 - s.squashY) * Math.min(1, dt * 14);

        // Player movement: keyboard or pointer
        const maxSpeed = 650;
        const halfBasket = diff.basketWidth / 2 + 12;

        const prevX = s.playerX;
        if (s.keys.left && !s.keys.right) {
          s.playerVx = -maxSpeed;
          s.playerX += s.playerVx * dt;
        } else if (s.keys.right && !s.keys.left) {
          s.playerVx = maxSpeed;
          s.playerX += s.playerVx * dt;
        } else if (s.targetPointerX !== null) {
          const delta = s.targetPointerX - s.playerX;
          s.playerVx = delta * 14;
          s.playerX += delta * Math.min(1, dt * 16);
        } else {
          s.playerVx *= Math.max(0, 1 - dt * 16);
        }

        s.playerX = Math.max(
          halfBasket,
          Math.min(s.logicalWidth - halfBasket, s.playerX),
        );

        const actualStep = Math.abs(s.playerX - prevX);
        if (actualStep > 0.4) {
          s.stridePhase += actualStep * 0.085;
          s.dustTimer -= dt;
          if (s.dustTimer <= 0 && Math.abs(s.playerVx) > 120) {
            s.dustTimer = 0.09;
            const dir = s.playerVx >= 0 ? -1 : 1;
            s.particles.push({
              x: s.playerX + dir * 18,
              y: PLAYER_Y + 40,
              vx: dir * (25 + Math.random() * 30),
              vy: -15 - Math.random() * 20,
              size: 3 + Math.random() * 2.5,
              color: 'rgba(255, 250, 235, 0.78)',
              alpha: 0.75,
              life: 0,
              maxLife: 0.32,
              shape: 'circle',
            });
          }
        } else {
          s.playerVx *= 0.6;
        }

        // Spawning
        s.spawnTimerMs -= dt * 1000;
        if (s.spawnTimerMs <= 0) {
          spawnItem();
          const levelFactor = Math.max(0.58, 1 - (s.level - 1) * 0.08);
          s.spawnTimerMs = diff.spawnIntervalMs * levelFactor;
        }

        // Update falling items & check collisions
        const catchYTop = PLAYER_Y - 18;
        const catchYBottom = PLAYER_Y + 26;
        const catchHalfW = diff.basketWidth / 2 + 14;

        for (let i = s.items.length - 1; i >= 0; i--) {
          const item = s.items[i];
          item.wobblePhase += dt * item.swayFreq;
          item.rotation += item.rotationSpeed * dt;

          const isHazard = item.kind === 'pinecone' || item.kind === 'bee';

          // Magnet pull on friendly items
          if (s.magnetTime > 0 && !isHazard) {
            const dx = s.playerX - item.x;
            const dy = PLAYER_Y - item.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 260 && dist > 1) {
              item.x += (dx / dist) * 330 * dt;
              item.y += (dy / dist) * 210 * dt;
            }
          }

          const windPush = s.windDir * (difficultyId === 'dash' ? 125 : 95);
          item.x +=
            (item.vx + Math.sin(item.wobblePhase) * item.swayAmp + windPush) *
            dt;
          if (item.x < 30) {
            item.x = 30;
            item.vx = Math.abs(item.vx);
          } else if (item.x > s.logicalWidth - 30) {
            item.x = s.logicalWidth - 30;
            item.vx = -Math.abs(item.vx);
          }
          item.y += item.vy * dt;

          // Basket collision
          const inY =
            item.y + item.radius >= catchYTop &&
            item.y - item.radius <= catchYBottom;
          const inX = Math.abs(item.x - s.playerX) <= catchHalfW;

          if (inY && inX) {
            s.items.splice(i, 1);

            if (isHazard) {
              if (s.hasShield) {
                s.hasShield = false;
                soundStudio.playShieldPop();
                spawnBurst(
                  item.x,
                  PLAYER_Y - 12,
                  ['#38BDF8', '#BAE6FD', '#FFFFFF'],
                  14,
                  'circle',
                );
                addFloatingText(item.x, PLAYER_Y - 46, 'SHIELDED!', '#0284C7');
              } else {
                s.lives = Math.max(0, s.lives - 1);
                s.combo = 0;
                s.shakeTime = 0.2;
                s.squashX = 1.2;
                s.squashY = 0.82;
                s.mood = 'hurt';
                s.moodTimer = 0.55;
                soundStudio.playCritterHurt(critterRef.current.id);
                haptics.tapHurt();
                spawnBurst(
                  item.x,
                  PLAYER_Y - 12,
                  ['#9C6644', '#D97706', '#FDE68A'],
                  12,
                  'circle',
                );
                addFloatingText(item.x, PLAYER_Y - 46, 'OUCH!', '#DC2626');
              }
            } else {
              // Friendly catch!
              s.itemsCaught += 1;
              s.combo += 1;
              if (s.combo > s.bestCombo) s.bestCombo = s.combo;

              s.squashX = 1.16;
              s.squashY = 0.86;

              const comboMultiplier = s.combo >= 8 ? 2 : s.combo >= 4 ? 1.5 : 1;
              const basePts = ITEM_METADATA[item.kind].points;
              const earned = Math.round(basePts * comboMultiplier);
              s.score += earned;

              if (item.kind === 'magnet') {
                s.magnetTime = 6.5;
                soundStudio.playPowerUp();
                haptics.tapBonus();
                addFloatingText(item.x, PLAYER_Y - 48, 'MAGNET!', '#EF4444');
                spawnBurst(
                  item.x,
                  PLAYER_Y - 10,
                  ['#EF4444', '#FDE047', '#FFFFFF'],
                  14,
                  'star',
                );
              } else if (item.kind === 'bubble') {
                s.hasShield = true;
                soundStudio.playPowerUp();
                haptics.tapBonus();
                addFloatingText(item.x, PLAYER_Y - 48, 'SHIELD!', '#0284C7');
                spawnBurst(
                  item.x,
                  PLAYER_Y - 10,
                  ['#38BDF8', '#E0F2FE', '#FFFFFF'],
                  14,
                  'circle',
                );
              } else if (item.kind === 'star') {
                s.starsCaught += 1;
                s.mood = 'giggle';
                s.moodTimer = 0.45;
                soundStudio.playOrderComplete();
                haptics.tapBonus();
                addFloatingText(
                  item.x,
                  PLAYER_Y - 52,
                  `STAR +${earned}!`,
                  '#CA8A04',
                );
                spawnBurst(
                  item.x,
                  PLAYER_Y - 12,
                  ['#FACC15', '#FEF08A', '#F97316'],
                  18,
                  'star',
                );
              } else if (item.kind === 'acorn' || item.kind === 'honey') {
                s.mood = 'giggle';
                s.moodTimer = 0.45;
                soundStudio.playCatchStar();
                soundStudio.playCritterGiggle(critterRef.current.id, s.combo);
                haptics.tapCatch();
                addFloatingText(
                  item.x,
                  PLAYER_Y - 48,
                  `+${earned}`,
                  '#D97706',
                );
                spawnBurst(
                  item.x,
                  PLAYER_Y - 10,
                  ['#F59E0B', '#FDE68A', '#FFFBEB'],
                  12,
                  'star',
                );
              } else {
                s.mood = 'giggle';
                s.moodTimer = 0.48;
                soundStudio.playCatchFruit(s.combo);
                soundStudio.playCritterGiggle(critterRef.current.id, s.combo);
                haptics.tapCatch();
                const label =
                  s.combo >= 4 ? `+${earned} (${s.combo}x)` : `+${earned}`;
                addFloatingText(
                  item.x,
                  PLAYER_Y - 48,
                  label,
                  item.kind === 'strawberry' ? '#E63946' : '#3B5BDB',
                );
                spawnBurst(
                  item.x,
                  PLAYER_Y - 10,
                  item.kind === 'strawberry'
                    ? ['#E63946', '#FB7185', '#40916C']
                    : ['#3B5BDB', '#91A7FF', '#52B788'],
                  10,
                  'circle',
                );
              }

              // Check Picnic Craving progress
              if (item.kind === s.craving.itemKind) {
                s.craving.collected += 1;
                if (s.craving.collected >= s.craving.targetCount) {
                  const bonus = s.craving.bonusPoints;
                  s.score += bonus;
                  s.ordersCompleted += 1;
                  s.level = 1 + s.ordersCompleted;
                  s.craving = createCraving(s.ordersCompleted);
                  soundStudio.playOrderComplete();
                  haptics.tapBonus();

                  // Restore 1 heart every 3rd completed craving if hurt
                  if (s.ordersCompleted % 3 === 0 && s.lives < s.maxLives) {
                    s.lives += 1;
                    addFloatingText(
                      s.playerX,
                      PLAYER_Y - 110,
                      '+1 HEART!',
                      '#E63946',
                    );
                  }

                  addFloatingText(
                    s.logicalWidth / 2,
                    PLAYER_Y - 82,
                    `PICNIC BONUS +${bonus}!`,
                    '#1B4332',
                  );
                  spawnBurst(
                    s.playerX,
                    PLAYER_Y - 24,
                    ['#E63946', '#F59E0B', '#10B981', '#3B82F6'],
                    22,
                    'star',
                  );
                  // Acorn shower!
                  spawnItem('acorn');
                  spawnItem('acorn');
                }
              }
            }
            continue;
          }

          // Missed off bottom: break streak if a craved berry/acorn hits the grass!
          if (item.y - item.radius > LOGICAL_HEIGHT + 16) {
            if (item.kind === s.craving.itemKind && s.combo >= 2) {
              s.combo = 0;
              soundStudio.playStreakBreak();
              addFloatingText(
                item.x,
                LOGICAL_HEIGHT - 28,
                'STREAK LOST!',
                '#B45309',
              );
            }
            s.items.splice(i, 1);
          }
        }

        // Update particles
        for (let i = s.particles.length - 1; i >= 0; i--) {
          const p = s.particles[i];
          p.life += dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 260 * dt;
          p.alpha = 1 - p.life / p.maxLife;
          if (p.life >= p.maxLife) {
            s.particles.splice(i, 1);
          }
        }

        // Update floating text
        for (let i = s.floatingTexts.length - 1; i >= 0; i--) {
          const ft = s.floatingTexts[i];
          ft.life += dt;
          ft.y += ft.vy * dt;
          ft.alpha = 1 - Math.pow(ft.life / ft.maxLife, 1.4);
          if (ft.life >= ft.maxLife) {
            s.floatingTexts.splice(i, 1);
          }
        }

        // Sync React HUD periodically (~10Hz) for crisp responsiveness without per-frame React thrashing
        s.hudSyncAccum += dt;
        if (s.hudSyncAccum >= 0.08) {
          s.hudSyncAccum = 0;
          const theme =
            LEVEL_THEMES[(s.level - 1) % LEVEL_THEMES.length];
          setCravingBanner({ ...s.craving });
          setComboText(s.combo);
          setMagnetSec(Math.ceil(s.magnetTime));
          setShieldActive(s.hasShield);
          setWindDirState(s.windDir);
          onHudUpdate({
            score: s.score,
            combo: s.combo,
            bestCombo: s.bestCombo,
            lives: s.lives,
            maxLives: s.maxLives,
            level: s.level,
            levelName: theme.name,
            elapsedSec: Math.floor(s.elapsedSec),
            itemsCaught: s.itemsCaught,
            ordersCompleted: s.ordersCompleted,
            starsCaught: s.starsCaught,
            magnetTimeLeft: s.magnetTime,
            hasBubbleShield: s.hasShield,
            windDir: s.windDir,
            craving: { ...s.craving },
          });
        }

        // End condition check (only when out of hearts; otherwise continuous!)
        if (s.lives <= 0) {
          s.ended = true;
          soundStudio.playGameOver();
          onGameOver({
            score: s.score,
            isNewBest: s.score > highScore && s.score > 0,
            bestCombo: s.bestCombo,
            itemsCaught: s.itemsCaught,
            ordersCompleted: s.ordersCompleted,
            starsCaught: s.starsCaught,
            levelReached: s.level,
            reason: 'out_of_hearts',
            newlyUnlockedTrophies: [],
          });
        }
      }

      // Render Canvas
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const logicalW = s.logicalWidth || DEFAULT_LOGICAL_WIDTH;
          const dpr = window.devicePixelRatio || 1;
          const targetW = logicalW * dpr;
          const targetH = LOGICAL_HEIGHT * dpr;
          if (canvas.width !== targetW || canvas.height !== targetH) {
            canvas.width = targetW;
            canvas.height = targetH;
          }

          ctx.save();
          ctx.scale(dpr, dpr);

          // Gentle shake on pinecone bonk
          if (s.shakeTime > 0) {
            const mag = (s.shakeTime / 0.2) * 6;
            ctx.translate((Math.random() - 0.5) * mag * 2, 0);
          }

          // Background meadow artwork or warm painted gradient fallback
          if (bgReadyRef.current && bgImgRef.current) {
            const img = bgImgRef.current;
            const imgAspect = img.width / img.height;
            const canvasAspect = logicalW / LOGICAL_HEIGHT;
            let drawW = logicalW;
            let drawH = LOGICAL_HEIGHT;
            let ox = 0;
            let oy = 0;
            if (imgAspect > canvasAspect) {
              drawW = LOGICAL_HEIGHT * imgAspect;
              ox = -(drawW - logicalW) / 2;
            } else {
              drawH = logicalW / imgAspect;
              oy = -(drawH - LOGICAL_HEIGHT) / 2;
            }
            ctx.drawImage(img, ox, oy, drawW, drawH);
          } else {
            const grad = ctx.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
            grad.addColorStop(0, '#DFF2EA');
            grad.addColorStop(0.7, '#B7E4C7');
            grad.addColorStop(1, '#74C69D');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, logicalW, LOGICAL_HEIGHT);
          }

          // Level atmospheric tint & readability scrim
          const theme =
            LEVEL_THEMES[(s.level - 1) % LEVEL_THEMES.length];
          ctx.fillStyle = theme.tint;
          ctx.fillRect(0, 0, logicalW, LOGICAL_HEIGHT);

          // Soft meadow path floor strip for crisp critter grounding
          const floorGrad = ctx.createLinearGradient(
            0,
            LOGICAL_HEIGHT - 84,
            0,
            LOGICAL_HEIGHT,
          );
          floorGrad.addColorStop(0, 'rgba(64, 145, 108, 0)');
          floorGrad.addColorStop(1, 'rgba(27, 67, 50, 0.35)');
          ctx.fillStyle = floorGrad;
          ctx.fillRect(0, LOGICAL_HEIGHT - 84, logicalW, 84);

          // Wind streaks behind items
          drawWindStreaks(
            ctx,
            s.windDir,
            s.elapsedSec,
            logicalW,
            LOGICAL_HEIGHT,
          );

          // Falling treats
          for (const item of s.items) {
            drawFallingItem(ctx, item);
          }

          // Player critter & basket
          const tiltRad = Math.max(
            -0.14,
            Math.min(0.14, s.playerVx * 0.00022),
          );
          const activeBasketW = DIFFICULTIES[difficultyId].basketWidth;
          drawPlayerCritter(
            ctx,
            critterRef.current,
            s.playerX,
            PLAYER_Y,
            activeBasketW,
            tiltRad,
            s.squashX,
            s.squashY,
            s.isBlinking,
            s.hasShield,
            s.magnetTime > 0,
            s.elapsedSec,
            s.playerVx,
            s.stridePhase,
            s.mood,
          );

          // Particles & score popups
          drawParticles(ctx, s.particles);
          drawFloatingTexts(ctx, s.floatingTexts);

          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [difficultyId, highScore, onGameOver, onHudUpdate, addFloatingText, spawnBurst]);

  // Pointer/Touch mapping to logical canvas X
  const updatePointerX = (clientX: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0) return;
    const normalized = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    simRef.current.targetPointerX = normalized * simRef.current.logicalWidth;
  };

  const progressPct = Math.min(
    100,
    Math.round((cravingBanner.collected / cravingBanner.targetCount) * 100),
  );

  return (
    <section className="w-full flex-1 min-h-0 flex flex-col">
      {/* Compact Picnic Craving & Active Power-Up Strip */}
      <div className="relative bg-[#FFFDF8] border-b border-[#E5DEC9] px-3 py-1.5 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles
            className="w-4 h-4 text-[#D97706] shrink-0"
            aria-hidden="true"
          />
          <div className="text-xs text-[#2C1E16] flex items-center gap-x-1.5 min-w-0 truncate">
            <span className="font-semibold truncate">
              Catch {cravingBanner.targetCount} {cravingBanner.label}
            </span>
            <span className="text-[#C7B9A5] shrink-0" aria-hidden="true">
              ·
            </span>
            <span className="font-mono tabular-nums font-bold text-[#1B4332] shrink-0">
              {cravingBanner.collected}/{cravingBanner.targetCount}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#5C4738] whitespace-nowrap shrink-0">
          {windDirState !== 0 && (
            <span className="inline-flex items-center gap-1 font-semibold text-[#0369A1]">
              <Wind className="w-3.5 h-3.5" aria-hidden="true" />
              {windDirState === 1 ? 'Wind →' : '← Wind'}
            </span>
          )}
          {comboText >= 2 && (
            <span className="font-mono tabular-nums font-bold text-[#D95D39]">
              {comboText}x
            </span>
          )}
          {shieldActive && (
            <span className="inline-flex items-center gap-1 font-semibold text-[#0284C7]">
              <Shield className="w-3.5 h-3.5" aria-hidden="true" />
              Shield
            </span>
          )}
          {magnetSec > 0 && (
            <span className="inline-flex items-center gap-1 font-mono tabular-nums font-semibold text-[#DC2626]">
              <Magnet className="w-3.5 h-3.5" aria-hidden="true" />
              {magnetSec}s
            </span>
          )}
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#EFE8D8]"
          aria-hidden="true"
        >
          <div
            className="h-full bg-[#2D6A4F] transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Portrait Mobile Playfield Canvas */}
      <div
        ref={containerRef}
        className="relative flex-1 min-h-[220px] w-full overflow-hidden bg-[#DFF2EA] select-none touch-none"
      >
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {
              // Ignore if pointer capture is unsupported
            }
            updatePointerX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (gameState === 'PLAYING') {
              updatePointerX(e.clientX);
            }
          }}
          onContextMenu={(e) => e.preventDefault()}
          aria-label="Sunny Meadow Dash interactive mobile game canvas"
          className="w-full h-full block cursor-pointer touch-none"
        />
      </div>

      {/* Docked Thumb-Zone Arcade Controls */}
      <div className="grid grid-cols-2 gap-2.5 px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] bg-[#FFFDF8] border-t border-[#E5DEC9] shrink-0">
        <button
          type="button"
          onPointerDown={(e) => {
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {
              // Ignore if unsupported
            }
            simRef.current.keys.left = true;
            simRef.current.targetPointerX = null;
          }}
          onPointerUp={() => {
            simRef.current.keys.left = false;
          }}
          onPointerLeave={() => {
            simRef.current.keys.left = false;
          }}
          onPointerCancel={() => {
            simRef.current.keys.left = false;
          }}
          onContextMenu={(e) => e.preventDefault()}
          className="min-h-[56px] inline-flex items-center justify-center gap-2 bg-[#FAF6EC] active:bg-[#E8DFCC] active:scale-[0.98] border border-[#D6CBB8] rounded-xl font-display text-base font-bold text-[#2C1E16] select-none touch-none transition-transform"
        >
          <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          <span>Left</span>
        </button>
        <button
          type="button"
          onPointerDown={(e) => {
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {
              // Ignore if unsupported
            }
            simRef.current.keys.right = true;
            simRef.current.targetPointerX = null;
          }}
          onPointerUp={() => {
            simRef.current.keys.right = false;
          }}
          onPointerLeave={() => {
            simRef.current.keys.right = false;
          }}
          onPointerCancel={() => {
            simRef.current.keys.right = false;
          }}
          onContextMenu={(e) => e.preventDefault()}
          className="min-h-[56px] inline-flex items-center justify-center gap-2 bg-[#FAF6EC] active:bg-[#E8DFCC] active:scale-[0.98] border border-[#D6CBB8] rounded-xl font-display text-base font-bold text-[#2C1E16] select-none touch-none transition-transform"
        >
          <span>Right</span>
          <ChevronRight className="w-6 h-6" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
