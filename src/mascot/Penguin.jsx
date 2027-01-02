import { COLORS } from "./colors";
import { Both, Eye, Eyes, Folded, Line, Moving } from "./parts";
import { PoseProps, Tie } from "./props";

function Foot({ side }) {
  const x = side * 12;

  return (
    <Moving name={side < 0 ? "leg-left" : "leg-right"} x={x}>
      <Line d={`M${x} 0V12`} color="#d9701f" width={7} />
      <path d={`M${x} 9L${x + 12} 26Q${x} 31 ${x - 12} 26Z`} fill="#e5812a" />
    </Moving>
  );
}

function Wing({ side }) {
  return (
    <path
      d={`M${side * 33} -52C${side * 50} -34 ${side * 50} -14 ${side * 42} -4C${side * 34} -14 ${side * 30} -34 ${side * 33} -52Z`}
      fill="#122840"
    />
  );
}

function Scarf() {
  return (
    <>
      <path d="M-32 -56Q0 -40 32 -56L33 -46Q0 -30 -33 -46Z" fill={COLORS.red} />
      <polygon points="12,-42 24,-45 27,-20 15,-18" fill={COLORS.darkRed} />
    </>
  );
}

function CollarAndTie() {
  return (
    <>
      <polygon points="0,-50 -15,-55 -11,-40" fill="#fff" />
      <polygon points="0,-50 15,-55 11,-40" fill="#fff" />
      <Tie y={-48} />
    </>
  );
}

function Penguin({ pose }) {
  return (
    <>
      <Both>{(side) => <Foot side={side} />}</Both>
      <g className="mascot-body">
        <Folded
          d="M0 -110C33 -110 35 -74 36 -36C37 -8 24 4 0 4C-24 4 -37 -8 -36 -36C-35 -74 -33 -110 0 -110Z"
          fill={COLORS.navy}
        />
        <Wing side={-1} />
        {pose === "about" ? (
          <Moving name="wave" x={33} y={-46}>
            <g transform="rotate(-112 33 -48)">
              <Wing side={1} />
            </g>
          </Moving>
        ) : (
          <Wing side={1} />
        )}

        {/* Belly, face, eyes and beak */}
        <path
          d="M0 -46C22 -46 25 -24 22 -10C18 1 8 2 0 2C-8 2 -18 1 -22 -10C-25 -24 -22 -46 0 -46Z"
          fill={COLORS.paper}
        />
        <path
          d="M0 -90C6 -99 27 -98 26 -78C25 -60 12 -54 0 -54C-12 -54 -25 -60 -26 -78C-27 -98 -6 -99 0 -90Z"
          fill={COLORS.paper}
        />
        <Eyes>
          <Both>{(side) => <Eye x={side * 12} y={-78} />}</Both>
        </Eyes>
        <polygon points="-9,-71 9,-71 0,-60" fill="#e5812a" />
        <polygon points="0,-71 9,-71 0,-60" fill="#c4641a" />

        {pose === "experience" ? <CollarAndTie /> : <Scarf />}
        <PoseProps
          pose={pose}
          cap={{ y: -107, scale: 1 }}
          headphones={{ y: -77, x: 34, height: 52 }}
        />
      </g>
    </>
  );
}

export default Penguin;
