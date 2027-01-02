const VERTEX_SHADER = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2. - 1., 0, 1);
}`;

const FRAMES_TO_SKIP = 60; // opening the page is always a little slow
const FRAMES_TO_MEASURE = 45;
const SLOW_FRAME = 0.024;

// Pixels per point. Phones have small screens with very fine pixels.
function getSharpness() {
  const finest = window.innerWidth < 900 ? 3 : 2;
  return Math.min(finest, window.devicePixelRatio);
}

// A canvas that fills the window and is painted by one shader.
// Returns null when the browser has no WebGL2.
export function createShaderCanvas(canvas, fragmentShader) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    powerPreference: "high-performance",
  });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);

  // The browser prepares the shader in the background. Asking for the result
  // too early would freeze the page.
  const background = gl.getExtension("KHR_parallel_shader_compile");
  let ready = false;
  let failed = false;
  const onLost = () => (failed = true);
  canvas.addEventListener("webglcontextlost", onLost);

  function isReady() {
    if (failed) return false;
    if (ready) return true;
    if (
      background &&
      !gl.getProgramParameter(program, background.COMPLETION_STATUS_KHR)
    ) {
      return false;
    }
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      failed = true;
      return false;
    }
    gl.useProgram(program);
    ready = true;
    return true;
  }

  const places = {};
  const place = (name) =>
    (places[name] ??= gl.getUniformLocation(program, name));

  let sharpness = getSharpness();
  const lowest = Math.min(sharpness, Math.max(0.8, sharpness / 2));
  let frames = -FRAMES_TO_SKIP;
  let duration = 0;
  let slowFrame = SLOW_FRAME;
  let before = null; // how it was before the last change
  let texture = null;

  function resize() {
    canvas.width = Math.round(window.innerWidth * sharpness);
    canvas.height = Math.round(window.innerHeight * sharpness);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  // Slow computers get fewer pixels, so the movement stays smooth. When that
  // does not help, the browser itself draws less often, like an iPhone in Low
  // Power Mode. Then the picture goes back to sharp.
  function keepSmooth(seconds) {
    if (document.hidden) return;
    frames += 1;
    if (frames <= 0) return;
    duration += seconds;
    if (frames < FRAMES_TO_MEASURE) return;

    const average = duration / frames;
    if (before && average > before.average * 0.88) {
      sharpness = before.sharpness;
      slowFrame = before.average * 1.3;
      before = null;
      resize();
    } else if (average > slowFrame && sharpness > lowest) {
      before = { average, sharpness };
      sharpness = Math.max(lowest, sharpness * 0.75);
      resize();
    } else {
      before = null;
    }
    frames = 0;
    duration = 0;
  }

  resize();

  return {
    resize,
    isReady,
    hasFailed: () => failed,

    fill([red, green, blue]) {
      gl.clearColor(red, green, blue, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
    },

    setNumber: (name, value) => gl.uniform1f(place(name), value),
    setPoint: (name, [x, y]) => gl.uniform2f(place(name), x, y),
    setNumbers: (name, values) => gl.uniform1fv(place(name), values),
    setColors: (name, values) => gl.uniform3fv(place(name), values),

    // The shader has one picture, so it needs no name
    setTexture(image) {
      if (texture) gl.deleteTexture(texture);
      texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image,
      );
      gl.generateMipmap(gl.TEXTURE_2D);

      const set = (key, value) => gl.texParameteri(gl.TEXTURE_2D, key, value);
      set(gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      set(gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      set(gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      const extra = gl.getExtension("EXT_texture_filter_anisotropic");
      if (extra) set(extra.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    },

    draw(seconds) {
      keepSmooth(seconds);
      gl.uniform2f(place("resolution"), canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },

    destroy() {
      canvas.removeEventListener("webglcontextlost", onLost);
      if (texture) gl.deleteTexture(texture);
      gl.deleteProgram(program);
    },
  };
}
