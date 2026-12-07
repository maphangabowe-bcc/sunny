import { CritterProfile, FallingItem, FloatingText, Particle } from '../types/game';

const INK = '#3B2314';

export function drawFallingItem(ctx: CanvasRenderingContext2D, item: FallingItem) {
  ctx.save();
  ctx.translate(item.x, item.y);
  ctx.rotate(item.rotation);

  const r = item.radius;

  switch (item.kind) {
    case 'strawberry': {
      // Soft halo for clear visibility
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.beginPath();
      ctx.arc(0, 2, r + 3, 0, Math.PI * 2);
      ctx.fill();

      // Berry body
      ctx.fillStyle = '#E63946';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, r * 0.95);
      ctx.bezierCurveTo(-r * 1.05, r * 0.35, -r * 0.95, -r * 0.65, 0, -r * 0.55);
      ctx.bezierCurveTo(r * 0.95, -r * 0.65, r * 1.05, r * 0.35, 0, r * 0.95);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Seeds
      ctx.fillStyle = '#FFE599';
      const seeds = [
        [-6, -2],
        [6, -2],
        [0, 5],
        [-5, 8],
        [5, 8],
        [0, -6],
      ];
      for (const [sx, sy] of seeds) {
        ctx.beginPath();
        ctx.ellipse(sx, sy, 1.5, 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Leaf crown
      ctx.fillStyle = '#40916C';
      ctx.beginPath();
      ctx.moveTo(-10, -r * 0.45);
      ctx.quadraticCurveTo(-4, -r * 0.95, 0, -r * 0.6);
      ctx.quadraticCurveTo(4, -r * 0.95, 10, -r * 0.45);
      ctx.quadraticCurveTo(0, -r * 0.25, -10, -r * 0.45);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'blueberry': {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.beginPath();
      ctx.arc(0, 0, r + 3, 0, Math.PI * 2);
      ctx.fill();

      // Main berry
      ctx.fillStyle = '#3B5BDB';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 2, r * 0.78, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Highlight
      ctx.fillStyle = '#91A7FF';
      ctx.beginPath();
      ctx.ellipse(-r * 0.28, -r * 0.15, r * 0.22, r * 0.14, -0.5, 0, Math.PI * 2);
      ctx.fill();

      // Leaf
      ctx.fillStyle = '#52B788';
      ctx.beginPath();
      ctx.ellipse(6, -r * 0.65, 8, 4.5, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'acorn': {
      ctx.fillStyle = 'rgba(255, 248, 220, 0.65)';
      ctx.beginPath();
      ctx.arc(0, 0, r + 4, 0, Math.PI * 2);
      ctx.fill();

      // Nut bottom
      ctx.fillStyle = '#F59E0B';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-r * 0.65, -2);
      ctx.bezierCurveTo(-r * 0.7, r * 0.75, 0, r * 0.98, 0, r * 0.98);
      ctx.bezierCurveTo(0, r * 0.98, r * 0.7, r * 0.75, r * 0.65, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cap
      ctx.fillStyle = '#9C6644';
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.25, r * 0.78, r * 0.42, 0, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Stem
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.67);
      ctx.lineTo(3, -r * 0.95);
      ctx.stroke();

      // Sparkle dot
      ctx.fillStyle = '#FEF3C7';
      ctx.beginPath();
      ctx.arc(-5, 6, 3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'honey': {
      ctx.fillStyle = 'rgba(255, 248, 220, 0.7)';
      ctx.beginPath();
      ctx.arc(0, 0, r + 4, 0, Math.PI * 2);
      ctx.fill();

      // Jar
      ctx.fillStyle = '#FBBF24';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-r * 0.68, -r * 0.45, r * 1.36, r * 1.25, 10);
      ctx.fill();
      ctx.stroke();

      // Honey drip
      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.roundRect(-r * 0.66, -r * 0.45, r * 1.32, r * 0.42, [8, 8, 4, 4]);
      ctx.fill();

      // Lid
      ctx.fillStyle = '#FFF8E7';
      ctx.beginPath();
      ctx.roundRect(-r * 0.56, -r * 0.78, r * 1.12, r * 0.35, 5);
      ctx.fill();
      ctx.stroke();

      // Label heart
      ctx.fillStyle = '#FFFBEB';
      ctx.beginPath();
      ctx.arc(0, 7, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'magnet': {
      ctx.fillStyle = 'rgba(254, 226, 226, 0.75)';
      ctx.beginPath();
      ctx.arc(0, 0, r + 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.5;

      // Horseshoe arc
      ctx.lineCap = 'butt';
      ctx.beginPath();
      ctx.arc(0, 2, r * 0.62, Math.PI, 0, false);
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#EF4444';
      ctx.stroke();

      // Metallic tips
      ctx.fillStyle = '#E2E8F0';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.fillRect(-r * 0.62 - 5, 2, 10, 9);
      ctx.strokeRect(-r * 0.62 - 5, 2, 10, 9);
      ctx.fillRect(r * 0.62 - 5, 2, 10, 9);
      ctx.strokeRect(r * 0.62 - 5, 2, 10, 9);
      break;
    }

    case 'bubble': {
      // Iridescent soap bubble shield
      ctx.fillStyle = 'rgba(125, 211, 252, 0.45)';
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.88, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Star inside bubble
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(-r * 0.32, -r * 0.32, r * 0.25, r * 0.13, -0.6, 0, Math.PI * 2);
      ctx.fill();

      // Tiny shield icon in center
      ctx.fillStyle = '#0369A1';
      ctx.beginPath();
      ctx.moveTo(0, -7);
      ctx.lineTo(7, -4);
      ctx.lineTo(5, 5);
      ctx.lineTo(0, 9);
      ctx.lineTo(-5, 5);
      ctx.lineTo(-7, -4);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'pinecone': {
      // Warning outline halo
      ctx.fillStyle = 'rgba(254, 215, 170, 0.6)';
      ctx.beginPath();
      ctx.arc(0, 0, r + 4, 0, Math.PI * 2);
      ctx.fill();

      // Spiky pinecone silhouette
      ctx.fillStyle = '#6B4423';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      const spikes = 10;
      for (let i = 0; i < spikes * 2; i++) {
        const angle = (i * Math.PI) / spikes;
        const rad = i % 2 === 0 ? r * 0.95 : r * 0.68;
        const px = Math.cos(angle) * rad;
        const py = Math.sin(angle) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Grumpy eyes so kids instantly spot it's a hazard
      ctx.fillStyle = '#FFF8E7';
      ctx.beginPath();
      ctx.arc(-5, 0, 3.5, 0, Math.PI * 2);
      ctx.arc(5, 0, 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(-5, 0.5, 1.8, 0, Math.PI * 2);
      ctx.arc(5, 0.5, 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Furrowed brow
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-9, -5);
      ctx.lineTo(-2, -2.5);
      ctx.moveTo(9, -5);
      ctx.lineTo(2, -2.5);
      ctx.stroke();
      break;
    }

    case 'star': {
      // Bright golden glow halo
      ctx.fillStyle = 'rgba(254, 240, 138, 0.72)';
      ctx.beginPath();
      ctx.arc(0, 0, r + 5, 0, Math.PI * 2);
      ctx.fill();

      // 5-point shooting star
      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const outer = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const inner = outer + Math.PI / 5;
        const ox = Math.cos(outer) * (r * 0.98);
        const oy = Math.sin(outer) * (r * 0.98);
        const ix = Math.cos(inner) * (r * 0.45);
        const iy = Math.sin(inner) * (r * 0.45);
        if (i === 0) ctx.moveTo(ox, oy);
        else ctx.lineTo(ox, oy);
        ctx.lineTo(ix, iy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cheerful inner glint
      ctx.fillStyle = '#FEF9C3';
      ctx.beginPath();
      ctx.arc(-2, -2, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'bee': {
      // Warning glow
      ctx.fillStyle = 'rgba(254, 226, 226, 0.55)';
      ctx.beginPath();
      ctx.arc(0, 0, r + 4, 0, Math.PI * 2);
      ctx.fill();

      // Fluttering translucent wings
      const wingFlap = Math.sin(item.wobblePhase * 5) * 4;
      ctx.fillStyle = 'rgba(224, 242, 254, 0.88)';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(-9, -11 + wingFlap * 0.4, 8, 10, -0.4, 0, Math.PI * 2);
      ctx.ellipse(9, -11 - wingFlap * 0.4, 8, 10, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Bee oval body
      ctx.fillStyle = '#FBBF24';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 2, r * 0.88, r * 0.68, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Stripes
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-4, -9);
      ctx.lineTo(-4, 13);
      ctx.moveTo(5, -8);
      ctx.lineTo(5, 12);
      ctx.stroke();

      // Little stinger on side
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.moveTo(r * 0.85, 0);
      ctx.lineTo(r * 1.15, 2);
      ctx.lineTo(r * 0.85, 5);
      ctx.closePath();
      ctx.fill();

      // Grumpy eyes
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-10, 0, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(-10.5, 0, 1.8, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }

  ctx.restore();
}

export function drawPlayerCritter(
  ctx: CanvasRenderingContext2D,
  critter: CritterProfile,
  x: number,
  y: number,
  basketWidth: number,
  tiltRad: number,
  squashX: number,
  squashY: number,
  isBlinking: boolean,
  hasShield: boolean,
  hasMagnet: boolean,
  timeSec: number,
  playerVx: number,
  stridePhase: number,
  mood: 'normal' | 'giggle' | 'hurt' = 'normal',
) {
  const isRunning = Math.abs(playerVx) > 20;
  const speedRatio = Math.min(1, Math.abs(playerVx) / 460);
  const runBounce = isRunning
    ? -Math.abs(Math.sin(stridePhase)) * 4.5 * speedRatio
    : Math.sin(timeSec * 3) * 1.1;
  const runDir = playerVx >= 0 ? 1 : -1;

  ctx.save();
  ctx.translate(x, y);

  // Ground shadow stays grounded on the meadow path while critter bounces
  ctx.fillStyle = 'rgba(44, 30, 22, 0.2)';
  ctx.beginPath();
  ctx.ellipse(0, 42, basketWidth * (0.52 - speedRatio * 0.05), 8.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(0, runBounce);
  ctx.rotate(tiltRad);
  ctx.scale(squashX, squashY);

  // Magnet aura
  if (hasMagnet) {
    const pulse = 1 + Math.sin(timeSec * 8) * 0.06;
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.55)';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(0, -10, (basketWidth * 0.68) * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Bubble shield ring
  if (hasShield) {
    ctx.fillStyle = 'rgba(125, 211, 252, 0.24)';
    ctx.strokeStyle = '#0EA5E9';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -8, basketWidth * 0.66, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.lineJoin = 'round';

  // Animated running legs & feet under the basket
  const drawFoot = (legSide: -1 | 1, phase: number) => {
    const swingX = isRunning ? Math.sin(phase) * 15 * speedRatio : 0;
    const liftY = isRunning ? Math.max(0, -Math.cos(phase)) * 9 * speedRatio : 0;
    const baseHipX = legSide * 16;
    const footX = baseHipX + swingX;
    const footY = 39 - liftY;
    const footTilt = isRunning ? Math.sin(phase) * 0.28 * speedRatio : 0;

    // Leg
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.fillStyle = critter.id === 'oliver' ? '#F59E0B' : critter.furPrimary;
    ctx.beginPath();
    ctx.roundRect(
      Math.min(baseHipX, footX) - 4,
      20,
      Math.abs(footX - baseHipX) + 8,
      Math.max(12, footY - 19),
      5,
    );
    ctx.fill();
    ctx.stroke();

    // Foot / Boot / Talon
    ctx.save();
    ctx.translate(footX, footY);
    ctx.rotate(footTilt);
    if (critter.id === 'pip' || critter.id === 'hazel') {
      // Sturdy woodland boots
      ctx.fillStyle = '#5C3D2E';
      ctx.beginPath();
      ctx.ellipse(runDir * 2, 0, 10, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (critter.id === 'oliver') {
      // Amber owl talons
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.ellipse(runDir * 2, 0, 9.5, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (critter.id === 'luna') {
      // Long cream bunny feet
      ctx.fillStyle = critter.furPrimary;
      ctx.beginPath();
      ctx.ellipse(runDir * 3, 0, 11.5, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Milo & Maple rounded paws
      ctx.fillStyle = critter.furPrimary;
      ctx.beginPath();
      ctx.ellipse(runDir * 2, 0, 10, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  };

  drawFoot(-1, stridePhase);
  drawFoot(1, stridePhase + Math.PI);

  // Subtle torso shoulders behind the basket
  ctx.fillStyle = critter.furPrimary;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.ellipse(0, 6, 26, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Critter head & accessories behind the basket
  const headY = -28;
  if (critter.id === 'pip') {
    // Fox ears
    ctx.fillStyle = critter.furPrimary;
    ctx.beginPath();
    ctx.moveTo(-22, headY - 8);
    ctx.lineTo(-30, headY - 34);
    ctx.lineTo(-6, headY - 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(22, headY - 8);
    ctx.lineTo(30, headY - 34);
    ctx.lineTo(6, headY - 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (critter.id === 'milo') {
    // Bear round ears
    ctx.fillStyle = critter.furPrimary;
    ctx.beginPath();
    ctx.arc(-22, headY - 20, 11, 0, Math.PI * 2);
    ctx.arc(22, headY - 20, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (critter.id === 'luna') {
    // Bunny floppy ears
    const earWiggle = Math.sin(timeSec * 5) * 0.08;
    ctx.fillStyle = critter.furPrimary;
    ctx.save();
    ctx.translate(-17, headY - 18);
    ctx.rotate(-0.35 + earWiggle);
    ctx.beginPath();
    ctx.ellipse(0, -14, 8, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(17, headY - 18);
    ctx.rotate(0.35 - earWiggle);
    ctx.beginPath();
    ctx.ellipse(0, -14, 8, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (critter.id === 'oliver') {
    // Owl feathered ear tufts & wing shoulders
    ctx.fillStyle = '#B07D4F';
    ctx.beginPath();
    ctx.moveTo(-20, headY - 14);
    ctx.lineTo(-29, headY - 30);
    ctx.lineTo(-10, headY - 21);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(20, headY - 14);
    ctx.lineTo(29, headY - 30);
    ctx.lineTo(10, headY - 21);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (critter.id === 'hazel') {
    // Hedgehog spiky brown quill crown behind head
    ctx.fillStyle = '#6F4E37';
    ctx.beginPath();
    const quills = 11;
    for (let i = 0; i <= quills; i++) {
      const a = Math.PI + (i * Math.PI) / quills;
      const rOuter = 36;
      const rInner = 27;
      const ox = Math.cos(a) * rOuter;
      const oy = headY + Math.sin(a) * rOuter;
      const ix = Math.cos(a + Math.PI / (quills * 2)) * rInner;
      const iy = headY + Math.sin(a + Math.PI / (quills * 2)) * rInner;
      if (i === 0) ctx.moveTo(ox, oy);
      else ctx.lineTo(ox, oy);
      if (i < quills) ctx.lineTo(ix, iy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cute round hedgehog ears
    ctx.fillStyle = critter.furPrimary;
    ctx.beginPath();
    ctx.arc(-21, headY - 14, 7, 0, Math.PI * 2);
    ctx.arc(21, headY - 14, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (critter.id === 'maple') {
    // Fluffy curled squirrel tail peeking behind the basket
    const tailSway = Math.sin(timeSec * 4.5) * 0.08;
    ctx.save();
    ctx.translate(-32, 0);
    ctx.rotate(-0.2 + tailSway);
    ctx.fillStyle = critter.furPrimary;
    ctx.beginPath();
    ctx.ellipse(-6, -12, 16, 26, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Squirrel tufted ears
    ctx.fillStyle = critter.furPrimary;
    ctx.beginPath();
    ctx.ellipse(-18, headY - 22, 6, 12, -0.2, 0, Math.PI * 2);
    ctx.ellipse(18, headY - 22, 6, 12, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Head circle
  ctx.fillStyle = critter.furPrimary;
  ctx.beginPath();
  ctx.ellipse(0, headY, 27, 23, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Snout / facial disc
  ctx.fillStyle = critter.furSecondary;
  if (critter.id === 'oliver') {
    ctx.beginPath();
    ctx.ellipse(-9, headY, 11, 12, 0, 0, Math.PI * 2);
    ctx.ellipse(9, headY, 11, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.ellipse(0, headY + 7, 15, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rosy cheeks
  ctx.fillStyle = 'rgba(244, 114, 182, 0.45)';
  ctx.beginPath();
  ctx.arc(-16, headY + 4, 4.5, 0, Math.PI * 2);
  ctx.arc(16, headY + 4, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Eyes glance subtly toward running direction (or react to mood)
  const eyeShiftX = isRunning ? Math.max(-2.6, Math.min(2.6, playerVx * 0.0055)) : 0;
  if (mood === 'hurt') {
    // Squeezed wincing "> <" eyes
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-14, headY - 6);
    ctx.lineTo(-8, headY - 3);
    ctx.lineTo(-14, headY);
    ctx.moveTo(14, headY - 6);
    ctx.lineTo(8, headY - 3);
    ctx.lineTo(14, headY);
    ctx.stroke();
  } else if (mood === 'giggle') {
    // Happy curved "^ ^" laughing eyes
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(-10 + eyeShiftX, headY - 1, 4.5, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(10 + eyeShiftX, headY - 1, 4.5, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (isBlinking) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-13 + eyeShiftX, headY - 3);
    ctx.lineTo(-7 + eyeShiftX, headY - 3);
    ctx.moveTo(7 + eyeShiftX, headY - 3);
    ctx.lineTo(13 + eyeShiftX, headY - 3);
    ctx.stroke();
  } else {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-10 + eyeShiftX, headY - 3, 3.6, 0, Math.PI * 2);
    ctx.arc(10 + eyeShiftX, headY - 3, 3.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-11.2 + eyeShiftX, headY - 4.3, 1.3, 0, Math.PI * 2);
    ctx.arc(8.8 + eyeShiftX, headY - 4.3, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Beak for Owl, Nose + smile / giggle / ouch mouth for others
  if (critter.id === 'oliver') {
    ctx.fillStyle = '#F59E0B';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-4.5, headY + 1);
    ctx.lineTo(4.5, headY + 1);
    ctx.lineTo(0, mood === 'giggle' ? headY + 11 : headY + 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(0, headY + 3, 4, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();

    if (mood === 'hurt') {
      ctx.fillStyle = '#E63946';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, headY + 9.5, 4, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (mood === 'giggle') {
      ctx.fillStyle = '#FB7185';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, headY + 6.5, 5.5, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(-3, headY + 6, 3, 0, Math.PI);
      ctx.arc(3, headY + 6, 3, 0, Math.PI);
      ctx.stroke();
    }
  }

  // Bow tie for Owl, Scarf for others
  ctx.fillStyle = critter.scarfColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  if (critter.id === 'oliver') {
    ctx.beginPath();
    ctx.moveTo(0, headY + 21);
    ctx.lineTo(-12, headY + 16);
    ctx.lineTo(-12, headY + 26);
    ctx.closePath();
    ctx.moveTo(0, headY + 21);
    ctx.lineTo(12, headY + 16);
    ctx.lineTo(12, headY + 26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.roundRect(-20, headY + 17, 40, 10, 5);
    ctx.fill();
    ctx.stroke();
  }

  // Side arms reaching out to hold the basket
  const hw = basketWidth / 2;
  ctx.fillStyle = critter.furPrimary;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.ellipse(-hw + 4, 4, 14, 7.5, 0.35, 0, Math.PI * 2);
  ctx.ellipse(hw - 4, 4, 14, 7.5, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Woven picnic basket in front
  ctx.fillStyle = '#D4A373';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(-hw, -2);
  ctx.lineTo(hw, -2);
  ctx.lineTo(hw * 0.82, 26);
  ctx.lineTo(-hw * 0.82, 26);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Basket weave stripes
  ctx.strokeStyle = '#9C6644';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-hw * 0.92, 8);
  ctx.lineTo(hw * 0.92, 8);
  ctx.moveTo(-hw * 0.86, 17);
  ctx.lineTo(hw * 0.86, 17);
  ctx.stroke();

  // Basket rim
  ctx.fillStyle = '#E6CCB2';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.roundRect(-hw - 4, -8, basketWidth + 8, 11, 5);
  ctx.fill();
  ctx.stroke();

  // Cute paws gripping the rim tightly
  ctx.fillStyle = critter.furPrimary;
  ctx.beginPath();
  ctx.ellipse(-hw + 12, -3, 7.5, 5.5, 0, 0, Math.PI * 2);
  ctx.ellipse(hw - 12, -3, 7.5, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

export function drawParticles(ctx: CanvasRenderingContext2D, particles: Particle[]) {
  for (const p of particles) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;
    ctx.translate(p.x, p.y);
    if (p.shape === 'star') {
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const outer = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const inner = outer + Math.PI / 5;
        ctx.lineTo(Math.cos(outer) * p.size, Math.sin(outer) * p.size);
        ctx.lineTo(Math.cos(inner) * (p.size * 0.45), Math.sin(inner) * (p.size * 0.45));
      }
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

export function drawFloatingTexts(ctx: CanvasRenderingContext2D, texts: FloatingText[]) {
  for (const ft of texts) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, ft.alpha);
    ctx.translate(ft.x, ft.y);
    ctx.scale(ft.scale, ft.scale);
    ctx.font = '700 20px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#FFFDF7';
    ctx.strokeText(ft.text, 0, 0);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, 0, 0);
    ctx.restore();
  }
}

export function drawWindStreaks(
  ctx: CanvasRenderingContext2D,
  windDir: -1 | 0 | 1,
  timeSec: number,
  width: number,
  height: number,
) {
  if (windDir === 0) return;

  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';

  for (let i = 0; i < 7; i++) {
    const laneY = 55 + ((i * 73) % (height - 150));
    const speed = 420 + (i % 3) * 90;
    const rawX = (timeSec * speed + i * 160) % (width + 180);
    const x = windDir === 1 ? rawX - 90 : width + 90 - rawX;
    const len = 48 + (i % 3) * 22;

    ctx.beginPath();
    ctx.moveTo(x, laneY);
    ctx.quadraticCurveTo(x + (len * windDir) / 2, laneY - 6, x + len * windDir, laneY);
    ctx.stroke();
  }

  ctx.restore();
}

