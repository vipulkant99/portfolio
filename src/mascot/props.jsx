import { COLORS } from "./colors";
import { Both, Inside, Line, Moving } from "./parts";

// What a mascot wears or has floating beside it on each layer

function GraduationCap() {
  return (
    <Moving name="cap" y={8}>
      <path d="M-17 -2V8Q0 17 17 8V-2Z" fill="#8a2a1a" />
      <polygon points="0,-15 36,-3 0,9 -36,-3" fill={COLORS.red} />
      <polygon points="0,-15 36,-3 0,-1 -36,-3" fill="#fff" opacity=".2" />
      <Line d="M0 -3L27 1" color={COLORS.paper} width={3} />
      <Moving name="tassel" x={27} y={1}>
        <Line d="M27 1V15" color={COLORS.paper} width={3} />
        <ellipse cx="27" cy="18" rx="4" ry="5.6" fill={COLORS.paper} />
      </Moving>
    </Moving>
  );
}

function Headphones({ y, x, height }) {
  return (
    <>
      <Line
        d={`M${-x} ${y}C${-x - 3} ${y - height} ${x + 3} ${y - height} ${x} ${y}`}
        color={COLORS.yellow}
        width={6.5}
      />
      <Both>
        {(side) => (
          <>
            <rect
              x={side * (x + 1) - 8}
              y={y - 13}
              width="16"
              height="27"
              rx="7"
              fill={COLORS.red}
            />
            <rect
              x={side * (x + 1) - 3}
              y={y - 8}
              width="6"
              height="17"
              rx="3"
              fill="#f0a08e"
            />
          </>
        )}
      </Both>
    </>
  );
}

function Tie({ y }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <Moving name="tie">
        <polygon points="-5,0 5,0 3.4,7 -3.4,7" fill={COLORS.darkRed} />
        <polygon points="-3.4,7 3.4,7 6.6,27 0,34 -6.6,27" fill={COLORS.red} />
        <polygon points="0,7 3.4,7 6.6,27 0,34" fill={COLORS.darkRed} />
      </Moving>
    </g>
  );
}

function CertificateSign() {
  return (
    <>
      <rect x="-25" y="-32" width="50" height="62" rx="4" fill={COLORS.paper} />
      <rect
        x="-20"
        y="-27"
        width="40"
        height="52"
        rx="2"
        fill="none"
        stroke={COLORS.yellow}
        strokeWidth="2.6"
      />
      <Line
        d="M-11 -16H11M-11 -7H11M-11 2H-2"
        color={COLORS.navy}
        width={3.4}
      />
      <polygon points="8,16 4,40 14,34 24,40 20,16" fill={COLORS.red} />
      <Moving name="seal" x={14} y={15}>
        <circle cx="14" cy="15" r="11" fill={COLORS.yellow} />
        <circle cx="14" cy="15" r="5.4" fill={COLORS.paper} />
      </Moving>
      <Moving name="spark" x={20} y={8}>
        <path
          d="M20 -10Q21.5 6.5 38 8Q21.5 9.5 20 26Q18.5 9.5 2 8Q18.5 6.5 20 -10Z"
          fill="#fff"
        />
      </Moving>
    </>
  );
}

function BriefcaseSign() {
  return (
    <Moving name="briefcase">
      <Line
        d="M-10 -46V-52Q-10 -55 -7 -55H7Q10 -55 10 -52V-46"
        color="#4a2815"
        width={4.6}
      />
      <rect x="-29" y="-46" width="58" height="46" rx="6" fill="#9a5a30" />
      <path
        d="M-29 -40Q-29 -46 -23 -46H23Q29 -46 29 -40V-27Q0 -14 -29 -27Z"
        fill="#7a421f"
      />
      <rect
        x="-6"
        y="-27"
        width="12"
        height="11"
        rx="2.5"
        fill={COLORS.yellow}
      />
      <Line d="M-20 -4H20" color="#7a421f" width={2} />
    </Moving>
  );
}

function PhoneScreen({ y, children }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <rect x="-17.5" y="-31" width="35" height="62" fill={COLORS.paper} />
      {children}
    </g>
  );
}

function HomeScreen({ y }) {
  return (
    <PhoneScreen y={y}>
      <rect x="-17.5" y="-31" width="35" height="17" fill={COLORS.yellow} />
      <rect x="-13" y="-9" width="12" height="13" rx="3" fill={COLORS.red} />
      <rect x="1.5" y="-9" width="12" height="13" rx="3" fill={COLORS.green} />
      <Line d="M-11 12H11M-11 20H3" color={COLORS.navy} width={3.6} />
    </PhoneScreen>
  );
}

// The phone scrolls from the home screen to a second one and back to the first
function PhoneSign() {
  return (
    <>
      <rect x="-22" y="-37" width="44" height="74" rx="9" fill={COLORS.ink} />
      <Inside shape={<rect x="-17.5" y="-31" width="35" height="62" rx="5" />}>
        <Moving name="screen">
          <HomeScreen y={0} />
          <PhoneScreen y={62}>
            <rect
              x="-13"
              y="-26"
              width="26"
              height="24"
              rx="4"
              fill={COLORS.green}
            />
            <circle cx="0" cy="-14" r="6.5" fill={COLORS.paper} />
            <Line d="M-11 6H11M-11 13H6" color={COLORS.navy} width={3.6} />
            <rect
              x="-13"
              y="19"
              width="26"
              height="8"
              rx="4"
              fill={COLORS.red}
            />
          </PhoneScreen>
          <HomeScreen y={124} />
        </Moving>
      </Inside>
      <Line d="M-5 -34H5" color="#5b6a78" width={2} />
    </>
  );
}

function CodeSign() {
  return (
    <>
      <circle r="31" fill={COLORS.paper} />
      <circle r="27" fill={COLORS.yellow} />
      <Moving name="code-left">
        <Line d="M-9 -9L-18 0L-9 9" color={COLORS.ink} width={4.4} />
      </Moving>
      <Moving name="code-right">
        <Line d="M9 -9L18 0L9 9" color={COLORS.ink} width={4.4} />
      </Moving>
      <Moving name="code-slash">
        <Line d="M3.5 -12L-3.5 12" color={COLORS.ink} width={4.4} />
      </Moving>
    </>
  );
}

function QuoteSign() {
  return (
    <Moving name="bubble" x={-8} y={28}>
      <path
        d="M-22 -20H22Q30 -20 30 -12V8Q30 16 22 16H4L-8 28L-7 16H-22Q-30 16 -30 8V-12Q-30 -20 -22 -20Z"
        fill={COLORS.paper}
      />
      <Moving name="quote-1" x={-11} y={-2}>
        <path
          d="M-17 6V-3Q-17 -11 -7 -12V-7Q-11 -6 -11 -3H-6V6Z"
          fill={COLORS.red}
        />
      </Moving>
      <Moving name="quote-2" x={10} y={-2}>
        <path d="M4 6V-3Q4 -11 14 -12V-7Q10 -6 10 -3H15V6Z" fill={COLORS.red} />
      </Moving>
    </Moving>
  );
}

// The flap is drawn twice: once open behind the letter, once closed in front
function LetterSign() {
  return (
    <>
      <rect x="-33" y="-23" width="66" height="46" rx="5" fill="#cdbd9c" />
      <Moving name="flap-open" y={-22}>
        <path d="M-31 -22H31L3 4Q0 6 -3 4Z" fill="#d8c6a0" />
      </Moving>
      <Moving name="letter">
        <rect x="-25" y="-19" width="50" height="34" rx="3" fill="#fff" />
        <Line d="M-16 -11H16M-16 -4H6" color={COLORS.navy} width={3} />
      </Moving>
      <path
        d="M-33 -19L0 6L33 -19V18Q33 23 28 23H-28Q-33 23 -33 18Z"
        fill={COLORS.paper}
      />
      <Line d="M-30 20L-8 0M30 20L8 0" color="#cdbd9c" width={2.6} />
      <Moving name="flap-closed" y={-23}>
        <path
          d="M-33 -19Q-33 -23 -28 -23H28Q33 -23 33 -19L3 6Q0 8 -3 6Z"
          fill="#e4d3b0"
        />
        <circle cx="0" cy="4" r="8.5" fill={COLORS.red} />
        <circle cx="0" cy="4" r="3.4" fill="#e98a76" />
      </Moving>
    </>
  );
}

// The sign for each layer, and where it floats
const SIGNS = {
  certificates: { Sign: CertificateSign, y: -100, scale: 0.68, turn: 6 },
  experience: { Sign: BriefcaseSign, y: -79, scale: 0.78, turn: 0 },
  projects: { Sign: PhoneSign, y: -101, scale: 0.64, turn: 6 },
  skills: { Sign: CodeSign, y: -104, scale: 0.68, turn: 0, extraX: 6 },
  testimonials: { Sign: QuoteSign, y: -104, scale: 0.76, turn: 0 },
  contact: { Sign: LetterSign, y: -102, scale: 0.72, turn: -6 },
};

// cap and headphones say where those two sit, because every head is different.
// signX is how far from the body the sign floats.
function PoseProps({ pose, cap, headphones, signX = 70 }) {
  if (pose === "education") {
    return (
      <g transform={`translate(0 ${cap.y}) scale(${cap.scale})`}>
        <GraduationCap />
      </g>
    );
  }

  const item = SIGNS[pose];
  if (!item) return null;

  const { Sign, y, scale, turn, extraX = 0 } = item;

  return (
    <>
      {pose === "skills" && <Headphones {...headphones} />}
      <g
        transform={`translate(${signX + extraX} ${y}) rotate(${turn}) scale(${scale})`}
      >
        <Sign />
      </g>
    </>
  );
}

export { PoseProps, Tie };
