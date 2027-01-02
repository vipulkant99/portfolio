import { clamp, pace } from "./math";

const THUMB_SPACE = 36;
const SWIPE = 40;

const isCalm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// A mouse wheel sends separate clicks (a slow click is only 4 pixels on a
// Mac), a trackpad sends a stream that fades out.
function isMouseWheel(event) {
  const size = Math.abs(event.deltaY);
  const clicks = size / 4.000244140625;

  return (
    event.deltaMode === 1 ||
    (size % 1 !== 0 && Math.abs(clicks - Math.round(clicks)) < 0.002) ||
    (size >= 100 && (size % 100 === 0 || size % 120 === 0))
  );
}

// Scrolls the words of an open layer smoothly. Once they are at their end, one
// push opens the next layer. sheet: the box around the words    thumb: its
// scroll bar    onStep: called with 1 or -1, returns false when there is no
// next layer
export function createPageScroll({ sheet, thumb, onStep }) {
  const stop = new AbortController();
  const listen = (target, type, handler, options) =>
    target.addEventListener(type, handler, {
      signal: stop.signal,
      ...options,
    });

  let words = null;
  let watched = null; // stops listening to the last words
  let place = 0;
  let goal = 0;
  let gliding = false;
  let direct = false; // a trackpad already glides by itself
  let lastFrame = 0;

  const getMax = () =>
    words ? Math.max(0, words.scrollHeight - words.clientHeight) : 0;

  const hasRoom = (direction) =>
    words && (direction > 0 ? goal < getMax() - 1.5 : goal > 1.5);

  // The words fade out at the edges, and the thumb shows where you are
  function paint() {
    const max = getMax();
    const top = words.scrollTop;
    const height = words.clientHeight;

    words.style.setProperty("--fade-top", `${Math.min(30, top)}px`);
    words.style.setProperty("--fade-bottom", `${Math.min(46, max - top)}px`);
    thumb.hidden = max < 2;
    if (max <= 1) return;

    const track = height - THUMB_SPACE;
    const size = Math.max(36, (track * height) / (height + max));
    const y = THUMB_SPACE / 2 + ((track - size) * top) / max;
    thumb.style.height = `${size}px`;
    thumb.style.transform = `translateY(${y}px)`;
  }

  function glide(time) {
    if (!words || stop.signal.aborted) {
      gliding = false;
      return;
    }
    const seconds = Math.min(50, time - lastFrame) / 1000;
    lastFrame = time;
    place +=
      (goal - place) * (isCalm() ? 1 : pace(direct ? 1e-9 : 0.0006, seconds));
    if (Math.abs(goal - place) < 0.3) place = goal;
    words.scrollTop = place;

    if (place === goal) gliding = false;
    else requestAnimationFrame(glide);
  }

  function scrollTo(value) {
    goal = clamp(value, 0, getMax());
    if (gliding || !words) return;
    gliding = true;
    place = words.scrollTop;
    lastFrame = performance.now();
    requestAnimationFrame(glide);
  }

  // Shows other words, at their start or at their end
  function setWords(element, atEnd) {
    watched?.abort();
    words = element;
    if (!words) return;

    watched = new AbortController();
    const options = { signal: watched.signal };
    const jump = () => {
      place = goal = atEnd ? getMax() : 0;
      words.scrollTop = place;
      paint();
    };

    words.addEventListener("animationend", paint, options);
    words.addEventListener(
      "scroll",
      () => {
        if (!gliding) goal = place = words.scrollTop;
        paint();
      },
      { ...options, passive: true },
    );
    jump();

    // Pictures that load later make the words longer
    words.querySelectorAll("img").forEach((image) => {
      if (image.complete) return;
      image.addEventListener(
        "load",
        () => {
          const staysAtEnd = atEnd && !gliding && place === goal && goal > 0;
          if (staysAtEnd) jump();
          else paint();
        },
        options,
      );
    });
  }

  // Dragging the thumb
  let grab = null;
  listen(thumb, "pointerdown", (event) => {
    grab = { y: event.clientY, top: words.scrollTop };
    thumb.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  listen(thumb, "pointermove", (event) => {
    if (!grab) return;
    const track = words.clientHeight - THUMB_SPACE - thumb.offsetHeight;
    const moved = ((event.clientY - grab.y) * getMax()) / track;
    goal = place = clamp(grab.top + moved, 0, getMax());
    words.scrollTop = place;
  });
  const letGo = () => (grab = null);
  listen(thumb, "pointerup", letGo);
  listen(thumb, "pointercancel", letGo);

  // One push is one layer, however long the trackpad keeps sending
  let lockedAt = 0; // when the last layer opened
  let scrolledAt = 0; // when the words last moved
  let pushed = 0;
  let last = { time: -1e4, size: 0, direction: 0 };

  function onWheel(event) {
    if (event.ctrlKey) return;
    if (!event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY))
      return;
    event.preventDefault();

    const time = event.timeStamp;
    const isMouse = isMouseWheel(event);
    const delta = event.deltaY * (event.deltaMode === 1 ? 32 : 1);
    const size = Math.abs(delta);
    const direction = Math.sign(delta);
    const pause = time - last.time;
    const isHard = !isMouse && size >= 50 && size >= last.size * 0.98;
    const isNewPush =
      pause > (isMouse ? 130 : 170) ||
      direction !== last.direction ||
      (!isMouse && size > last.size * 1.7 + 12);
    last = { time, size, direction };

    if (lockedAt) {
      const since = time - lockedAt;
      const isFree =
        (isNewPush && since > 360) || ((isMouse || isHard) && since > 1000);
      if (!isFree) return;
      lockedAt = pushed = 0;
    }

    if (hasRoom(direction)) {
      direct = !isMouse;
      scrollTo(goal + (isMouse ? direction * clamp(size, 80, 420) : delta));
      scrolledAt = time;
      pushed = 0;
      return;
    }

    if (scrolledAt) {
      const since = time - scrolledAt;
      const isFree =
        (isNewPush && since > (isMouse ? 240 : 120)) ||
        ((isMouse || isHard) && since > 480);
      if (!isFree) return;
      scrolledAt = pushed = 0;
    }

    if (pause > 260) pushed = 0;
    pushed += delta;
    if (!isMouse && Math.abs(pushed) < 16) return;
    pushed = 0;
    if (onStep(direction)) lockedAt = time;
  }
  listen(window, "wheel", onWheel, { passive: false });

  const KEYS = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 };
  listen(window, "keydown", (event) => {
    const direction = KEYS[event.key];
    if (!direction) return;
    event.preventDefault();

    if (hasRoom(direction)) {
      const isPage = event.key.startsWith("Page");
      direct = false;
      scrollTo(goal + direction * (isPage ? words.clientHeight * 0.85 : 110));
    } else if (!event.repeat) {
      onStep(direction);
    }
  });

  // A swipe opens the next layer when the words were at their end, without
  // waiting for the finger to leave the screen
  let touch = null;
  listen(
    window,
    "touchstart",
    (event) => {
      touch = {
        y: event.touches[0].clientY,
        canGoOn: !hasRoom(1),
        canGoBack: !hasRoom(-1),
      };
    },
    { passive: true },
  );
  listen(
    window,
    "touchmove",
    (event) => {
      if (!touch) return;
      const moved = touch.y - event.touches[0].clientY;
      if (Math.abs(moved) < SWIPE) return;
      if (moved > 0 ? touch.canGoOn : touch.canGoBack) onStep(Math.sign(moved));
      touch = null;
    },
    { passive: true },
  );

  const sizes = new ResizeObserver(() => {
    if (!words) return;
    goal = clamp(goal, 0, getMax());
    paint();
  });
  sizes.observe(sheet);

  return {
    setWords,
    destroy() {
      stop.abort();
      watched?.abort();
      sizes.disconnect();
    },
  };
}
