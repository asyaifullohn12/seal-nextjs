export const activityPeriod = 12800;

type Point = { x: number; y: number };
type Knot = readonly [number, number];

export type NeuralPath = {
  points: Point[];
  delay: number;
  duration: number;
  depth: number;
};

type Tract = {
  knots: readonly Knot[];
  delay: number;
  duration: number;
  depth: number;
  mobile?: readonly [delay: number, duration: number];
};

// Landmarks in percentages of the square source artwork. Reused knots are
// synapses where an arriving pulse can hand off to another fold.
const temporalPole: Knot = [25, 61];
const upperRelay: Knot = [60.6, 38.3];
const posteriorRelay: Knot = [87.7, 52.5];
const cerebellarRelay: Knot = [59.7, 74.1];
const tracts: Tract[] = [
  {
    knots: [[7, 48.6], [9.2, 53.2], [15.5, 55.4], [20.2, 57.3], temporalPole],
    delay: 0,
    duration: 1550,
    depth: 0.72,
  },
  {
    knots: [
      temporalPole,
      [28.7, 56.6],
      [35.2, 51.7],
      [41.8, 48.8],
      [50.1, 46],
      [55, 40.9],
      upperRelay,
    ],
    delay: 1550,
    duration: 2300,
    depth: 1,
    mobile: [0, 3330],
  },
  {
    knots: [
      upperRelay,
      [66.9, 39.4],
      [72, 40.8],
      [77.7, 40.6],
      [82.2, 42.5],
      [85.2, 46.5],
      posteriorRelay,
    ],
    delay: 3850,
    duration: 2150,
    depth: 0.88,
    mobile: [3330, 2540],
  },
  {
    knots: [
      posteriorRelay,
      [83.8, 55],
      [80.7, 58.2],
      [74.2, 59.4],
      [68.8, 63.8],
      [63.6, 66.4],
      [60.6, 70.5],
      cerebellarRelay,
    ],
    delay: 6000,
    duration: 2890,
    depth: 0.81,
    mobile: [5870, 3460],
  },
  {
    knots: [
      cerebellarRelay,
      [65.6, 72.1],
      [73.9, 70.5],
      [79.5, 71],
      [82, 73.2],
      [78.2, 74.7],
      [71.4, 74.5],
    ],
    delay: 8890,
    duration: 2190,
    depth: 0.83,
    mobile: [9330, 3220],
  },
  {
    knots: [
      temporalPole,
      [25.8, 55.6],
      [30, 50.1],
      [35.5, 46],
      [37.7, 40.4],
      [36.9, 35.8],
      [38.6, 31.8],
      [43.5, 27.3],
      [46.8, 20.5],
      [50.9, 15.8],
    ],
    delay: 1690,
    duration: 3350,
    depth: 0.75,
  },
  {
    knots: [
      upperRelay,
      [56.1, 39.1],
      [52.7, 37.2],
      [53.5, 32.3],
      [57.6, 27.8],
      [63.2, 26],
      [67.3, 23.1],
      [69.3, 19.9],
    ],
    delay: 4150,
    duration: 2770,
    depth: 0.9,
  },
  {
    knots: [
      posteriorRelay,
      [90.6, 54.6],
      [92.1, 59],
      [90.8, 63.8],
      [87.2, 67.8],
    ],
    delay: 6280,
    duration: 1720,
    depth: 0.58,
  },
  {
    knots: [cerebellarRelay, [61.6, 77], [68, 79.6], [74, 79.9], [78.7, 78.4]],
    delay: 9320,
    duration: 2130,
    depth: 0.69,
  },
  {
    knots: [
      cerebellarRelay,
      [56.5, 73],
      [54.4, 68.4],
      [49.9, 66.2],
      [44.5, 67.3],
      [39.3, 68.2],
      [33.8, 68],
      [28.3, 69.5],
    ],
    delay: 10000,
    duration: 2710,
    depth: 0.73,
  },
  {
    knots: [
      [37.7, 40.4],
      [31, 38.5],
      [25.1, 39.5],
      [19.5, 42.8],
      [14.9, 46.8],
    ],
    delay: 2910,
    duration: 2110,
    depth: 0.58,
  },
  {
    knots: [
      upperRelay,
      [62.3, 45.6],
      [58.5, 50.3],
      [50.3, 54.4],
      [44.5, 61.1],
      [37.5, 62.3],
    ],
    delay: 4340,
    duration: 2650,
    depth: 0.65,
  },
];

function sampleCurve(knots: readonly Knot[], count: number): Point[] {
  const curve = [{ x: knots[0][0], y: knots[0][1], distance: 0 }];
  for (let i = 0; i < knots.length - 1; i += 1) {
    const a = knots[Math.max(0, i - 1)];
    const b = knots[i];
    const c = knots[i + 1];
    const d = knots[Math.min(knots.length - 1, i + 2)];
    // Cubic Hermite tangents follow adjacent knots through each cortical fold.
    for (let step = 1; step <= 12; step += 1) {
      const t = step / 12;
      const u = 1 - t;
      const from = u * u * (1 + 2 * t);
      const to = t * t * (3 - 2 * t);
      const tangentIn = 0.5 * t * u * u;
      const tangentOut = -0.5 * t * t * u;
      const x =
        from * b[0] +
        to * c[0] +
        tangentIn * (c[0] - a[0]) +
        tangentOut * (d[0] - b[0]);
      const y =
        from * b[1] +
        to * c[1] +
        tangentIn * (c[1] - a[1]) +
        tangentOut * (d[1] - b[1]);
      const prev = curve[curve.length - 1];
      curve.push({
        x,
        y,
        distance: prev.distance + Math.hypot(x - prev.x, y - prev.y),
      });
    }
  }

  const length = curve[curve.length - 1].distance;
  let cursor = 1;
  return Array.from({ length: count }, (_, index) => {
    const target = (length * index) / (count - 1);
    while (cursor < curve.length - 1 && curve[cursor].distance < target)
      cursor++;
    const before = curve[cursor - 1];
    const after = curve[cursor];
    const fraction =
      (target - before.distance) / (after.distance - before.distance);
    return {
      x: (before.x + (after.x - before.x) * fraction) / 100 - 0.5,
      y: (before.y + (after.y - before.y) * fraction) / 100 - 0.5,
    };
  });
}

export function buildNeuralPaths(detailed: boolean): NeuralPath[] {
  return tracts
    .filter((tract) => detailed || tract.mobile)
    .map((tract) => {
      const [delay, duration] = (!detailed && tract.mobile) || [
        tract.delay,
        tract.duration,
      ];
      return {
        points: sampleCurve(tract.knots, detailed ? 53 : 31),
        delay,
        duration,
        depth: tract.depth,
      };
    });
}
