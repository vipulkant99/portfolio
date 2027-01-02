import { cubicBezier } from "motion/react";
import { VERSION_ONE, VERSION_TWO } from "../util/version";

// These circles grow over the page, one after another. The last one has the
// page colour of the version that opens.
const CIRCLES = ["#e9ad3b", "#1f6b5a", "#c9452c", "#1d3a5c"];
const PAGE_COLORS = {
  [VERSION_ONE]: { light: "#ffffff", dark: "#0b0c11" },
  [VERSION_TWO]: { light: "#f4ecdc", dark: "#0c0f13" },
};

const GROW_TIME = 520;
const NEXT_CIRCLE = 65;
export const BURST_TIME = GROW_TIME + CIRCLES.length * NEXT_CIRCLE + 20;

const ease = cubicBezier(0.6, 0, 0.3, 1);

// Draws the burst on a canvas that fills the window. One canvas is much lighter
// for a phone than five huge circles. Returns a function that stops it.
export function playBurst(canvas, { to, isDark, center }) {
  const { innerWidth, innerHeight } = window;
  const sharpness = Math.min(2, window.devicePixelRatio);
  const colors = [...CIRCLES, PAGE_COLORS[to][isDark ? "dark" : "light"]];
  const reach = Math.hypot(
    Math.max(center.x, innerWidth - center.x),
    Math.max(center.y, innerHeight - center.y),
  );

  canvas.width = innerWidth * sharpness;
  canvas.height = innerHeight * sharpness;
  const pen = canvas.getContext("2d");
  pen.scale(sharpness, sharpness);

  const startedAt = performance.now();
  let frame = requestAnimationFrame(draw);

  function draw(time) {
    const passed = time - startedAt;
    colors.forEach((color, i) => {
      const part = (passed - i * NEXT_CIRCLE) / GROW_TIME;
      if (part <= 0) return;
      pen.fillStyle = color;
      pen.beginPath();
      pen.arc(
        center.x,
        center.y,
        ease(Math.min(1, part)) * (reach + 4),
        0,
        Math.PI * 2,
      );
      pen.fill();
    });
    if (passed < BURST_TIME) frame = requestAnimationFrame(draw);
  }

  return () => cancelAnimationFrame(frame);
}
