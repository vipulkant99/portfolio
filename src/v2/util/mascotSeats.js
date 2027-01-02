import {
  closedPlace,
  FLOORS,
  getFrame,
  placeLabels,
  sheetOfSection,
  wave,
} from "./layerLayout";
import { SECTION_IDS } from "./pages";

// Finds a free seat for every mascot on its own edge of the closed stack:
// away from the other mascots, the layer names, the hero and the buttons.

// The waves keep moving, so every seat is tried at twelve moments. The two waves
// of an edge are not equally fast, and steps of 11 seconds cover best how they
// can meet.
const MOMENTS = Array.from({ length: 12 }, (_, i) => i * 11);

// Where each mascot would like to sit, counted from the name of its layer
const WISHES = [-215, -400, -225, -420, -235, 190, 350, 200];

// Orders in which the mascots may choose. The best result wins.
const ORDERS = [
  [0, 1, 2, 3, 4, 5, 6, 7],
  [7, 6, 5, 4, 3, 2, 1, 0],
  [6, 5, 7, 0, 2, 1, 4, 3],
  [5, 6, 7, 1, 0, 3, 2, 4],
  [3, 1, 5, 7, 0, 2, 4, 6],
  [4, 2, 0, 6, 7, 5, 3, 1],
];

// A mascot as a few circles [x, y, radius]: head, antenna, body, legs, and
// what it wears, waves or has floating beside it
function getCircles(pose, tall) {
  const body = [
    [0, -77, 48],
    [28, -118, 11],
    [0, -22, 38],
    [6, 16, 30],
  ];
  if (pose === "education") return [...body, [0, -108, 34]];
  if (pose === "about") return [...body, tall ? [52, -55, 21] : [46, -52, 18]];
  return [...body, [pose === "skills" ? 77 : 72, -102, 28]];
}

// Boxes of the hero and the buttons, in their final place
function getObstacles(root) {
  const find = (selector) => root.querySelector(selector);
  const box = (left, top, width, height) => ({
    left,
    top,
    right: left + width,
    bottom: top + height,
    width,
  });

  const lines = [...root.querySelectorAll(".hero-line")].map((line) => {
    const rect = line.getBoundingClientRect();
    const letters = line.firstElementChild.offsetWidth;
    return box(rect.left, rect.top, letters, rect.height);
  });

  const titles = find(".hero-titles").getBoundingClientRect();
  const card = find(".deck-card").offsetWidth;

  const hint = find(".hero-hint").getBoundingClientRect();
  const words = document.createRange();
  words.selectNodeContents(find(".hero-hint"));
  const hintWidth = hint.height && words.getBoundingClientRect().width;

  const buttons = [...find(".topbar").children].map((button) =>
    button.getBoundingClientRect(),
  );

  // The paper cards stick out a little at the top of this button
  const classic = find(".classic-button").getBoundingClientRect();

  return [
    ...lines,
    box(
      classic.left - 12,
      classic.top - 26,
      classic.width + 24,
      classic.height + 38,
    ),
    box(titles.left, titles.top - 10, card, titles.height + 20),
    box(hint.left, hint.top - 10, hintWidth, hint.height + 10),
    ...buttons,
  ].filter((rect) => rect.width);
}

// Returns the seats (a place along each edge) and the size of the mascots.
// This is a lot of work, so it pauses at every "yield": run it a little in each
// frame, and the page keeps moving.
export function* findSeats({ root, shape, labels, labelWidths }) {
  const { width, height, scale } = getFrame(shape);
  const { tall, slim, tilt, labelSize } = shape;
  const cos = Math.cos(tilt);
  const sin = Math.sin(tilt);
  const loose = tall ? 0.45 : 1;

  const toScreen = (u, v) => [
    (u * cos - v * sin) * scale + width / 2,
    (u * sin + v * cos) * scale + height / 2,
  ];
  const edge = (sheet, u, time) =>
    closedPlace(sheet, shape) +
    shape.waveHeight * wave(FLOORS[sheet], u, time, shape.waveTightness);

  const obstacles = getObstacles(root);

  // Every layer name as seven circles, at every moment
  const moving = [...labels];
  const names = MOMENTS.map((time) => {
    placeLabels(moving, time, shape);
    return SECTION_IDS.flatMap((_, j) => {
      const sheet = sheetOfSection(j);
      const u =
        moving[sheet] + (tall ? (labelWidths[j] / 2 - 60) * labelSize : 0);
      const slope = (edge(sheet, u + 4, time) - edge(sheet, u - 4, time)) / 8;
      const angle = tilt + Math.atan(slope);
      const [x, y] = toScreen(u, edge(sheet, u, time) + 9 + 12 * labelSize);
      const half = labelWidths[j] * 0.5 * labelSize * scale;
      return [-1, -0.66, -0.33, 0, 0.33, 0.66, 1].map((part) => [
        x + Math.cos(angle) * half * part,
        y + Math.sin(angle) * half * part,
        10.6 * labelSize * scale,
      ]);
    });
  });

  const wishes = SECTION_IDS.map((_, j) => {
    const sheet = sheetOfSection(j);
    if (!tall) return labels[sheet] + WISHES[j];
    const x = (width * (j % 2 ? 0.86 : 0.6) - width / 2) / scale;
    return (x + closedPlace(sheet, shape) * sin) / cos;
  });

  // How far a circle reaches over the window edges, the names and the hero
  function overlap([x, y, radius], floor, moment) {
    const sideRoom = (8 + floor * 4) * scale;
    const room = 18 * scale;
    let total =
      Math.max(0, radius + sideRoom - x) +
      Math.max(0, x + radius + sideRoom - width) +
      Math.max(0, radius + room - y) +
      Math.max(0, y + radius + room - height);

    for (const name of names[moment]) {
      const gap = Math.hypot(x - name[0], y - name[1]);
      total += Math.max(0, radius + name[2] + 27 * scale * loose - gap);
    }
    for (const rect of obstacles) {
      const dx = Math.max(rect.left - x, 0, x - rect.right);
      const dy = Math.max(rect.top - y, 0, y - rect.bottom);
      total += Math.max(0, radius + 23 * scale * loose - Math.hypot(dx, dy));
    }
    return total;
  }

  // The 70 best seats on one edge, for mascots of this size
  function getChoices(pose, j, size) {
    const sheet = sheetOfSection(j);
    const floor = FLOORS[sheet];
    const shapes = getCircles(pose, tall);
    const choices = [];

    for (let u = (-width / scale) * 0.6; u < (width / scale) * 0.6; u += 13) {
      let over = 0;
      let steepest = 0;

      const circles = MOMENTS.map((time, moment) => {
        const slope =
          (edge(sheet, u + 5, time) - edge(sheet, u - 5, time)) / 10;
        const lean = tilt + Math.atan(slope);
        const [x, y] = toScreen(u, edge(sheet, u, time));
        const across = Math.cos(lean * 0.5) * size * scale;
        const down = Math.sin(lean * 0.5) * size * scale;
        steepest = Math.max(steepest, Math.abs(lean));

        return shapes.map(([cx, cy, radius]) => {
          const circle = [
            x + cx * across - cy * down,
            y + cx * down + cy * across,
            radius * size * scale,
          ];
          over += overlap(circle, floor, moment);
          return circle;
        });
      });

      const cost =
        over * 60 +
        Math.abs(u - wishes[j]) * 0.25 +
        Math.max(0, steepest - 0.62) * 400;
      choices.push({ u, circles, cost, over });
    }

    return choices.sort((a, b) => a.cost - b.cost).slice(0, 70);
  }

  const space = 9 * scale * (tall ? 0.85 : 1);

  // How much two mascots touch
  function touch(a, b) {
    let total = 0;
    for (let moment = 0; moment < MOMENTS.length; moment++) {
      for (const p of a.circles[moment]) {
        for (const q of b.circles[moment]) {
          const dx = p[0] - q[0];
          const dy = p[1] - q[1];
          const room = p[2] + q[2] + space;
          if (dx * dx + dy * dy < room * room) {
            total += room - Math.hypot(dx, dy);
          }
        }
      }
    }
    return total;
  }

  // Two mascots may sit close together, but it is nicer when they don't
  function crowding(a, b) {
    const [ax, ay] = a.circles[0][1];
    const [bx, by] = b.circles[0][1];
    const gap = Math.hypot(ax - bx, ay - by);
    return Math.max(0, (tall ? 110 : 185) * scale - gap) * 1.6;
  }

  // Everyone picks the best seat in turn, until nobody wants to move
  function seatInOrder(order, choices) {
    const seats = SECTION_IDS.map(() => null);

    for (let round = 0; round < 5; round++) {
      let moved = false;
      for (const j of order) {
        let lowest = 1e9;
        let best = null;
        for (const choice of choices[j]) {
          if (choice.cost >= lowest) break;
          let cost = choice.cost;
          for (let o = 0; o < 8 && cost < lowest; o++) {
            if (o === j || !seats[o]) continue;
            cost += touch(choice, seats[o]) * 60 + crowding(choice, seats[o]);
          }
          if (cost < lowest) {
            lowest = cost;
            best = choice;
          }
        }
        if (best !== seats[j]) {
          seats[j] = best;
          moved = true;
        }
      }
      if (!moved) break;
    }
    return seats;
  }

  // Start with big mascots, and make them smaller until all of them fit
  const sizes = tall
    ? [0.66, 0.6, 0.55, 0.5, 0.45, 0.4, 0.35]
    : [0.68, 0.62, 0.56, 0.5, 0.44, ...(slim ? [0.39, 0.35, 0.31] : [])];
  // They may come a little closer than wished, all moments added up. That is
  // still not a touch, and keeps them big enough.
  const allowed = tall || slim ? 20 : 40;
  let best = null;

  for (const size of sizes) {
    const choices = [];
    for (const [j, pose] of SECTION_IDS.entries()) {
      choices.push(getChoices(pose, j, size));
      yield;
    }

    for (const order of ORDERS) {
      const seats = seatInOrder(order, choices);
      yield;
      let over = 0;
      let cost = 0;
      seats.forEach((seat, j) => {
        over += seat.over;
        cost += seat.cost;
        for (let o = 0; o < j; o++) {
          over += touch(seat, seats[o]);
          cost += crowding(seat, seats[o]);
        }
      });

      const better =
        !best ||
        over < best.over - 4 ||
        (Math.abs(over - best.over) <= 4 &&
          cost < best.cost &&
          size === best.size);
      if (better) best = { over, cost, size, seats: seats.map((s) => s.u) };
    }
    if (best.over < allowed) break;
  }

  return { seats: best.seats, size: best.size };
}
