import { createFlatLayers } from "./flatLayers";
import { drawLabels, hasLabelFont, loadLabelFont } from "./labelSheet";
import {
  closedPlace,
  FLOORS,
  getFrame,
  isProjectSheet,
  OPEN_TILT,
  openMascotSize,
  openPlaces,
  openSeatX,
  placeLabels,
  PROJECT_A,
  PROJECT_B,
  sheetOfSection,
  SHEETS,
  updateShape,
  wave,
} from "./layerLayout";
import { LAYER_SHADER } from "./layerShader";
import { createMascotMoves } from "./mascotMoves";
import { findSeats } from "./mascotSeats";
import { clamp, lerp, pace } from "./math";
import { projectIndex, SECTION_IDS, sectionIndex, SECTIONS } from "./pages";
import { brightness, getTheme, mixColors, sheetColors, toRgb } from "./theme";
import { createShaderCanvas } from "./webgl";

const RISE_TIME = 1.25;
const FONT_WAIT = 600;
const SEARCH_TIME = 5; // milliseconds in every frame
const LONGEST_STEP = 0.035; // after a slow frame things move on, not jump
const STILL_TIME = 8; // the moment the waves stop at, when motion is off
const REST_AFTER = 30000; // milliseconds without any touch, key or mouse
const SLOW_DOWN = 2.5; // seconds until the waves stand still

const list = (value) => SHEETS.map(() => value);
const sectionOfSheet = (sheet) => SECTION_IDS.indexOf(SHEETS[sheet]);

// Project sheets take turns in a deeper and a lighter tone of the Projects one
function projectColor(theme, project) {
  const light = project % 2 === 1;
  return mixColors(
    toRgb(theme.layers[4]),
    light ? [1, 1, 1] : [0, 0, 0],
    light ? 0.16 : 0.13,
  );
}

// Moves and paints everything that is not plain HTML: the layers, their names,
// the mascots on the edges and the box that holds the words of an open layer.
// root: the version 2 page    isDark: dark mode    onOpen: called with the
// section that was clicked
export function createLayers({ root, isDark, onOpen }) {
  const canvas = root.querySelector(".layers");
  const box = root.querySelector(".sheet");
  const lookAround = root.querySelector(".mascots");
  const nameLines = [...root.querySelectorAll(".hero-line span")];
  const labelButtons = [...root.querySelectorAll(".layer-label")];
  const mascots = [...root.querySelectorAll(".mascot-seat")];

  const stillness = window.matchMedia("(prefers-reduced-motion: reduce)");
  const calm = stillness.matches;
  const stop = new AbortController();
  const listen = (target, type, handler) =>
    target.addEventListener(type, handler, { signal: stop.signal });

  const shader = createShaderCanvas(canvas, LAYER_SHADER);
  let flat = shader ? null : createFlatLayers(canvas);

  let shape = updateShape(root);
  let theme = getTheme(isDark);

  // What is open
  let isOpen = false;
  let section = -1; // the open or last open section
  let project = -1; // the open project
  let front = 0; // the project sheet in front, or 0
  let current = -1; // the sheet the words stand on
  let hovered = -1; // the sheet under the mouse

  // One value for every sheet
  const labels = list(300);
  const openAt = SHEETS.map((_, i) => closedPlace(i, shape));
  const base = [...openAt];
  let target = null;
  const pushed = list(0);
  const lifted = list(0);
  const visible = list(1);
  const glow = list(0);
  const labelAt = list(0);
  const labelOn = list(1);
  const labelStretch = list(1);
  const labelSlope = list(0);
  let labelLight = list(1);

  // Values that glide between the closed stack (0) and an open sheet (1)
  let opened = 0;
  let tilt = shape.tilt;
  let cos = Math.cos(tilt);
  let sin = Math.sin(tilt);
  let waviness = 1;
  let depth = 1;
  let liftHeight = 16;
  let swell = 18;
  let labelSize = shape.labelSize;
  let lightAlong = 0;
  let shade = 1;

  let now = calm ? STILL_TIME : performance.now() / 1000;
  let startedAt = 0;
  const mouse = { x: 0, y: 0, slowX: 0, slowY: 0, seen: false };
  const light = [300, -60];

  // Colours ---------------------------------------------------------------

  const makeColors = () => [
    toRgb(theme.page),
    ...theme.layers.slice(0, 5).map(toRgb),
    projectColor(
      theme,
      front === PROJECT_B ? Math.max(0, project - 1) : Math.max(0, project),
    ),
    projectColor(theme, Math.max(0, project)),
    ...theme.layers.slice(5).map(toRgb),
  ];
  let targetColors = makeColors();
  let colors = targetColors;

  const replaceAt = (items, index, value) =>
    items.map((item, i) => (i === index ? value : item));

  function paintSheet(sheet, color) {
    targetColors = replaceAt(targetColors, sheet + 1, color);
    colors = replaceAt(colors, sheet + 1, color);
  }

  function updateInk() {
    const limit = isOpen ? 0.3 : 0.24;
    labelLight = SHEETS.map((_, i) =>
      brightness(targetColors[i + 1]) > limit ? 0 : 1,
    );
    if (current < 0) return;

    const ink = sheetColors(targetColors[current + 1]);
    for (const name in ink) box.style.setProperty(name, ink[name]);
  }

  // Opening and closing ---------------------------------------------------

  function updatePlaces() {
    const { places, box: size } = openPlaces({
      section,
      project,
      front,
      shape,
    });
    for (const side in size) box.style[side] = `${size[side]}px`;
    box.style.setProperty("--sheet-height", `${size.height}px`);
    return places;
  }

  // The project sheet in front gives its place and colour to the other one
  function handOver(from, to) {
    openAt[to] = openAt[from];
    base[to] = base[from];
    targetColors = replaceAt(targetColors, to + 1, targetColors[from + 1]);
    colors = replaceAt(colors, to + 1, colors[from + 1]);
  }

  function showProject(next, before) {
    const color = projectColor(theme, next);
    project = next;

    if (before < 0) {
      paintSheet(PROJECT_B, color);
      front = PROJECT_B;
    } else if (next > before) {
      if (front === PROJECT_B) handOver(PROJECT_B, PROJECT_A);
      paintSheet(PROJECT_B, color);
      // The new sheet starts from where hidden sheets wait
      project = -1;
      openAt[PROJECT_B] = updatePlaces()[PROJECT_B];
      project = next;
      front = PROJECT_B;
    } else if (next < before) {
      if (front === PROJECT_A) handOver(PROJECT_A, PROJECT_B);
      paintSheet(PROJECT_A, color);
      front = PROJECT_A;
    }
  }

  function show(page) {
    isOpen = page !== "home";
    hovered = -1;

    if (!isOpen) {
      project = -1;
      front = 0;
      current = -1;
      updateInk();
    } else {
      const next = projectIndex(page);
      const before = project;
      section = sectionIndex(page);

      if (next >= 0) {
        showProject(next, before);
      } else {
        project = -1;
        front = 0;
      }

      current = front || sheetOfSection(section);
      target = updatePlaces();

      if (next >= 0) {
        if (before < 0) target[PROJECT_A] = target[7] + 10;
        else if (next > before) target[PROJECT_A] = target[PROJECT_B];
        else if (next < before) openAt[PROJECT_A] = target[PROJECT_A];
      }
      if (opened < 0.02) target.forEach((place, i) => (openAt[i] = place));
      updateInk();
    }

    labelButtons.forEach((button, i) =>
      button.classList.toggle(
        "is-current",
        isOpen && sheetOfSection(i) === current,
      ),
    );
  }

  // Mouse -----------------------------------------------------------------

  // The live edge of a sheet
  function edge(sheet, u) {
    const near = (u - lightAlong) / 230;
    return (
      base[sheet] +
      waviness * wave(FLOORS[sheet], u, now, shape.waveTightness) -
      lifted[sheet] * (liftHeight + swell * Math.exp(-near * near))
    );
  }

  // Sheets in front move a little more with the mouse
  const shiftOf = (sheet) => (6 + FLOORS[sheet] * 4) * depth;

  function sheetAt(clientX, clientY) {
    const { width, height, scale } = getFrame(shape);
    const x = (clientX - width / 2) / scale;
    const y = (clientY - height / 2) / scale;
    const u = x * cos + y * sin;
    const v = -x * sin + y * cos;
    let found = -1;

    SHEETS.forEach((_, i) => {
      if (visible[i] <= 0.01) return;
      const shift = shiftOf(i);
      const top = edge(i, u + mouse.slowX * shift);
      if (v + mouse.slowY * shift * 0.6 > top) found = i;
    });

    if (isProjectSheet(found) || (isOpen && found === current)) return -1;
    return found;
  }

  listen(window, "pointermove", (event) => {
    if (event.pointerType === "touch") return;
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = (event.clientY / window.innerHeight) * 2 - 1;
    mouse.seen = true;
  });
  listen(canvas, "pointermove", (event) => {
    if (event.pointerType === "touch") return;
    hovered = sheetAt(event.clientX, event.clientY);
    canvas.style.cursor = hovered < 0 ? "default" : "pointer";
  });
  listen(canvas, "pointerleave", () => (hovered = -1));
  listen(canvas, "click", (event) => {
    const sheet = sheetAt(event.clientX, event.clientY);
    if (sheet >= 0) onOpen(SHEETS[sheet]);
  });

  // Mascots ---------------------------------------------------------------

  const moves = calm
    ? null
    : createMascotMoves({
        seats: mascots,
        isResting: () => frame && !isOpen && opened <= 0.01,
      });
  const mascotOn = mascots.map(() => 0);
  let seats = null;
  let seatNow = null;
  let mascotSize = 0;
  let seatsFor = "";
  let search = null;
  let canSearch = false; // the names have their real width
  let resizedAt = 0;

  // Only worked out again when the window has changed and stands still
  function updateSeats(seconds) {
    const size = `${window.innerWidth}x${window.innerHeight}`;
    const settled = !seats || performance.now() - resizedAt > 220;

    const isClosed = !isOpen && opened < 0.01;
    if (canSearch && isClosed && settled && seatsFor !== size) {
      seatsFor = size;
      search = findSeats({
        root,
        shape,
        labels: [...labels],
        labelWidths: labelButtons.map((button) => button.offsetWidth),
      });
    }
    if (search) searchOn();
    if (!seats) return false;

    const step = pace(0.002, seconds);
    seatNow = seatNow.map((seat, i) => lerp(seat, seats.seats[i], step));
    mascotSize = lerp(mascotSize, seats.size, step);
    return true;
  }

  function searchOn() {
    const end = performance.now() + SEARCH_TIME;
    let step = search.next();
    while (!step.done && performance.now() < end) step = search.next();
    if (!step.done) return;

    search = null;
    if (!seats) {
      seatNow = [...step.value.seats];
      mascotSize = step.value.size;
    }
    seats = step.value;
  }

  function moveMascots(seconds) {
    if (!updateSeats(seconds)) return;
    const { width, height, scale } = getFrame(shape);
    const openSection = isOpen ? section : -1;
    const openX =
      (openSeatX({ section: openSection, project, shape }) - width / 2) / scale;

    moves?.update(hovered < 0 ? -1 : sectionOfSheet(hovered), openSection);

    // They hold still while the sheets move, which is easier to draw
    const isMoving =
      !calm &&
      (now - startedAt < RISE_TIME ||
        opened !== (isOpen ? 1 : 0) ||
        (isOpen && Math.abs(base[current] - target[current]) > 2));

    mascots.forEach((mascot, j) => {
      const own = sheetOfSection(j);
      const sheet = j === openSection ? current : own;
      const isShown = !isOpen || j === openSection;
      mascotOn[j] = lerp(
        mascotOn[j],
        isShown ? 1 : 0,
        pace(isShown ? 0.02 : 0.0004, seconds),
      );
      if (!isShown && mascotOn[j] < 0.01) {
        mascot.style.visibility = "hidden";
        return;
      }

      const u = lerp(seatNow[j], openX * cos + base[sheet] * sin, opened);
      const { x, y, slope } = pointOnEdge(sheet, u, 5);
      const angle = (tilt + Math.atan(slope)) * lerp(0.5, 1, opened);
      const size =
        lerp(scale * mascotSize, openMascotSize(j, shape), opened) *
        (0.5 + 0.5 * mascotOn[j]);

      mascot.classList.toggle("is-still", isMoving);
      mascot.style.visibility = "visible";
      mascot.style.opacity = mascotOn[j];
      mascot.style.transform = `translate(${x * scale + width / 2}px, ${y * scale + height / 2}px) rotate(${angle}rad) scale(${size})`;
    });

    // The eyes follow the mouse
    lookAround.style.setProperty(
      "--mascot-look-x",
      `${Math.round(mouse.slowX * 12) / 4}px`,
    );
    lookAround.style.setProperty(
      "--mascot-look-y",
      `${Math.round(mouse.slowY * 8) / 4}px`,
    );
  }

  // A point on the edge of a sheet, and how steep the edge is there
  function pointOnEdge(sheet, u, reach) {
    const shift = shiftOf(sheet);
    const at = u + mouse.slowX * shift;
    const v = edge(sheet, at) - mouse.slowY * shift * 0.6;

    return {
      x: u * cos - v * sin,
      y: u * sin + v * cos,
      slope: (edge(sheet, at + reach) - edge(sheet, at - reach)) / (2 * reach),
    };
  }

  // Every frame -----------------------------------------------------------

  function glide(seconds) {
    const { scale, strip } = getFrame(shape);
    const speed = calm ? 1 : pace(0.002, seconds);

    opened = lerp(opened, isOpen ? 1 : 0, speed);
    if (Math.abs(opened - (isOpen ? 1 : 0)) < 0.0005) opened = isOpen ? 1 : 0;

    tilt = lerp(shape.tilt, OPEN_TILT, opened);
    cos = Math.cos(tilt);
    sin = Math.sin(tilt);
    waviness = lerp(shape.waveHeight, 0.11, opened);
    depth = lerp(1, 0.1, opened);
    liftHeight = lerp(16, 5, opened);
    swell = lerp(18, 3, opened);

    const openLabel = shape.slim
      ? (shape.low ? 14.5 : 17) / (16 * scale)
      : (1.47 * strip) / (38 * scale);
    labelSize = lerp(shape.labelSize, openLabel, opened);

    const colorSpeed = pace(0.05, seconds);
    colors = colors.map((color, i) =>
      mixColors(color, targetColors[i], colorSpeed),
    );
    return speed;
  }

  // The light follows the mouse, and runs through the letters of the name
  function moveLight(seconds) {
    const { width, height, scale } = getFrame(shape);
    if (mouse.seen) {
      const step = pace(0.004, seconds);
      light[0] = lerp(light[0], (mouse.x * width) / 2 / scale, step);
      light[1] = lerp(light[1], (mouse.y * height) / 2 / scale, step);
    }
    lightAlong = light[0] * cos + light[1] * sin;

    if (opened >= 0.5 || !mouse.seen) return;
    nameLines.forEach((line, i) => {
      const x = light[0] * scale + width / 2 - namePlaces[i].x;
      const y = light[1] * scale + height / 2 - namePlaces[i].y;
      line.style.setProperty("--light-x", `${x}px`);
      line.style.setProperty("--light-y", `${y}px`);
    });
  }

  function moveSheets(speed, seconds) {
    SHEETS.forEach((_, i) => {
      if (target) openAt[i] = lerp(openAt[i], target[i], speed);

      const push =
        isOpen || hovered < 0 || i === hovered ? 0 : i > hovered ? 13 : -27;
      pushed[i] = lerp(pushed[i], push, pace(0.01, seconds));

      // The stack rises into place when the page opens
      const risen = calm
        ? 1
        : clamp(
            ((startedAt && now - startedAt) - FLOORS[i] * 0.07) / RISE_TIME,
          );
      const rise = Math.pow(1 - risen, 4) * 620;

      base[i] = lerp(
        closedPlace(i, shape) + pushed[i] + rise,
        openAt[i],
        opened,
      );
      lifted[i] = lerp(lifted[i], i === hovered ? 1 : 0, pace(0.006, seconds));
    });

    SHEETS.forEach((_, i) => {
      visible[i] = isProjectSheet(i) ? clamp((base[7] - base[i] + 4) / 14) : 1;
      glow[i] = lerp(
        glow[i],
        isOpen && i === current ? 1 : 0,
        pace(0.02, seconds),
      );
    });
    const isCovered =
      project >= 0 &&
      front === PROJECT_B &&
      Math.abs(base[PROJECT_A] - base[PROJECT_B]) < 0.5;
    if (isCovered) visible[PROJECT_A] = 0;
  }

  // An open sheet needs no name. On phones only the next strips have room.
  function showsLabel(sheet) {
    if (!isOpen) return true;
    if (sheet === current) return false;
    if (!shape.slim) return true;
    const own = sectionOfSheet(sheet);
    return (
      own === section + 1 || own === (project >= 0 ? section : section - 1)
    );
  }

  function moveLabels(seconds) {
    const { width, height, scale } = getFrame(shape);
    if (opened < 1) placeLabels(labels, now, shape);
    const openLeft = ((shape.side - width / 2) / scale) * cos + 62 * labelSize;

    SHEETS.forEach((_, i) => {
      if (isProjectSheet(i)) {
        labelOn[i] = 0;
        return;
      }
      labelOn[i] = lerp(
        labelOn[i],
        showsLabel(i) ? 1 : 0,
        pace(0.002, seconds),
      );
      labelAt[i] = lerp(
        labels[i],
        openLeft + base[i] * sin + lifted[i] * 12,
        opened,
      );

      const { x, y, slope } = pointOnEdge(i, labelAt[i], 4);
      labelStretch[i] = Math.sqrt(1 + slope * slope);
      labelSlope[i] = slope;

      // The real button lies invisible on top of the printed name
      const angle = tilt + Math.atan(slope);
      labelButtons[sectionOfSheet(i)].style.transform =
        `translate(${x * scale + width / 2}px, ${y * scale + height / 2}px) rotate(${angle}rad) scale(${scale * labelSize}) translateY(${lerp(1, -7, opened)}px)`;
    });
  }

  // The words wait until their sheet has arrived
  function showWords() {
    const words = isOpen && box.querySelector(".sheet-scroll:not(.is-leaving)");
    if (!words) return;
    const { scale } = getFrame(shape);

    let farthest = 0;
    SHEETS.forEach((_, i) => {
      if (i === PROJECT_A && front === PROJECT_B) return;
      farthest = Math.max(farthest, Math.abs(base[i] - target[i]) * scale);
    });
    words.style.opacity = clamp(1.25 - farthest / 70);
  }

  // The whole edge of a sheet, as points on the screen
  function edgePoints(sheet) {
    const { width, height, scale } = getFrame(shape);
    const reach = Math.hypot(width, height) / 2 / scale + 60;
    const points = [];
    for (let u = -reach; u <= reach; u += 24) {
      const { x, y } = pointOnEdge(sheet, u, 1);
      points.push([x * scale + width / 2, y * scale + height / 2]);
    }
    return points;
  }

  function paintFlat() {
    const { width, height, scale } = getFrame(shape);

    flat.draw({
      page: colors[0],
      sheets: SHEETS.map((_, i) => {
        const sheet = {
          color: colors[i + 1],
          edge: edgePoints(i),
          visible: visible[i],
        };
        if (isProjectSheet(i)) return sheet;

        const { x, y, slope } = pointOnEdge(i, labelAt[i], 4);
        sheet.name = {
          text: SECTIONS[sectionOfSheet(i)].label,
          x: x * scale + width / 2,
          y: y * scale + height / 2,
          angle: tilt + Math.atan(slope),
          size: labelSize * scale,
          top: lerp(7, 1.6, opened) * scale,
          color: labelLight[i] ? "#fbfbfb" : "#13171a",
          opacity: labelOn[i],
        };
        return sheet;
      }),
    });
  }

  function paint(seconds) {
    if (shader?.hasFailed()) flat ??= createFlatLayers(canvas);
    if (flat) {
      paintFlat();
      return;
    }
    if (!shader.isReady()) {
      shader.fill(colors[0]);
      return;
    }
    shade = lerp(shade, isDark ? 1 : 0.82, 0.08);

    shader.setColors("colors", colors.flat());
    shader.setNumbers("base", base);
    shader.setNumbers("floorNumber", FLOORS);
    shader.setNumbers("visible", visible);
    shader.setNumbers("lifted", lifted);
    shader.setNumbers("glow", glow);
    shader.setNumbers("labelAt", labelAt);
    shader.setNumbers("labelOn", labelOn);
    shader.setNumbers("labelLight", labelLight);
    shader.setNumbers("labelStretch", labelStretch);
    shader.setNumbers("labelSlope", labelSlope);
    shader.setPoint("light", light);
    shader.setPoint("mouse", [mouse.slowX, mouse.slowY]);
    shader.setNumber("time", now);
    shader.setNumber("opened", opened);
    shader.setNumber("shade", shade * lerp(1, 0.36, opened));
    shader.setNumber("tiltCos", cos);
    shader.setNumber("tiltSin", sin);
    shader.setNumber("waviness", waviness);
    shader.setNumber("waveTightness", shape.waveTightness);
    shader.setNumber("depth", depth);
    shader.setNumber("liftHeight", liftHeight);
    shader.setNumber("swell", swell);
    shader.setNumber("lightAlong", lightAlong);
    shader.setNumber("labelSize", labelSize);
    shader.draw(seconds);
  }

  // When nobody uses the page, the waves slow down and everything stands still,
  // which saves battery. Any touch, key or mouse movement wakes it up.
  let lastUse = performance.now();
  let flow = 1; // how fast the waves move, 0 to 1

  function setResting(isResting) {
    root.classList.toggle("is-resting", isResting);
    root.querySelectorAll(".skill-map svg").forEach((wires) => {
      if (isResting) wires.pauseAnimations();
      else wires.unpauseAnimations();
    });
  }

  function wake() {
    lastUse = performance.now();
    if (frame) return;
    setResting(false);
    lastFrame = lastUse;
    frame = requestAnimationFrame(tick);
  }

  for (const type of [
    "pointermove",
    "pointerdown",
    "touchmove",
    "wheel",
    "keydown",
    "focusin",
    "pageshow",
  ]) {
    listen(window, type, wake);
  }
  listen(document, "visibilitychange", wake);

  let lastFrame = performance.now();
  let frame = requestAnimationFrame(tick);

  function tick(time) {
    const passed = Math.max(0, time - lastFrame) / 1000;
    const seconds = Math.min(LONGEST_STEP, passed);
    lastFrame = time;

    const isIdle = time - lastUse > REST_AFTER;
    flow = clamp(flow + (isIdle ? -passed : passed) / SLOW_DOWN);
    if (!calm) now += Math.min(0.1, passed) * flow;
    if (!startedAt && (flat || shader.isReady())) startedAt = now;

    const follow = pace(0.002, seconds);
    mouse.slowX = lerp(mouse.slowX, mouse.x, follow);
    mouse.slowY = lerp(mouse.slowY, mouse.y, follow);

    const speed = glide(seconds);
    moveLight(seconds);
    moveSheets(speed, seconds);
    moveLabels(seconds);
    moveMascots(seconds);
    showWords();
    paint(Math.min(0.1, passed));

    if (isIdle && flow === 0 && !search) {
      frame = 0;
      setResting(true);
    } else {
      frame = requestAnimationFrame(tick);
    }
  }

  // Window and fonts ------------------------------------------------------

  let namePlaces = [];
  let nameTimer = 0;
  const findName = () => {
    namePlaces = nameLines.map((line) =>
      line.parentNode.getBoundingClientRect(),
    );
  };

  function resize() {
    resizedAt = performance.now();
    shape = updateShape(root);
    shader?.resize();
    flat?.resize();
    wake();
    if (isOpen) target = updatePlaces();
    findName();
  }

  listen(window, "resize", resize);
  findName();
  shader?.setTexture(drawLabels());
  updateInk();

  if (!hasLabelFont()) {
    loadLabelFont().then(() => {
      if (!stop.signal.aborted) shader?.setTexture(drawLabels());
    });
  }

  // The seats depend on how wide the names are. Without the fonts after a
  // moment the search starts anyway, and again when they arrive.
  const fontTimer = setTimeout(() => (canSearch = true), FONT_WAIT);
  document.fonts.ready.then(() => {
    if (stop.signal.aborted) return;
    clearTimeout(fontTimer);
    resize();
    canSearch = true;
    seatsFor = "";
  });

  return {
    show(page) {
      wake();
      show(page);
      // The name is back in its place a moment after closing
      clearTimeout(nameTimer);
      if (!isOpen) nameTimer = setTimeout(findName, 750);
    },

    setDark(dark) {
      wake();
      isDark = dark;
      theme = getTheme(dark);
      targetColors = makeColors();
      updateInk();
    },

    // id: the section to lift, or nothing
    hover(id) {
      wake();
      hovered = id ? SHEETS.indexOf(id) : -1;
    },

    destroy() {
      stop.abort();
      cancelAnimationFrame(frame);
      clearTimeout(nameTimer);
      clearTimeout(fontTimer);
      moves?.destroy();
      shader?.destroy();
      flat?.destroy();
      root.classList.remove("is-resting");
    },
  };
}
