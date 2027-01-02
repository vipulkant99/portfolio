// The mascots visitors can choose from. face: the part of the drawing that
// fills a round button.
export const MASCOT_LIST = [
  { name: "professional", label: "Professional", face: "-47 -126 94 94" },
  { name: "penguin", label: "Penguin", face: "-46 -121 92 92" },
  { name: "astronaut", label: "Astronaut", face: "-52 -130 104 104" },
];

const KEY = "mascot";

export function getSavedMascot() {
  const saved = localStorage.getItem(KEY);
  const isKnown = MASCOT_LIST.some((mascot) => mascot.name === saved);
  return isKnown ? saved : MASCOT_LIST[0].name;
}

export const saveMascot = (name) => localStorage.setItem(KEY, name);
