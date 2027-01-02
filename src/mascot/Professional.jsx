import { COLORS } from "./colors";
import {
  Arms,
  Both,
  Eye,
  Eyes,
  Folded,
  Hands,
  Inside,
  Legs,
  Line,
  Moving,
} from "./parts";
import { PoseProps } from "./props";

const SKIN = "#cf9670";
const HAIR = "#1b1a20";
const BLAZER = "#bcc5cd";
const SLEEVE = "#98a4af";
const GLASSES = "#4a5560";

function LongTie() {
  return (
    <>
      <polygon points="-4.5,-43 4.5,-43 3,-37 -3,-37" fill={COLORS.darkRed} />
      <polygon points="-3,-37 3,-37 6,-8 -6,-8" fill={COLORS.red} />
      <polygon points="0,-37 3,-37 6,-8 0,-8" fill={COLORS.darkRed} />
    </>
  );
}

function Blazer({ pose }) {
  return (
    <>
      <Folded
        d="M-9 -50H9C22 -48 29 -36 29 3H-29C-29 -36 -22 -48 -9 -50Z"
        fill={BLAZER}
      />
      <polygon points="-13,-52 13,-52 0,-16" fill="#fff" />

      {/* The tie stays inside the shirt opening, also while it swings */}
      <Inside shape={<polygon points="-13,-54 13,-54 0,-16" />}>
        {pose === "experience" ? (
          <Moving name="tie" y={-43}>
            <LongTie />
          </Moving>
        ) : (
          <LongTie />
        )}
      </Inside>

      <Line d="M0 -16C1.5 -9 1.5 -4 1 2.5" color="#85929d" width={1.5} />
      <polygon
        points="-13,-51 -19,-43.5 -15.5,-38.5 -20,-34 0,-13 0,-18"
        fill="#d3dae0"
      />
      <polygon
        points="13,-51 19,-43.5 15.5,-38.5 20,-34 0,-13 0,-18"
        fill="#a7b2bc"
      />
      <circle cx="0" cy="-11" r="2.3" fill="#56626c" />
      <circle cx="-0.5" cy="-11.6" r="0.8" fill="#9fb0bb" />
      <polygon points="15.5,-27 23,-27 22,-22.5 16.5,-22.5" fill={COLORS.red} />
    </>
  );
}

function Glasses() {
  const lens = { y: -82, width: 22, height: 15, rx: 4 };

  return (
    <>
      <Both>
        {(side) => (
          <rect x={side * 15 - 11} {...lens} fill="#fff" fillOpacity=".3" />
        )}
      </Both>
      <Eyes>
        <Both>{(side) => <Eye x={side * 14.5} y={-74.5} size={3.9} />}</Both>
      </Eyes>
      <Both>
        {(side) => (
          <>
            <rect
              x={side * 15 - 11}
              {...lens}
              fill="none"
              stroke={GLASSES}
              strokeWidth="2"
            />
            <Line
              d={`M${side * 26} -77L${side * 33} -78.5`}
              color={GLASSES}
              width={2}
            />
          </>
        )}
      </Both>
      <Line d="M-4 -77Q0 -79.5 4 -77" color={GLASSES} width={2} />
    </>
  );
}

function Head() {
  return (
    <>
      <rect x="-8" y="-50" width="16" height="8" rx="4" fill="#b87f5b" />
      <Both>
        {(side) => (
          <ellipse cx={side * 34.5} cy="-73" rx="6" ry="8" fill={SKIN} />
        )}
      </Both>
      <path
        d="M0 -113C23 -113 34 -98 34 -77C34 -58 17 -39 0 -39C-17 -39 -34 -58 -34 -77C-34 -98 -23 -113 0 -113Z"
        fill={SKIN}
      />
      <path
        d="M-35 -72C-39 -98 -30 -119 -5 -121C16 -123 36 -113 36 -90C36 -83 35.5 -77 34.5 -72C31.5 -76 31 -84 29 -90C22 -92 15 -95 10 -99C0 -93 -18 -91 -28 -92C-31 -86 -32 -78 -35 -72Z"
        fill={HAIR}
      />
      <Line
        d="M10 -100C4 -109 -8 -113 -20 -110M15 -99C15 -107 9 -114 1 -116"
        color="#45434f"
        width={1.8}
      />
      <Both>
        {(side) => (
          <Line
            d={`M${side * 8} -85.5Q${side * 15} -89 ${side * 22} -85.5`}
            color={HAIR}
            width={2.6}
          />
        )}
      </Both>
      <Glasses />
      <Line d="M-3 -62.5Q0 -60.5 3 -62.5" color="#a06a48" width={2.2} />
      <Line d="M-7.5 -53Q0 -47.5 7.5 -53" color="#7c3f2e" width={2.6} />
    </>
  );
}

function Professional({ pose }) {
  const waving = pose === "about";

  return (
    <>
      {/* Drawn first, so the legs come out from behind the blazer */}
      <Legs color="#465468" shoe="#7a421f" />
      <g className="mascot-body">
        <Arms color={SLEEVE} hand={SKIN} width={11} waving={waving} />
        <Hands color={SKIN} y={-2} size={5.6} waving={waving} />
        <Blazer pose={pose} />
        <Head />
        <PoseProps
          pose={pose}
          cap={{ y: -116, scale: 0.98 }}
          headphones={{ y: -76, x: 36, height: 54 }}
        />
      </g>
    </>
  );
}

export default Professional;
