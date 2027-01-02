import { isProjectSheet, SHEETS } from "./layerLayout";
import { SECTIONS } from "./pages";

const WIDTH = 1024;
const ROW = 192;
const FONT = '"DM Sans", system-ui';

// All layer names on one picture, a row for every sheet. The shader prints
// them on the layers.
export function drawLabels() {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = ROW * SHEETS.length;

  const pen = canvas.getContext("2d");
  pen.fillStyle = "#000";
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.fillStyle = "#fff";
  pen.textBaseline = "middle";

  SHEETS.forEach((id, i) => {
    if (isProjectSheet(i)) return;
    const { label } = SECTIONS.find((section) => section.id === id);
    pen.font = `600 124px ${FONT}`;
    const width = pen.measureText(label).width;
    if (width > 990) pen.font = `600 ${(124 * 990) / width}px ${FONT}`;
    pen.fillText(label, 16, i * ROW + 100);
  });

  return canvas;
}

export const hasLabelFont = () =>
  document.fonts.check(`600 124px ${FONT}`, "Testimonials");

export const loadLabelFont = () =>
  document.fonts.load(`600 124px ${FONT}`, "Testimonials");
