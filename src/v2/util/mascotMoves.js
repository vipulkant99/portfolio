import { SECTION_IDS } from "./pages";

const MOVE_TIME = 2050;
const FIRST_MOVE = 2200;

// The small moves: on the closed stack one mascot at a time in a random order,
// at once when you point at it or its layer, and once when its layer opens.
export function createMascotMoves({ seats, isResting }) {
  let moving = -1;
  let waiting = [];
  let lastHovered = -1;
  let lastOpened = -1;
  let moveTimer = 0;
  let openTimer = 0;
  let turnTimer = setTimeout(takeTurn, FIRST_MOVE);

  function play(section) {
    const seat = seats[section];
    if (!seat || seat.classList.contains("mascot-play")) return;

    seats.forEach((other) => other.classList.remove("mascot-play"));
    seat.classList.add("mascot-play");
    moving = section;
    clearTimeout(moveTimer);
    moveTimer = setTimeout(() => {
      seat.classList.remove("mascot-play");
      moving = -1;
    }, MOVE_TIME);
  }

  function takeTurn() {
    turnTimer = setTimeout(takeTurn, 3000 + Math.random() * 1000);
    if (!isResting() || document.hidden || moving >= 0) return;

    if (!waiting.length) {
      waiting = SECTION_IDS.map((_, i) => i).sort(() => Math.random() - 0.5);
    }
    play(waiting.pop());
  }

  return {
    // Called on every frame with the section numbers, or -1
    update(hovered, opened) {
      if (hovered !== lastHovered) {
        lastHovered = hovered;
        if (opened < 0) play(hovered);
      }
      if (opened !== lastOpened) {
        lastOpened = opened;
        clearTimeout(openTimer);
        if (opened >= 0) openTimer = setTimeout(() => play(opened), 650);
      }
    },

    destroy() {
      clearTimeout(moveTimer);
      clearTimeout(openTimer);
      clearTimeout(turnTimer);
      seats.forEach((seat) => seat.classList.remove("mascot-play"));
    },
  };
}
