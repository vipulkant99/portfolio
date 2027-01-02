import { use, useId } from "react";
import { COLORS } from "./colors";
import { FoldContext } from "./foldContext";

// Small pieces every mascot is made of. In all drawings 0,0 is the middle of
// the edge the mascot sits on: the body goes up (minus), the legs hang down.

const SIDES = [-1, 1];

// Draws the same thing on the left (-1) and on the right (1)
function Both({ children }) {
  return SIDES.map((side) => <g key={side}>{children(side)}</g>);
}

function Line({ d, color, width }) {
  return (
    <path
      d={d}
      stroke={color}
      strokeWidth={width}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

// A shape with a darker right half, like folded paper
function Folded({ d, fill }) {
  const shading = use(FoldContext);

  return (
    <>
      <path d={d} fill={fill} />
      <path d={d} fill={shading} />
    </>
  );
}

// Hides whatever leaves the given shape. Each one needs an id of its own: Safari
// shows everything when the shape belongs to another mascot that is hidden.
function Inside({ shape, children }) {
  const id = `mascot-${useId().replace(/\W/g, "")}`;

  return (
    <>
      <clipPath id={id}>{shape}</clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </>
  );
}

// A piece that can move on its own. x,y is the point it turns around.
function Moving({ name, x = 0, y = 0, children }) {
  return (
    <g
      className={`mascot-${name}`}
      style={{ transformOrigin: `${x}px ${y}px` }}
    >
      {children}
    </g>
  );
}

function Eyes({ children }) {
  return (
    <g className="mascot-eyes">
      <g className="mascot-blink">{children}</g>
    </g>
  );
}

function Eye({ x, y, size = 4.6 }) {
  return (
    <>
      <ellipse cx={x} cy={y} rx={size} ry={size * 1.12} fill={COLORS.ink} />
      <circle
        cx={x + size * 0.35}
        cy={y - size * 0.4}
        r={size * 0.32}
        fill="#fff"
      />
    </>
  );
}

function Legs({ color, shoe, width = 13, x = 12 }) {
  const half = width / 2;

  return (
    <Both>
      {(side) => {
        const middle = side * x;
        const outside = middle + side * (half + 4);
        const inside = middle - side * half;

        return (
          <Moving name={side < 0 ? "leg-left" : "leg-right"} x={middle}>
            <rect
              x={middle - half}
              y="-6"
              width={width}
              height="28"
              rx="5"
              fill={color}
            />
            <path
              d={`M${outside} 30Q${outside} 19 ${middle} 19H${inside}V30Z`}
              fill={shoe}
            />
          </Moving>
        );
      }}
    </Both>
  );
}

// Both arms rest on the edge. When waving, the right one is up instead.
function Arms({ color, hand, width, waving }) {
  const resting = (side) => (
    <Line
      d={`M${side * 20} -32Q${side * 32} -20 ${side * 31} -3`}
      color={color}
      width={width}
    />
  );

  if (!waving) return <Both>{resting}</Both>;

  return (
    <>
      {resting(-1)}
      <Moving name="wave" x={21} y={-30}>
        <Line d="M21 -30L50 -50" color={color} width={width} />
        <circle cx="52" cy="-51.5" r={width * 0.62} fill={hand} />
      </Moving>
    </>
  );
}

// The hands that rest on the edge, drawn on top of the body
function Hands({ color, y, size, waving }) {
  return (
    <>
      <circle cx="-31" cy={y} r={size} fill={color} />
      {!waving && <circle cx="31" cy={y} r={size} fill={color} />}
    </>
  );
}

export { Arms, Both, Eye, Eyes, Folded, Hands, Inside, Legs, Line, Moving };
