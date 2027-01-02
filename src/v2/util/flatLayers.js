const FONT = '"DM Sans", system-ui';
const SHADOW = [
  [64, 0.05],
  [30, 0.07],
  [10, 0.1],
];

const toCss = (rgb) =>
  `rgb(${rgb.map((value) => Math.round(value * 255)).join(" ")})`;

// A simple version of the layers in plain colours, for browsers that can't run
// the shader. It lies on top of the real canvas and lets clicks through.
export function createFlatLayers(canvas) {
  const flat = document.createElement("canvas");
  flat.className = "layers is-flat";
  canvas.after(flat);

  const pen = flat.getContext("2d");
  let sharpness = 1;

  function resize() {
    sharpness = Math.min(2, window.devicePixelRatio);
    flat.width = Math.round(window.innerWidth * sharpness);
    flat.height = Math.round(window.innerHeight * sharpness);
  }
  resize();

  function drawName({ text, x, y, angle, size, top, color, opacity }) {
    pen.save();
    pen.translate(x, y);
    pen.rotate(angle);
    pen.globalAlpha = opacity;
    pen.fillStyle = color;
    pen.textBaseline = "middle";
    pen.font = `600 ${15.5 * size}px ${FONT}`;
    pen.fillText(text, -60 * size, top + 12.5 * size);
    pen.restore();
  }

  return {
    resize,

    // sheets: from the back to the front, each with its color, the points
    // along its edge, how visible it is, and its name
    draw({ page, sheets }) {
      const { innerWidth, innerHeight } = window;
      pen.setTransform(sharpness, 0, 0, sharpness, 0, 0);
      pen.fillStyle = toCss(page);
      pen.fillRect(0, 0, innerWidth, innerHeight);

      const far = innerWidth + innerHeight;
      for (const { color, edge, visible, name } of sheets) {
        if (visible <= 0) continue;
        pen.globalAlpha = visible;

        const line = new Path2D();
        edge.forEach(([x, y]) => line.lineTo(x, y));
        pen.strokeStyle = "#000";
        for (const [width, strength] of SHADOW) {
          pen.globalAlpha = visible * strength;
          pen.lineWidth = width;
          pen.stroke(line);
        }

        const area = new Path2D(line);
        area.lineTo(edge.at(-1)[0] + far, far * 2);
        area.lineTo(edge[0][0] - far, far * 2);
        pen.globalAlpha = visible;
        pen.fillStyle = toCss(color);
        pen.fill(area);

        pen.globalAlpha = visible * 0.3;
        pen.strokeStyle = "#fff";
        pen.lineWidth = 1.5;
        pen.stroke(line);

        if (name?.opacity > 0.01) drawName(name);
        pen.globalAlpha = 1;
      }
    },

    destroy: () => flat.remove(),
  };
}
