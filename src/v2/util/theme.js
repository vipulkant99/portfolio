// The Poster colours: the page behind, then one colour for each section
const LIGHT = {
  page: "#f4ecdc",
  layers: [
    "#e9ad3b",
    "#1f6b5a",
    "#f0e0c3",
    "#c9452c",
    "#1d3a5c",
    "#e2a18a",
    "#2b5c88",
    "#17222d",
  ],
};

// The same at night: each layer keeps its own colour, only deeper
const DARK = {
  page: "#0c0f13",
  layers: [
    "#835609",
    "#135041",
    "#3b414a",
    "#93301f",
    "#1c3960",
    "#874330",
    "#1f4e78",
    "#262b33",
  ],
};

export const getTheme = (isDark) => (isDark ? DARK : LIGHT);

// "#ffffff" to [1, 1, 1]
export const toRgb = (hex) =>
  [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);

export const mixColors = (from, to, amount) =>
  from.map((value, i) => value + (to[i] - value) * amount);

// How bright a colour looks to the eye, 0 to 1. A layer is drawn a little
// darker than its own colour, so that is counted in.
export function brightness(rgb) {
  const [r, g, b] = rgb.map((value) => {
    const part = value * 0.98;
    return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// True when dark text reads better on this colour than white text
export function needsDarkText(rgb) {
  const light = brightness(rgb) + 0.05;
  return light / 0.0575 > 1.05 / light;
}

// The text, lines and glass on an open sheet
export function sheetColors(rgb) {
  return needsDarkText(rgb)
    ? {
        "--ink": "#11181b",
        "--muted": "rgba(17, 24, 27, 0.84)",
        "--line": "rgba(17, 24, 27, 0.17)",
        "--card-a": "rgba(255, 255, 255, 0.44)",
        "--card-b": "rgba(255, 255, 255, 0.17)",
        "--card-glow": "rgba(255, 255, 255, 0.22)",
        "--rim": "rgba(255, 255, 255, 0.95)",
        "--accent": "#11181b",
      }
    : {
        "--ink": "#ffffff",
        "--muted": "rgba(255, 255, 255, 0.86)",
        "--line": "rgba(255, 255, 255, 0.17)",
        "--card-a": "rgba(255, 255, 255, 0.17)",
        "--card-b": "rgba(255, 255, 255, 0.055)",
        "--card-glow": "rgba(255, 255, 255, 0.05)",
        "--rim": "rgba(255, 255, 255, 0.62)",
        "--accent": "#ffffff",
      };
}
