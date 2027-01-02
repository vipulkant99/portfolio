export const clamp = (value, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export const lerp = (from, to, amount) => from + (to - from) * amount;

// How far to move this frame, so a movement takes as long on every screen.
// left: the part of the way that is still left after one second.
export const pace = (left, seconds) => 1 - Math.pow(left, seconds);
