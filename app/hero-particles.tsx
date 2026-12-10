"use client";

import { useEffect, useRef } from "react";
import { activityPeriod, buildNeuralPaths } from "./neural-paths";
import {
  drawNeuralLight,
  drawPointerLight,
  type PointerLight,
} from "./neural-light";

const detailedMotion =
  "(min-width: 981px) and (hover: hover) and (pointer: fine)";
const gatherDuration = 1350;
const breathPeriod = activityPeriod / 2;
const sampleSize = 220;
const colorPalettes = {
  light: [
    "#784025",
    "#914921",
    "#aa5624",
    "#c26428",
    "#d6762d",
    "#e38a37",
    "#ec9e45",
    "#f6b95d",
  ],
  dark: ["#983b11", "#c05212", "#df6615", "#f68222", "#ffab41", "#ffd181"],
};

const lightDotScale = [1.14, 1.2, 1.28, 1.34, 1.39, 1.4, 1.36, 1.28];

type Particle = {
  x: number;
  y: number;
  scatterX: number;
  scatterY: number;
  cloudX: number;
  cloudY: number;
  offsetX: number;
  offsetY: number;
  edgeDrift: number;
  edgeCos: number;
  edgeSin: number;
  flowCos: number;
  flowSin: number;
  screenX: number;
  screenY: number;
  size: number;
  lightSize: number;
  occlusion: number;
  relief: number;
};

const foldSampleOffsets = [-sampleSize * 2, -2, 2, sampleSize * 2];

function clampUnit(value: number) {
  return Math.max(0, Math.min(1, value));
}

function artworkTone(data: Uint8ClampedArray, channel: number) {
  const luminance = (index: number) =>
    data[index] * 0.213 + data[index + 1] * 0.715;
  let sum = luminance(channel) * 2;
  let weight = 2;
  // Average nearby tones so the folds read clearly through the fine texture.
  for (const offset of foldSampleOffsets) {
    const index = channel + offset * 4;
    if (data[index + 3] >= 110) {
      sum += luminance(index);
      weight++;
    }
  }
  return sum / weight;
}

function sampleArtwork(image: HTMLImageElement, budget: number) {
  const sample = document.createElement("canvas");
  sample.width = sample.height = sampleSize;
  const context = sample.getContext("2d");
  const groups = {
    light: colorPalettes.light.map((): Particle[] => []),
    dark: colorPalettes.dark.map((): Particle[] => []),
  };
  const recessedParticles: Particle[] = [];
  if (!context) return { ...groups, recessedParticles, mask: null };

  const fit = sampleSize / Math.max(image.naturalWidth, image.naturalHeight);
  const width = image.naturalWidth * fit;
  const height = image.naturalHeight * fit;
  context.drawImage(
    image,
    (sampleSize - width) / 2,
    (sampleSize - height) / 2,
    width,
    height,
  );
  const { data } = context.getImageData(0, 0, sampleSize, sampleSize);
  let opaquePixels = 0;
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] >= 110) opaquePixels += 1;
  }
  const step = Math.max(2, Math.sqrt(opaquePixels / budget));

  // Keep the contours and tones of the artwork with a bounded dot density.
  for (let y = step / 2; y < sampleSize; y += step) {
    const row = Math.floor(y) * sampleSize * 4;
    let leftEdge = 0;
    while (leftEdge < sampleSize && data[row + leftEdge * 4 + 3] < 110)
      leftEdge += 1;
    if (leftEdge === sampleSize) continue;

    let rightEdge = sampleSize - 1;
    while (data[row + rightEdge * 4 + 3] < 110) rightEdge -= 1;

    for (let x = step / 2; x < sampleSize; x += step) {
      const column = Math.floor(x);
      const channel = row + column * 4;
      if (data[channel + 3] < 110) continue;

      const tone = artworkTone(data, channel);
      const brightness = Math.max(0, Math.min(1, (tone - 22) / 170));
      const darkShade = Math.min(
        groups.dark.length - 1,
        Math.floor(brightness * groups.dark.length),
      );
      const diagonal = 3 * (sampleSize + 1) * 4;
      const upperLeft =
        data[channel - diagonal + 3] >= 110
          ? artworkTone(data, channel - diagonal)
          : tone;
      const lowerRight =
        data[channel + diagonal + 3] >= 110
          ? artworkTone(data, channel + diagonal)
          : tone;
      const slope = Math.max(
        -0.08,
        Math.min(0.08, (lowerRight - upperLeft) / 600),
      );
      const surroundingTone = (upperLeft + lowerRight) / 2;
      const recess = clampUnit((surroundingTone - tone) / 55);
      const relief = brightness - recess * 0.55;

      // Row-normalized lighting rolls off around the surface and across the underside.
      const crossSection =
        (column - leftEdge) / Math.max(1, rightEdge - leftEdge);
      const surfaceLight = Math.sin(Math.PI * crossSection) ** 0.65;
      const vertical = y / sampleSize;
      const illumination =
        0.17 * surfaceLight + 0.1 * (0.5 - crossSection) - 0.19 * vertical;
      const lightTone = clampUnit(
        0.16 + brightness * 0.74 + illumination + slope - recess * 0.095,
      );
      const lightShade = Math.min(
        groups.light.length - 1,
        Math.floor(lightTone * groups.light.length),
      );
      const occlusion =
        clampUnit((0.52 - brightness + recess * 0.18) / 0.42) *
        clampUnit((surfaceLight - 0.3) / 0.55);
      const origin = Math.random() * Math.PI * 2;
      const scatter = 0.055 + Math.random() * 0.145;
      const homeX = (x + Math.random() * 1.5 - 0.75) / sampleSize - 0.5;
      const homeY = (y + Math.random() * 1.5 - 0.75) / sampleSize - 0.5;
      const leftDistance = column - leftEdge;
      const rightDistance = rightEdge - column;
      const side = leftDistance < rightDistance ? -1 : 1;
      const edgeDistance = Math.min(leftDistance, rightDistance);
      // Give only a few dots the longer path so the contour stays readable.
      const edgeRoll = Math.random();
      const travel = edgeRoll < 0.13 ? 2.35 : 1;
      const edgeDrift =
        edgeDistance < 9 && edgeRoll < 0.55
          ? side * (1 - edgeDistance / 9) ** 2 * travel
          : 0;
      const edgePhase =
        (y / sampleSize) * Math.PI * 4 + side * 0.9 + Math.random() * 0.8;
      const flowPhase =
        homeX * 5.8 +
        homeY * 2.3 +
        Math.sin(homeY * 7 + homeX * 3) * 0.7 +
        origin * 0.11;
      const size = 0.34 + brightness * 0.66 + Math.random() * 0.2;
      const particle: Particle = {
        x: homeX,
        y: homeY,
        scatterX: Math.cos(origin) * scatter,
        scatterY: Math.sin(origin) * scatter,
        cloudX: 0.5 + homeX * 0.32 + (Math.random() - 0.5) * 0.64,
        cloudY: 0.55 + homeY * 0.22 + (Math.random() - 0.5) * 0.65,
        offsetX: 0,
        offsetY: 0,
        edgeDrift,
        edgeCos: Math.cos(edgePhase),
        edgeSin: Math.sin(edgePhase),
        flowCos: Math.cos(flowPhase),
        flowSin: Math.sin(flowPhase),
        screenX: 0,
        screenY: 0,
        size,
        lightSize: Math.max(0.42, size * (0.94 + 0.12 * surfaceLight)),
        occlusion,
        relief,
      };
      groups.dark[darkShade].push(particle);
      groups.light[lightShade].push(particle);
      if (occlusion > 0.24) recessedParticles.push(particle);
    }
  }
  return { ...groups, recessedParticles, mask: data };
}

function attachNetwork(groups: Particle[][], detailed: boolean) {
  const particles = groups.flat();
  const tracts = buildNeuralPaths(detailed);
  const paths = tracts.map((tract) => ({
    ...tract,
    points: tract.points.map((point) => {
      // Bind once in artwork space so the light follows the dots under the cursor.
      let anchor = particles[0];
      let closest = Infinity;
      for (const candidate of particles) {
        const dx = candidate.x - point.x;
        const dy = candidate.y - point.y;
        const distance = dx * dx + dy * dy;
        if (distance < closest) {
          closest = distance;
          anchor = candidate;
        }
      }
      return {
        anchor,
        dx: point.x - anchor.x,
        dy: point.y - anchor.y,
        screenX: 0,
        screenY: 0,
      };
    }),
  }));

  // Each relay lights the nearby tissue when its outgoing signal starts.
  const waveDots = particles
    .filter((_, i) => i % 3 === 0)
    .map((particle) => {
      let distance = Infinity;
      let delay = 0;
      for (const tract of tracts) {
        const relay = tract.points[0];
        const dx = relay.x - particle.x;
        const dy = relay.y - particle.y;
        const squared = dx * dx + dy * dy;
        if (squared < distance) {
          distance = squared;
          delay = tract.delay;
        }
      }
      const radius = Math.sqrt(distance);
      return {
        particle,
        arrival: (delay + radius * 7300) % activityPeriod,
        lightArrival: (delay + radius * 5650) % activityPeriod,
        strength: Math.max(0, 1 - radius / 0.44),
        lightStrength: Math.max(0, 1 - radius / 0.55),
      };
    });
  return { paths, waveDots };
}

export default function HeroParticles({
  paused = false,
}: {
  paused?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const syncPlaybackRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    pausedRef.current = paused;
    syncPlaybackRef.current?.();
  }, [paused]);

  useEffect(() => {
    const element = canvasRef.current;
    const container = element?.parentElement;
    const image = container?.querySelector<HTMLImageElement>(".hero-art-image");
    const hero = container?.closest<HTMLElement>(".home-hero");
    if (
      !element ||
      !container ||
      !image ||
      !hero ||
      typeof IntersectionObserver !== "function" ||
      typeof ResizeObserver !== "function"
    )
      return;

    const ctx = element.getContext("2d");
    if (!ctx) return;

    const canvas = element;
    const stage = container;
    const source = image;
    const heroSection = hero;
    const heroFlow = heroSection.closest(".home-hero-stage") ?? heroSection;
    const context = ctx;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const desktop = window.matchMedia(detailedMotion);
    const theme = document.documentElement;
    const pointer = { x: 0, y: 0, active: false };
    const pointerLight: PointerLight = {
      x: 0,
      y: 0,
      opacity: 0,
      spark: null,
      waves: [],
    };
    let visible = false;
    let disposed = false;
    let loading = false;
    let unavailable = false;
    let groups: Particle[][] = [];
    let lightGroups: Particle[][] = [];
    let recessedParticles: Particle[] = [];
    let artworkMask: Uint8ClampedArray | null = null;
    const parallax = { x: 0, y: 0 };
    let network: ReturnType<typeof attachNetwork> | undefined;
    let detailed = false;
    let width = 0;
    let height = 0;
    let scale = 0;
    let frame = 0;
    let priorTime = 0;
    let idleTime = 0;
    let gatheredFor = 0;
    let scatterStart = 0;
    let scatterDistance = 1;
    let dispersion = 0;

    function isPlaying() {
      return (
        !disposed &&
        !unavailable &&
        motion.matches &&
        visible &&
        !document.hidden &&
        !pausedRef.current
      );
    }

    function stopFrame() {
      cancelAnimationFrame(frame);
      frame = 0;
      priorTime = 0;
    }

    function draw(elapsed: number) {
      context.clearRect(0, 0, width, height);
      const size = Math.min(width, height) * 1.02;
      const progress = gatheredFor / gatherDuration;
      const spread = (1 - progress) ** 3 * (1 - dispersion) * size;
      const phase = (idleTime / breathPeriod) * Math.PI * 2;
      const assembled = progress ** 3 * (1 - dispersion);
      const edgeAmplitude =
        Math.min(size * 0.018, detailed ? 10 : 2.4) * assembled;
      const phaseCos = Math.cos(phase);
      const phaseSin = Math.sin(phase);
      const breath = ((1 - phaseCos) / 2) * assembled;
      const breathingSize = size * (1 + breath * (detailed ? 0.016 : 0.01));
      const floatY = phaseSin * assembled * size * 0.0035;
      const drift = Math.min(size * 0.005, detailed ? 2.7 : 1.05) * assembled;
      const cursorRadius = Math.min(105, size * 0.24);
      const cursorRadiusSquared = cursorRadius * cursorRadius;
      const follow = 1 - Math.exp(-elapsed / 75);
      const dark = theme.dataset.theme === "dark";
      const palette = dark ? colorPalettes.dark : colorPalettes.light;
      const reliefOffset = !dark && detailed ? size * 0.014 * assembled : 0;
      const activeGroups = dark ? groups : lightGroups;
      const dotScale = (size * (detailed ? 1.85 : 3.15)) / sampleSize;
      const artBounds =
        detailed && pointer.active ? stage.getBoundingClientRect() : null;
      if (artBounds) {
        pointerLight.x = pointer.x - artBounds.left;
        pointerLight.y = pointer.y - artBounds.top;
      }
      pointerLight.opacity +=
        ((artBounds ? 1 : 0) - pointerLight.opacity) * follow;
      if (!artBounds && pointerLight.opacity < 0.02) pointerLight.spark = null;
      let parallaxX = 0;
      let parallaxY = 0;
      if (artBounds && artworkMask) {
        const x = (pointerLight.x - width / 2) / breathingSize;
        const y = (pointerLight.y - height / 2 - floatY) / breathingSize;
        const column = Math.floor((x + 0.5) * sampleSize);
        const row = Math.floor((y + 0.5) * sampleSize);
        if (
          column >= 0 &&
          column < sampleSize &&
          row >= 0 &&
          row < sampleSize
        ) {
          const opacity =
            artworkMask[(row * sampleSize + column) * 4 + 3] / 255;
          const strength = opacity * assembled * (dark ? 0.58 : 1);
          parallaxX = x * (dark ? 17 : 22) * strength;
          parallaxY = y * (dark ? 12 : 15) * strength;
        }
      }
      const returning = parallaxX === 0 && parallaxY === 0;
      const parallaxTime = !dark && returning ? 205 : 145;
      const easeParallax = 1 - Math.exp(-elapsed / parallaxTime);
      parallax.x += (parallaxX - parallax.x) * easeParallax;
      parallax.y += (parallaxY - parallax.y) * easeParallax;
      const parallaxSettling =
        Math.abs(parallaxX - parallax.x) + Math.abs(parallaxY - parallax.y) >
        0.025;
      const tilting =
        detailed &&
        !dark &&
        Math.abs(parallax.x) + Math.abs(parallax.y) > 0.025;
      const yaw = tilting ? parallax.x * 0.0058 : 0;
      const pitch = tilting ? -parallax.y * 0.0077 : 0;
      const yawSin = Math.sin(yaw);
      const yawCos = Math.cos(yaw);
      const pitchSin = Math.sin(pitch);
      const pitchCos = Math.cos(pitch);
      const focalLength = size * 2.25;
      let moving = parallaxSettling;
      const cohesion = progress ** 4 * (1 - dispersion) ** 4;
      if (cohesion <= 0.015) pointerLight.waves.length = 0;
      context.globalAlpha = 1 - dispersion * 0.35;

      const rearLayerDepth = dark ? 0.2 : 0.14;
      for (let shade = 0; shade < activeGroups.length; shade += 1) {
        context.fillStyle = palette[shade];
        const shadeDotScale = dotScale * (dark ? 1 : lightDotScale[shade]);
        context.beginPath();

        for (const particle of activeGroups[shade]) {
          let surfaceX = particle.x * breathingSize;
          let surfaceY = particle.y * breathingSize;
          if (tilting) {
            // Project the sampled relief after a slight rotation around the brain's center.
            const surfaceZ = (particle.relief - 0.35) * size * 0.18;
            const yawDepth = surfaceZ * yawCos - surfaceX * yawSin;
            const rotatedDepth = surfaceY * pitchSin + yawDepth * pitchCos;
            const perspective =
              focalLength / (focalLength - rotatedDepth + surfaceZ);
            surfaceX = (surfaceX * yawCos + surfaceZ * yawSin) * perspective;
            surfaceY =
              (surfaceY * pitchCos - yawDepth * pitchSin) * perspective;
          }
          const homeX = width / 2 + surfaceX;
          const homeY = height / 2 + surfaceY;
          const x =
            homeX +
            (particle.cloudX * width - homeX) * dispersion +
            particle.scatterX * spread;
          const y =
            homeY +
            (particle.cloudY * height - homeY) * dispersion +
            particle.scatterY * spread;
          let targetX = 0;
          let targetY = 0;

          if (artBounds) {
            const dx = x + artBounds.left - pointer.x;
            const dy = y + artBounds.top - pointer.y;
            const squared = dx * dx + dy * dy;
            if (squared < cursorRadiusSquared && squared > 0.01) {
              const distance = Math.sqrt(squared);
              const force =
                ((1 - distance / cursorRadius) ** 1.7 * (dark ? 58 : 48)) /
                distance;
              targetX = dx * force;
              targetY = dy * force;
            }
          }

          particle.offsetX += (targetX - particle.offsetX) * follow;
          particle.offsetY += (targetY - particle.offsetY) * follow;
          moving ||=
            Math.abs(targetX - particle.offsetX) +
              Math.abs(targetY - particle.offsetY) >
            0.08;

          const flowX =
            phaseSin * particle.flowCos - phaseCos * particle.flowSin;
          const flowY =
            phaseCos * particle.flowCos + phaseSin * particle.flowSin;
          const depth = particle.size * particle.size;
          const dot =
            (dark ? particle.size : particle.lightSize) *
            shadeDotScale *
            (1 + assembled * flowY * 0.085);
          const elevation = reliefOffset * particle.relief;
          const layerDepth =
            rearLayerDepth +
            Math.max(0, particle.relief) * (1 - rearLayerDepth);
          let edgeX = 0;
          let edgeY = 0;
          if (particle.edgeDrift) {
            const offset = edgeAmplitude * particle.edgeDrift;
            const wave =
              phaseCos * particle.edgeCos - phaseSin * particle.edgeSin;
            const lift =
              phaseSin * particle.edgeCos + phaseCos * particle.edgeSin;
            edgeX = (offset * (1 + wave)) / 2;
            edgeY = Math.abs(offset) * lift * 0.3;
          }
          particle.screenX =
            x +
            particle.offsetX +
            edgeX +
            drift * depth * flowX +
            parallax.x * layerDepth -
            elevation * 0.46;
          particle.screenY =
            y +
            particle.offsetY +
            edgeY +
            drift * depth * flowY * 0.8 +
            floatY +
            parallax.y * layerDepth -
            elevation;
          const radius = dot / 2;
          context.moveTo(particle.screenX + radius, particle.screenY);
          context.arc(
            particle.screenX,
            particle.screenY,
            radius,
            0,
            Math.PI * 2,
          );
        }
        context.fill();

        if (
          detailed &&
          !dark &&
          shade >= palette.length - 2 &&
          cohesion > 0.05
        ) {
          context.globalAlpha =
            cohesion * (shade === palette.length - 1 ? 0.55 : 0.25);
          context.fillStyle = "#ffe1a2";
          context.beginPath();
          for (const particle of activeGroups[shade]) {
            const distanceFromLight =
              0.5 + particle.x * 0.34 + particle.y * 0.66;
            const highlightSize = 0.19 - 0.1 * distanceFromLight;
            const radius = particle.lightSize * shadeDotScale * highlightSize;
            const x = particle.screenX - radius * 0.65;
            const y = particle.screenY - radius * 0.65;
            context.moveTo(x + radius, y);
            context.arc(x, y, radius, 0, Math.PI * 2);
          }
          context.fill();
          context.globalAlpha = 1 - dispersion * 0.35;
        }
      }
      if (!dark && cohesion > 0.05) {
        // Recessed dots cast a softer second mark inside the folds.
        context.save();
        context.globalCompositeOperation = "destination-over";
        context.globalAlpha = cohesion * 0.27;
        context.fillStyle = "#98512e";
        context.beginPath();
        for (const particle of recessedParticles) {
          const radius = dotScale * (0.23 + particle.occlusion * 0.83);
          context.moveTo(particle.screenX + radius, particle.screenY);
          context.arc(particle.screenX, particle.screenY, radius, 0, Math.PI * 2);
        }
        context.fill();
        context.restore();
      }
      if (network && cohesion > 0.015) {
        context.fillStyle = dark ? "#ffdfaa" : "#ffc879";
        const waveDuration = dark ? 1200 : 1560;
        for (const dot of network.waveDots) {
          const { particle } = dot;
          const arrival = dark ? dot.arrival : dot.lightArrival;
          const strength = dark ? dot.strength : dot.lightStrength;
          const age = (idleTime - arrival + activityPeriod) % activityPeriod;
          if (age >= waveDuration || strength === 0) continue;
          const t = age / waveDuration;
          const flare = 4 * t * (1 - t);
          context.globalAlpha =
            flare * flare * strength * cohesion * (dark ? 0.84 : 0.83);
          const diameter =
            particle.size * dotScale * (1 + flare * (dark ? 0.4 : 0.54));
          context.beginPath();
          context.arc(
            particle.screenX,
            particle.screenY,
            diameter / 2,
            0,
            Math.PI * 2,
          );
          context.fill();
        }
        context.globalAlpha = 1;
        for (const path of network.paths) {
          for (const point of path.points) {
            point.screenX = point.anchor.screenX + point.dx * breathingSize;
            point.screenY = point.anchor.screenY + point.dy * breathingSize;
          }
        }
        drawNeuralLight(
          context,
          network.paths,
          idleTime,
          size,
          cohesion,
          dark,
          detailed,
        );
        if (
          detailed &&
          (pointerLight.opacity >= 0.02 || pointerLight.waves.length > 0)
        ) {
          drawPointerLight(
            context,
            network.paths,
            pointerLight,
            elapsed,
            cohesion,
            dark,
            pointer.active,
          );
        }
      }
      return moving;
    }

    function render(time: number) {
      frame = 0;
      if (!isPlaying() || !width || !height) return;
      const scrollProgress = Math.max(
        0,
        Math.min(1, (window.scrollY - scatterStart) / scatterDistance),
      );
      const target = scrollProgress * scrollProgress * (3 - 2 * scrollProgress);
      const scattering = Math.abs(target - dispersion) > 0.002;
      const gathering = gatheredFor < gatherDuration;
      if (
        !pointer.active &&
        !gathering &&
        !scattering &&
        priorTime &&
        time - priorTime < (detailed ? 30 : 40)
      ) {
        scheduleFrame();
        return;
      }

      const elapsed = priorTime ? Math.min(time - priorTime, 64) : 16.7;
      priorTime = time;
      gatheredFor = Math.min(gatherDuration, gatheredFor + elapsed);
      idleTime = (idleTime + elapsed) % activityPeriod;
      dispersion = scattering
        ? dispersion + (target - dispersion) * (1 - Math.exp(-elapsed / 75))
        : target;
      const settling = draw(elapsed);
      if (!canvas.dataset.ready) canvas.dataset.ready = "true";
      if (
        dispersion < 1 ||
        gatheredFor < gatherDuration ||
        settling ||
        scattering
      )
        scheduleFrame();
      else priorTime = 0;
    }

    function scheduleFrame() {
      if (!frame && groups.length && isPlaying()) {
        frame = requestAnimationFrame(render);
      }
    }

    function resize() {
      if (!motion.matches || !groups.length) return;
      const nextWidth = stage.clientWidth;
      const nextHeight = stage.clientHeight;
      const nextScale = Math.min(
        window.devicePixelRatio || 1,
        detailed ? 1.5 : 1.25,
      );
      const heroTop = heroFlow.getBoundingClientRect().top + window.scrollY;
      const artTop =
        heroTop +
        stage.getBoundingClientRect().top -
        heroSection.getBoundingClientRect().top;
      scatterStart = detailed
        ? Math.max(12, heroTop - Math.min(54, nextHeight * 0.12))
        : Math.max(20, artTop + nextHeight * 0.6 - window.innerHeight);
      scatterDistance = Math.max(120, Math.min(240, nextHeight * 0.5));
      if (
        !nextWidth ||
        !nextHeight ||
        (width === nextWidth && height === nextHeight && scale === nextScale)
      )
        return;

      width = nextWidth;
      height = nextHeight;
      scale = nextScale;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      if (canvas.dataset.ready) draw(0);
      scheduleFrame();
    }

    async function prepare() {
      if (loading) return;
      loading = true;
      try {
        await source.decode();
        if (!isPlaying()) return;
        const detailNow = desktop.matches;
        const samples = sampleArtwork(source, detailNow ? 5000 : 1250);
        if (!samples.dark.some((group) => group.length)) {
          unavailable = true;
          return;
        }
        gatheredFor = detailNow && !groups.length ? 0 : gatherDuration;
        detailed = detailNow;
        groups = samples.dark;
        lightGroups = samples.light;
        recessedParticles = samples.recessedParticles;
        artworkMask = samples.mask;
        pointerLight.spark = null;
        pointerLight.waves.length = 0;
        network = attachNetwork(groups, detailed);
        syncPlayback();
      } catch {
        unavailable = true;
        delete canvas.dataset.ready;
      } finally {
        loading = false;
      }
    }

    function syncPlayback() {
      if (!motion.matches) delete canvas.dataset.ready;
      if (!isPlaying()) {
        pointer.active = false;
        parallax.x = 0;
        parallax.y = 0;
        stopFrame();
        return;
      }

      if (!groups.length || detailed !== desktop.matches) {
        stopFrame();
        void prepare();
        return;
      }

      resize();
      scheduleFrame();
    }

    function onPointerMove(event: PointerEvent) {
      if (!detailed || event.pointerType === "touch" || !isPlaying()) return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      scheduleFrame();
    }

    function onPointerLeave() {
      pointer.active = false;
      scheduleFrame();
    }

    function onContextLost() {
      unavailable = true;
      delete canvas.dataset.ready;
      stopFrame();
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    const resizeObserver = new ResizeObserver(resize);
    const themeObserver = new MutationObserver(() => {
      if (!unavailable && canvas.dataset.ready) draw(0);
    });

    syncPlaybackRef.current = syncPlayback;
    intersection.observe(stage);
    resizeObserver.observe(stage);
    themeObserver.observe(theme, { attributeFilter: ["data-theme"] });
    motion.addEventListener("change", syncPlayback);
    desktop.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    window.addEventListener("scroll", scheduleFrame, { passive: true });
    stage.addEventListener("pointerenter", onPointerMove);
    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("contextlost", onContextLost);

    return () => {
      disposed = true;
      syncPlaybackRef.current = null;
      delete canvas.dataset.ready;
      stopFrame();
      intersection.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      motion.removeEventListener("change", syncPlayback);
      desktop.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      window.removeEventListener("scroll", scheduleFrame);
      stage.removeEventListener("pointerenter", onPointerMove);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("contextlost", onContextLost);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-particle-canvas"
      width={1}
      height={1}
      aria-hidden="true"
    />
  );
}
