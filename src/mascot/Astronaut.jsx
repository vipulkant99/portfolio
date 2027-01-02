import { use } from "react";
import { COLORS } from "./colors";
import { FoldContext } from "./foldContext";
import { Arms, Both, Folded, Hands, Legs, Line } from "./parts";
import { PoseProps, Tie } from "./props";

const SUIT = COLORS.paper;
const SLEEVE = "#d9cdb4";

// Nothing may stick out of the helmet where the cap or headphones sit
const NO_ANTENNA = ["face", "education", "skills"];

function ChestPanel() {
  return (
    <>
      <rect x="-13" y="-30" width="26" height="18" rx="5" fill={COLORS.navy} />
      <circle cx="-6" cy="-21" r="3" fill={COLORS.red} />
      <circle cx="3" cy="-21" r="3" fill={COLORS.yellow} />
    </>
  );
}

function Helmet() {
  const shading = use(FoldContext);

  return (
    <>
      <ellipse cy="-78" rx="40" ry="38" fill={SUIT} />
      <ellipse cy="-78" rx="40" ry="38" fill={shading} />
      <Both>
        {(side) => (
          <rect
            x={side * 41 - 5}
            y="-88"
            width="10"
            height="20"
            rx="4"
            fill={COLORS.red}
          />
        )}
      </Both>
      <rect
        x="-30"
        y="-100"
        width="60"
        height="42"
        rx="20"
        fill={COLORS.navy}
      />
      <g className="mascot-eyes">
        <path
          d="M-22 -84Q-20 -95 -6 -95L-15 -72Q-22 -74 -22 -84Z"
          fill="#fff"
          opacity=".35"
        />
        <ellipse cx="17" cy="-69" rx="4" ry="3" fill="#fff" opacity=".22" />
      </g>
    </>
  );
}

function Astronaut({ pose }) {
  const waving = pose === "about";

  return (
    <>
      <Legs color={SUIT} shoe={COLORS.red} width={15} x={13} />
      <g className="mascot-body">
        <rect x="-33" y="-50" width="66" height="44" rx="12" fill="#8b97a3" />
        <Arms color={SLEEVE} hand={COLORS.red} width={14} waving={waving} />
        <Folded
          d="M0 -52C17 -52 28 -20 28 3H-28C-28 -20 -17 -52 0 -52Z"
          fill={SUIT}
        />
        <Hands color={COLORS.red} y={-3} size={7} waving={waving} />
        {pose === "experience" ? <Tie y={-38} /> : <ChestPanel />}
        <rect x="-17" y="-44" width="34" height="8" rx="4" fill={COLORS.red} />
        <Helmet />

        {!NO_ANTENNA.includes(pose) && (
          <>
            <Line d="M22 -112L28 -122" color={SLEEVE} width={4} />
            <circle cx="29" cy="-124" r="4.5" fill={COLORS.yellow} />
          </>
        )}
        <PoseProps
          pose={pose}
          cap={{ y: -115, scale: 1.08 }}
          headphones={{ y: -77, x: 43, height: 54 }}
          signX={75}
        />
      </g>
    </>
  );
}

export default Astronaut;
