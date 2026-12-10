import { activityPeriod } from "./neural-paths";

export type ScreenPoint = { screenX: number; screenY: number };
export type ScreenPath = {
  points: ScreenPoint[];
  delay: number;
  duration: number;
  depth: number;
};

const signals = {
  dark: {
    fiber: "#ffce7b",
    underglow: "#914218",
    copper: "#ff9738",
    filament: "#ffe6ad",
    core: "#fff8dc",
    pulseHaloOpacity: 0.34,
    pulseCoreRadius: 2.3,
    pulseRimWidth: 1,
  },
  light: {
    fiber: "#833610",
    underglow: "#f59839",
    copper: "#8f3614",
    filament: "#ee9c2f",
    core: "#fff8dd",
    pulseHaloOpacity: 0.41,
    pulseCoreRadius: 2.55,
    pulseRimWidth: 1.12,
  },
};

function pointAt(points: ScreenPoint[], index: number): ScreenPoint {
  const lower = Math.min(Math.floor(index), points.length - 2);
  const fraction = index - lower;
  const a = points[lower];
  const b = points[lower + 1];
  return {
    screenX: a.screenX + (b.screenX - a.screenX) * fraction,
    screenY: a.screenY + (b.screenY - a.screenY) * fraction,
  };
}

// Fractional endpoints keep the signal flowing between sampled particles.
function trace(
  ctx: CanvasRenderingContext2D,
  points: ScreenPoint[],
  start: number,
  end: number,
) {
  const a = pointAt(points, start);
  const b = pointAt(points, end);
  ctx.beginPath();
  ctx.moveTo(a.screenX, a.screenY);
  for (let i = Math.floor(start) + 1; i < end; i++) {
    ctx.lineTo(points[i].screenX, points[i].screenY);
  }
  ctx.lineTo(b.screenX, b.screenY);
  ctx.stroke();
}

function traceSpark(
  ctx: CanvasRenderingContext2D,
  head: ScreenPoint,
  behind: ScreenPoint,
  radius: number,
) {
  const dx = head.screenX - behind.screenX;
  const dy = head.screenY - behind.screenY;
  const length = Math.hypot(dx, dy);
  if (length < 0.01) return false;
  const x = (dx * radius) / length;
  const y = (dy * radius) / length;
  const tipX = head.screenX + 0.7 * x + 0.72 * y;
  const tipY = head.screenY + 0.7 * y - 0.72 * x;
  ctx.beginPath();
  ctx.moveTo(head.screenX, head.screenY);
  ctx.lineTo(
    head.screenX + 0.09 * x + 0.47 * y,
    head.screenY + 0.09 * y - 0.47 * x,
  );
  ctx.lineTo(
    head.screenX + 0.42 * x + 0.39 * y,
    head.screenY + 0.42 * y - 0.39 * x,
  );
  ctx.lineTo(tipX, tipY);
  ctx.lineTo(tipX + 0.34 * x + 0.05 * y, tipY + 0.34 * y - 0.05 * x);
  ctx.moveTo(tipX, tipY);
  ctx.lineTo(tipX - 0.14 * x + 0.32 * y, tipY - 0.14 * y - 0.32 * x);
  return true;
}

function drawNodePulse(
  ctx: CanvasRenderingContext2D,
  points: ScreenPoint[],
  travel: number,
  strength: number,
  scale: number,
  detailed: boolean,
  colors: (typeof signals)[keyof typeof signals],
) {
  const last = points.length - 1;
  const nodeCount = detailed ? 10 : 6;
  const current = travel * nodeCount;
  for (
    let node = Math.max(0, Math.floor(current) - 1);
    node <= Math.min(nodeCount, Math.ceil(current));
    node++
  ) {
    const distance = Math.abs(node - current);
    if (distance >= 1.1) continue;
    const point = pointAt(points, (last * node) / nodeCount);
    const intensity =
      (0.5 + 0.5 * Math.cos((Math.PI * distance) / 1.1)) * strength;
    ctx.globalAlpha = intensity * colors.pulseHaloOpacity;
    ctx.fillStyle = colors.filament;
    ctx.beginPath();
    ctx.arc(point.screenX, point.screenY, scale * 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = intensity;
    ctx.fillStyle = colors.core;
    ctx.strokeStyle = colors.copper;
    ctx.lineWidth = scale * colors.pulseRimWidth;
    ctx.beginPath();
    ctx.arc(
      point.screenX,
      point.screenY,
      scale * colors.pulseCoreRadius,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.stroke();
  }
}

export function drawNeuralLight(
  ctx: CanvasRenderingContext2D,
  paths: ScreenPath[],
  time: number,
  size: number,
  cohesion: number,
  dark: boolean,
  detailed: boolean,
) {
  if (cohesion <= 0.005 || size <= 0) return;
  const colors = dark ? signals.dark : signals.light;
  const scale = Math.min(1.35, Math.max(0.7, size / 470));
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (const path of paths) {
    const last = path.points.length - 1;
    if (last < 1) continue;
    ctx.strokeStyle = colors.underglow;
    ctx.lineWidth = scale * (2.4 + path.depth * 1.3);
    ctx.globalAlpha = cohesion * (dark ? 0.12 : 0.13);
    trace(ctx, path.points, 0, last);
    ctx.strokeStyle = colors.fiber;
    ctx.lineWidth = scale * (0.8 + path.depth * 0.75);
    const fiberOpacity = dark
      ? 0.21 + path.depth * 0.2
      : detailed
        ? 0.22 + path.depth * 0.24
        : 0.2 + path.depth * 0.21;
    ctx.globalAlpha = cohesion * fiberOpacity;
    trace(ctx, path.points, 0, last);
    const terminal = path.points[last];
    ctx.beginPath();
    ctx.arc(
      terminal.screenX,
      terminal.screenY,
      scale * (1.6 + path.depth),
      0,
      Math.PI * 2,
    );
    ctx.fillStyle = colors.core;
    ctx.fill();
    ctx.lineWidth = scale;
    ctx.stroke();
  }

  for (let i = 0; i < paths.length; i++) {
    const { points, delay, duration, depth } = paths[i];
    const last = points.length - 1;
    const travel =
      ((time - delay + activityPeriod) % activityPeriod) / duration;
    if (last < 1 || travel >= 1.21) continue;
    const envelope = Math.min(1, travel / 0.095, (1.21 - travel) / 0.21);
    const intensity = cohesion * envelope * (0.67 + 0.33 * depth);
    if (!dark && detailed && intensity > 0.08) {
      const pulse = pointAt(points, Math.min(1, travel) * last);
      const radius = scale * (17 + depth * 9);
      const halo = ctx.createRadialGradient(
        pulse.screenX,
        pulse.screenY,
        0,
        pulse.screenX,
        pulse.screenY,
        radius,
      );
      halo.addColorStop(0, "rgb(255 178 65 / 42%)");
      halo.addColorStop(0.42, "rgb(255 157 38 / 24%)");
      halo.addColorStop(1, "rgb(255 157 38 / 0%)");
      ctx.globalAlpha = intensity;
      ctx.fillStyle = halo;
      ctx.fillRect(
        pulse.screenX - radius,
        pulse.screenY - radius,
        radius * 2,
        radius * 2,
      );
    }
    drawNodePulse(ctx, points, travel, intensity, scale, detailed, colors);

    const arcPhase = (travel - 0.49) / 0.21;
    if ((i === 1 || (detailed && i === 6)) && arcPhase > 0 && arcPhase < 1) {
      const headIndex = travel * last;
      const traced = traceSpark(
        ctx,
        pointAt(points, headIndex),
        pointAt(points, headIndex - 1),
        scale * (detailed ? 17 : 9),
      );
      if (!traced) continue;
      const sparkIntensity = intensity * Math.sin(Math.PI * arcPhase) ** 2;
      ctx.globalAlpha = sparkIntensity;
      ctx.strokeStyle = dark ? colors.core : colors.copper;
      ctx.lineWidth = scale * (dark ? 1.35 : 1.85);
      ctx.stroke();
      if (detailed && !dark) {
        ctx.globalAlpha = sparkIntensity * 0.92;
        ctx.strokeStyle = colors.core;
        ctx.lineWidth = scale * 0.7;
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

const pointerWaveTheme = {
  dark: { duration: 760, reach: 106 },
  light: { duration: 920, reach: 156 },
};

export type PointerLight = {
  x: number;
  y: number;
  opacity: number;
  waves: { origin: ScreenPoint; age: number }[];
  spark: {
    path: ScreenPath;
    index: number;
    age: number;
    x: number;
    y: number;
  } | null;
};

function drawPointerWaves(
  ctx: CanvasRenderingContext2D,
  paths: ScreenPath[],
  waves: PointerLight["waves"],
  cohesion: number,
  dark: boolean,
) {
  const { duration, reach } = dark
    ? pointerWaveTheme.dark
    : pointerWaveTheme.light;
  for (const wave of waves) {
    const progress = wave.age / duration;
    const front = Math.min(1, progress / 0.84) * reach;
    const fade = Math.max(0, (progress - 0.24) / 0.76);
    const envelope =
      Math.min(progress * 8, 1) * (1 - fade * fade * (3 - 2 * fade));
    for (const path of paths) {
      for (let i = 1; i < path.points.length; i += 4) {
        const point = path.points[i];
        const distance = Math.hypot(
          point.screenX - wave.origin.screenX,
          point.screenY - wave.origin.screenY,
        );
        const band = 1 - Math.abs(distance - front) / 20;
        if (band <= 0 || distance < 12 || distance >= reach) continue;
        const falloff = 1 - (distance / reach) * 0.38;
        const intensity =
          band ** 2 * envelope * cohesion * falloff * (dark ? 0.54 : 0.78);
        ctx.globalAlpha = intensity * 0.55;
        ctx.fillStyle = dark ? "#ffac59" : "#e99a32";
        ctx.beginPath();
        ctx.arc(point.screenX, point.screenY, 2 + band * 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = intensity;
        ctx.fillStyle = dark ? "#fff2ce" : "#ffe5a8";
        ctx.beginPath();
        ctx.arc(
          point.screenX,
          point.screenY,
          1.15 + band * 0.6,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
    }
  }
}

export function drawPointerLight(
  ctx: CanvasRenderingContext2D,
  paths: ScreenPath[],
  pointer: PointerLight,
  elapsed: number,
  cohesion: number,
  dark: boolean,
  active: boolean,
) {
  const colors = dark ? signals.dark : signals.light;
  const radius = 52;
  let nearest: { path: ScreenPath; index: number } | null = null;
  let nearestDistance = 26 ** 2;
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const path of pointer.opacity >= 0.02 ? paths : []) {
    let distance = radius ** 2;
    let index = 0;
    for (let i = 0; i < path.points.length; i++) {
      const point = path.points[i];
      const squared =
        (point.screenX - pointer.x) ** 2 + (point.screenY - pointer.y) ** 2;
      if (squared >= distance) continue;
      distance = squared;
      index = i;
    }
    if (distance >= radius ** 2) continue;
    const strength =
      (1 - Math.sqrt(distance) / radius) ** 2 * pointer.opacity * cohesion;
    const end = path.points.length - 1;
    ctx.strokeStyle = colors.copper;
    ctx.globalAlpha = strength * 0.38;
    ctx.lineWidth = 4;
    trace(ctx, path.points, Math.max(0, index - 5), Math.min(end, index + 5));
    ctx.strokeStyle = dark ? colors.core : colors.filament;
    ctx.globalAlpha = strength * 0.75;
    ctx.lineWidth = 1.4;
    trace(ctx, path.points, Math.max(0, index - 3), Math.min(end, index + 3));
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearest = { path, index };
    }
  }

  for (const wave of pointer.waves) wave.age += elapsed;
  const waveDuration = dark
    ? pointerWaveTheme.dark.duration
    : pointerWaveTheme.light.duration;
  if (pointer.waves[0]?.age >= waveDuration) pointer.waves.shift();
  if (pointer.spark) pointer.spark.age += elapsed;
  const last = pointer.spark;
  if (
    active &&
    elapsed > 0 &&
    nearest &&
    (!last ||
      (last.age >= 340 &&
        Math.hypot(pointer.x - last.x, pointer.y - last.y) >= 28))
  ) {
    pointer.spark = { ...nearest, age: 0, x: pointer.x, y: pointer.y };
    if (pointer.waves.length < 2) {
      pointer.waves.push({
        origin: nearest.path.points[nearest.index],
        age: 0,
      });
    }
  }
  drawPointerWaves(ctx, paths, pointer.waves, cohesion, dark);
  const spark = pointer.spark;
  const duration = 235;
  if (spark && spark.age < duration) {
    const head = spark.path.points[spark.index];
    const behind = spark.path.points[spark.index === 0 ? 1 : spark.index - 1];
    if (traceSpark(ctx, head, behind, 9)) {
      ctx.globalAlpha =
        Math.sin(Math.PI * (spark.age / duration)) ** 2 * cohesion * 0.78;
      ctx.strokeStyle = dark ? colors.core : colors.copper;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
  }
  ctx.restore();
}
