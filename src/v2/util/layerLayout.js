import { clamp } from "./math";
import { SECTIONS, SECTION_IDS } from "./pages";

// Eight sheets for the sections, plus two between Projects and Skills that
// take turns to carry the open project.
export const PROJECT_A = 5;
export const PROJECT_B = 6;
export const SHEETS = [
  ...SECTION_IDS.slice(0, 5),
  "project-a",
  "project-b",
  ...SECTION_IDS.slice(5),
];
export const FLOORS = [0, 1, 2, 3, 4, 4.5, 4.5, 5, 6, 7];

export const isProjectSheet = (sheet) =>
  sheet === PROJECT_A || sheet === PROJECT_B;

export const sheetOfSection = (section) =>
  section < 5 ? section : section + 2;

// How much an open sheet leans. The closed stack leans more, see updateShape.
export const OPEN_TILT = -0.022;

// The height of a mascot drawing above its sheet, with a little air on top.
// The one on About has nothing on its head, the others may wear a cap.
const PLAIN_HEIGHT = 148;
const CAP_HEIGHT = 172;

// Space that always stays free below the last name of the closed stack
const BOTTOM_ROOM = 16;

// The highest a wave gets, when both waves of wave() meet
const highestWave = (floor) => 52 - floor * 2.5 + 17;

// Two waves per edge. layerShader.js draws the same ones.
export function wave(floor, u, time, tightness) {
  const k = (0.0036 + 0.0003 * floor) * tightness;
  return (
    (52 - floor * 2.5) * Math.sin(u * k + floor * 0.2 + time * 0.16) +
    17 * Math.sin(u * k * 2.1 + floor * 0.26 - time * 0.11)
  );
}

// The window, and the scale that fits the 1440 by 900 drawing into it
export function getFrame(shape) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const scale = Math.max(width / 1440, height / 900);
  const strip =
    38 *
    (shape.tall ? Math.min(scale, 1) : scale) *
    clamp(height / scale / 850, 0.82, 1);

  return { width, height, scale, strip };
}

// Where the names start on upright windows
const labelMargin = (width) => (width < 600 ? 24 : 48);

// Measures the window, and marks the page with its shape for the styles.
// tall: upright windows, such as phones and tablets. slim: phones.
// tilt: how much the stack leans       firstSheet: where the top sheet is
// sheetGap: from one sheet to the next waveHeight, waveTightness: the waves
// labelSize: size of the names         side: space left of an open sheet
// stripTop, stripGap, stripStep: the folded strips above and below it
export function updateShape(root) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const scale = Math.max(width / 1440, height / 900);
  const low = height < 500;
  const tall = width < height * 1.08;
  const slim = width < 600 || low;

  root.toggleAttribute("data-tall", tall);
  root.toggleAttribute("data-slim", slim);

  const shape = {
    tall,
    slim,
    low,
    side: slim ? 20 : tall ? 40 : 56,
    stripTop: low ? 76 : 122,
    stripGap: low ? 26 : 38,
    stripStep: low ? 1.5 : 5,
    tilt: -0.5,
    firstSheet: -112,
    sheetGap: 74,
    waveHeight: 1,
    waveTightness: 1,
    labelSize: 1.42,
  };
  if (!tall) return shape;

  // Upright: the sheets share the space below the last line of the hero
  const hero = root.querySelector(".hero");
  const hint = hero.querySelector(".hero-hint");
  const last = hint.offsetHeight ? hint : hero.querySelector(".hero-titles");
  const top =
    hero.offsetTop +
    last.offsetTop +
    last.offsetHeight +
    width * 0.09 +
    18 * scale;
  const bottom = height - width * 0.1 - 18 - 26 * scale;
  const tilt = -0.2;
  const lean = Math.cos(tilt);
  const letters = Math.min(
    clamp(width * 0.046, 17, 27),
    Math.max(13, ((bottom - top) / 7) * 0.56),
  );

  const labelSize = letters / (16 * scale);
  const waveHeight = 0.3;

  // The last name starts at the left, where the stack is lowest. It stays clear
  // of the bottom when the wave is down too.
  const left = (labelMargin(width) - width / 2) / scale;
  const lowest =
    ((height / 2 - BOTTOM_ROOM) / scale) * lean -
    left * Math.sin(tilt) -
    waveHeight * highestWave(7) -
    9 -
    32 * labelSize;
  const firstSheet = (top - height / 2) / scale / lean;
  const lastSheet = Math.min((bottom - height / 2) / scale / lean, lowest);

  return {
    ...shape,
    tilt,
    firstSheet,
    sheetGap: Math.max(30, (lastSheet - firstSheet) / 7),
    waveHeight,
    waveTightness: 2.3,
    labelSize,
  };
}

// Where a sheet rests while the stack is closed
export const closedPlace = (sheet, shape) =>
  shape.firstSheet +
  FLOORS[sheet] * shape.sheetGap +
  (isProjectSheet(sheet) ? shape.sheetGap : 0);

// Where the mascot of the open layer stands, in pixels from the left
export function openSeatX({ section, project, shape }) {
  const { width } = getFrame(shape);
  if (shape.slim) return shape.low ? width * 0.5 : width - 56;
  if (width <= 900) {
    return section >= 0 && section < 3 ? width * 0.5 : width - 110;
  }

  // Above the gap between the title and the words
  const inner = Math.min(width - 2 * shape.side + 30, 1800) - 38;
  const title =
    project >= 0
      ? Math.max(260, inner * 0.33) + 23
      : Math.max(200, inner * 0.23) + 22;
  return shape.side + 4 + title;
}

// The size of the mascot of the open layer. The first two have less room above.
export function openMascotSize(section, shape) {
  const { scale } = getFrame(shape);
  if (shape.slim) {
    return ((shape.low ? 0.27 : 0.4) / scale) * Math.min(scale, 1);
  }
  if (section === 0) return 0.5;
  return (section === 1 ? 0.58 : 0.66) * Math.min(scale, 1.2);
}

// Where the sheets rest while one is open: the ones you passed stay folded
// above it, the coming ones wait below it. Also gives the box for the words.
export function openPlaces({ section, project, front, shape }) {
  const { width, height, scale, strip } = getFrame(shape);
  const { slim, side, stripTop, stripGap, stripStep } = shape;
  const extra = project >= 0 ? 1 : 0;

  // The strips above the open sheet move down when its mascot needs more room,
  // also where the edge leans and waves up
  const mascotRoom =
    (section === 0 ? PLAIN_HEIGHT : CAP_HEIGHT) *
      openMascotSize(section, shape) +
    7.6 * scale -
    Math.tan(OPEN_TILT) * (openSeatX({ section, project, shape }) - side);
  const firstRow = Math.max(72, mascotRoom - section * strip);

  const above = (i) => {
    if (!slim) return firstRow + i * strip;
    const steps = section + extra - i;
    return stripTop - (steps < 1 ? 0 : stripGap + (steps - 1) * stripStep);
  };
  const below = (i) => {
    if (!slim) return height - (8 - i) * strip - 4 * scale;
    const steps = i - section;
    return (
      height -
      stripGap -
      (6 - section) * stripStep +
      (steps < 2 ? 0 : stripGap + (steps - 2) * stripStep)
    );
  };

  const tops = SHEETS.map(() => 0);
  SECTIONS.forEach((_, i) => {
    tops[sheetOfSection(i)] = i <= section ? above(i) : below(i);
  });

  const hidden = (section >= 5 ? above(5) : below(5)) + 8 * scale;
  tops[PROJECT_A] = tops[PROJECT_B] = hidden;
  if (project >= 0) {
    const covered = front === PROJECT_B && project > 0;
    if (front === PROJECT_A || covered) tops[PROJECT_A] = above(5);
    if (front === PROJECT_B) tops[PROJECT_B] = above(5);
  }

  const inner = width - 2 * side;
  const boxTop = above(extra ? 5 : section) + 12 * scale;
  const boxBottom =
    section < 7
      ? below(section + 1) + Math.tan(OPEN_TILT) * inner - 9 * scale
      : height - 14;

  return {
    places: tops.map(
      (top) =>
        ((width / 2 - side) / scale) * Math.sin(OPEN_TILT) +
        ((top - height / 2) / scale) * Math.cos(OPEN_TILT),
    ),
    box: {
      left: side,
      top: boxTop,
      width: slim ? width - side : Math.min(inner + 30, 1800),
      height: Math.max(120, boxBottom - boxTop),
    },
  };
}

// On the closed stack each name slides along its sheet until it stands clear
// of the top bar and the bottom edge, evenly spaced. Changes the given list.
export function placeLabels(labels, time, shape) {
  const { width, height, scale } = getFrame(shape);
  const cos = Math.cos(shape.tilt);
  const sin = Math.sin(shape.tilt);

  if (shape.tall) {
    const margin = labelMargin(width);
    SHEETS.forEach((_, i) => {
      if (isProjectSheet(i)) return;
      let u = labels[i];
      for (let n = 0; n < 5; n++) {
        const v =
          closedPlace(i, shape) +
          shape.waveHeight * wave(FLOORS[i], u, time, shape.waveTightness) +
          19;
        u = ((margin - width / 2) / scale + v * sin) / cos;
      }
      labels[i] = u + 60 * shape.labelSize;
    });
    return;
  }

  const top = 70 + 46 * scale;
  const bottom = height - BOTTOM_ROOM - 88 * scale;
  const gap = Math.min(84 * scale, (bottom - top) / 7);
  const first = (top + bottom) / 2 - gap * 3.5;

  SHEETS.forEach((_, i) => {
    if (isProjectSheet(i)) return;
    const floor = FLOORS[i];
    const swing = 52 - floor * 2.5;
    const k = 0.0036 + 0.0003 * floor;
    const y = (first + floor * gap - height / 2) / scale;
    let u = labels[i];

    for (let n = 0; n < 5; n++) {
      const v = closedPlace(i, shape) + wave(floor, u, time, 1) + 20;
      const slope =
        swing * k * Math.cos(u * k + floor * 0.2 + time * 0.16) +
        35.7 * k * Math.cos(u * k * 2.1 + floor * 0.26 - time * 0.11);
      u -= (u * sin + v * cos - y) / (sin + slope * cos);
    }
    labels[i] = clamp(u, (-width / scale) * 0.1, (width / scale) * 0.5);
  });
}
