// Draws all layers in one go, for every pixel: from the front to the back, and
// it stops at the first sheet that covers the pixel.
// Each list has one value per sheet (see SHEETS in layerLayout.js).
//
// colors: the page, then every sheet      visible: is the sheet there
// base: where the sheet rests             lifted: raised under the mouse
// floorNumber: how deep in the stack      glow: light pools on an open sheet
// labelAt, labelOn: place of the name     labelLight: white or dark letters
// labelStretch, labelSlope: the letters follow the wave
export const LAYER_SHADER = `#version 300 es
precision highp float;
out vec4 result;

uniform vec2 resolution;
uniform float time;
uniform vec2 mouse;

uniform vec3 colors[11];
uniform float base[10], floorNumber[10], visible[10], lifted[10], glow[10];
uniform float labelAt[10], labelOn[10], labelLight[10];
uniform float labelStretch[10], labelSlope[10];
uniform sampler2D labels;

uniform vec2 light;
uniform float opened, shade, tiltCos, tiltSin;
uniform float waviness, waveTightness, depth, liftHeight, swell, lightAlong;
uniform float labelSize;

float random(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(
    mix(random(i), random(i + vec2(1, 0)), f.x),
    mix(random(i + vec2(0, 1)), random(i + vec2(1, 1)), f.x),
    f.y
  );
}

void main() {
  float s = max(resolution.x / 1440., resolution.y / 900.);
  vec2 p = (vec2(gl_FragCoord.x, resolution.y - gl_FragCoord.y) - resolution * .5) / s;
  float px = 1. / s;
  vec2 toLight = p - light;
  float nearLight = exp(-dot(toLight, toLight) / (250. * 250.)) * (1. - opened);

  // u runs along the layers, v runs down the stack
  float u = p.x * tiltCos + p.y * tiltSin;
  float v = -p.x * tiltSin + p.y * tiltCos;

  float grain = 1. + (noise(vec2(u * .9, v * .9)) + noise(vec2(u * .28, v * 2.2)) - 1.) * .020;
  vec3 c = vec3(0);
  float through = 1.; // how much of the sheets behind still shows
  float uncovered = 1.; // the same for the names, which get no shadow
  float letter = 0.;
  vec3 letterColor = vec3(0);

  for (int i = 9; i >= 0; i--) {
    if (visible[i] < .002) continue;

    // The wavy edge: d is how far this pixel is inside the sheet
    float f = floorNumber[i];
    float shift = (6. + f * 4.) * depth;
    float uu = u + mouse.x * shift;
    float vv = v + mouse.y * shift * .6;
    float height = 52. - f * 2.5;
    float k = (.0036 + .0003 * f) * waveTightness;
    float wave1 = uu * k + f * .20 + time * .16;
    float wave2 = uu * k * 2.1 + f * .26 - time * .11;
    float z = (uu - lightAlong) / 230.;
    float bump = lifted[i] * swell * exp(-z * z);
    float edge = base[i] + waviness * (height * sin(wave1) + 17. * sin(wave2))
      - lifted[i] * liftHeight - bump;
    float slope = waviness * (height * k * cos(wave1) + 17. * k * 2.1 * cos(wave2))
      + bump * 2. * z / 230.;
    float d = (vv - edge) / sqrt(1. + slope * slope);
    float cover = smoothstep(-px * .8, px * .8, d);

    // The shadow falls up, on the sheets behind
    float reach = 1. + lifted[i] * .9;
    float outside = max(-d, 0.);
    float shadow = outside > 520. * reach ? 1. : 1. - shade * visible[i] * (
      .34 * exp(-outside / (7. * reach)) +
      .30 * exp(-outside / (30. * reach)) +
      .16 * exp(-outside / (95. * reach))
    );
    if (cover <= 0.) {
      through *= shadow;
      continue;
    }
    float inside = max(d, 0.);

    // The sheet itself
    vec3 b = colors[i + 1];
    float crest = .5 + .5 * sin(wave1 + 1.35);
    vec3 sheet = b * (1. + .06 * (crest - .5) * 2.);
    sheet *= 1.045 - mix(.14, .04, opened) * smoothstep(0., 150., d);

    // Two slow pools of light on the open sheet, so the glass has something to hold
    if (glow[i] > .01) {
      vec2 pool1 = p - vec2(430. + 90. * sin(time * .11), -90. + 70. * cos(time * .09));
      vec2 pool2 = p - vec2(-330. + 110. * cos(time * .08), 210. + 50. * sin(time * .13));
      sheet = mix(sheet, b * 1.20 + .045, glow[i] * .80 * exp(-dot(pool1, pool1) / (380. * 380.)));
      sheet = mix(sheet, b * .84, glow[i] * .75 * exp(-dot(pool2, pool2) / (360. * 360.)));
    }

    // Light that follows the mouse, a rolled lit edge, and a little paper grain
    sheet += (b * .16 + .014) * nearLight * (1. - .65 * opened) * (.5 + .9 * lifted[i]);
    sheet += (.55 + .45 * crest) * vec3(1., .98, .95)
      * (.10 * exp(-inside / 5.) + .055 * exp(-inside / 26.)) * (1. + .9 * nearLight);
    sheet += (.35 + .65 * crest) * .30 * smoothstep(1.7, .2, abs(d - 1.1) / max(px, .6))
      * (.3 + b) * (1. + 1.4 * nearLight);
    sheet *= grain;

    // The name is printed on its own sheet, so the next sheet always covers it
    vec2 q = vec2(
      (uu - labelAt[i]) * labelStretch[i] + d * labelSlope[i],
      d - mix(7., 1.6, opened)
    ) / labelSize + vec2(62., 0.);
    if (labelOn[i] > .01 && q.x > 0. && q.x < 128. && q.y > 0. && q.y < 24.) {
      vec2 spot = vec2(q.x / 128., (float(i) + q.y / 24.) / 10.);
      float ink = textureLod(labels, spot, log2(8. * px / labelSize) - .7).r;
      float print = ink * labelOn[i] * cover * uncovered;
      if (print > letter) {
        letter = print;
        letterColor = labelLight[i] > .5 ? vec3(.985) : vec3(.075, .09, .10);
      }
    }

    c += through * cover * sheet;
    through *= (1. - cover) * shadow;
    uncovered *= 1. - cover;
    if (cover >= 1.) break;
  }

  // The page behind
  if (through > 0.) {
    vec3 page = colors[0] * (1.03 - .10 * smoothstep(-500., 300., v));
    page *= 1. + .018 * sin(u * .004 + 1.);
    page += (colors[0] * .10 + .012) * nearLight * (1. - opened);
    c += through * page;
  }

  c = mix(c, letterColor, letter * .95);
  c += (random(gl_FragCoord.xy) - .5) * .009;
  result = vec4(clamp(c, 0., 1.), 1);
}`;
