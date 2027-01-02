import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Mascot from "../../../mascot/Mascot";

const NAMES = ["professional", "penguin", "astronaut"];
const TURN_TIME = 3800;

// The layer colours of version 2
const RING =
  "conic-gradient(#e9ad3b, #1f6b5a, #f0e0c3, #c9452c, #2b5c88, #e2a18a, #e9ad3b)";

// The mascot shows inside the circle, and outside it only above the middle and
// where the hand waves. Safari hides whatever leaves the clipped box, so that
// box is three times the button, with the button in the middle. Sizes are parts
// of that box: 0 to 1.
function PeekShape() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <clipPath id="peek-shape" clipPathUnits="objectBoundingBox">
        <circle cx="0.5" cy="0.5" r="0.1617" />
        <rect width="1" height="0.5" />
        <rect x="0.533" y="0.333" width="0.467" height="0.28" />
      </clipPath>
    </svg>
  );
}

// Round button to version 2. The mascots take turns to peek out and wave.
// raised: move up to make room for the back-to-top button.
function VersionTwoButton({ raised, onClick }) {
  const [turn, setTurn] = useState(0);
  const reduceMotion = useReducedMotion();
  const name = NAMES[turn % NAMES.length];

  useEffect(() => {
    if (reduceMotion) return;

    const timer = setInterval(() => {
      if (!document.hidden) setTurn((current) => current + 1);
    }, TURN_TIME);

    return () => clearInterval(timer);
  }, [reduceMotion]);

  return (
    <div
      className={`fixed right-6 bottom-6 z-40 transition-transform duration-500 ease-[cubic-bezier(0.3,1.5,0.4,1)] motion-reduce:transition-none ${
        raised ? "-translate-y-[62px] sm:-translate-y-[78px]" : ""
      }`}
    >
      <PeekShape />
      <button
        type="button"
        aria-label="Try version 2 of this site"
        className="group relative block h-12 w-12 animate-hop cursor-pointer rounded-full outline-offset-4 hover:[animation-play-state:paused] motion-reduce:animate-none sm:h-16 sm:w-16"
        onClick={onClick}
      >
        <span className="absolute -inset-[3px] animate-ring-pulse rounded-full shadow-[0_0_0_2px_#e9ad3b] motion-reduce:animate-none motion-reduce:opacity-0" />
        <span
          className="absolute -inset-[3px] animate-[spin_5s_linear_infinite] rounded-full group-hover:[animation-duration:1.3s] motion-reduce:animate-none"
          style={{ background: RING }}
        />
        <span className="absolute inset-px rounded-full bg-linear-160 from-[#f9e9c4] to-[#e9ad3b] shadow-[inset_0_2px_5px_#fff8]" />

        <span className="pointer-events-none absolute -inset-full [clip-path:url(#peek-shape)]">
          <span className="absolute inset-1/3">
            <AnimatePresence mode="wait">
              <motion.span
                key={turn}
                className="mascot-play absolute inset-0 [--mascot-wave-count:2] [--mascot-wave-delay:0.35s]"
                initial={reduceMotion ? false : { y: "150%" }}
                animate={{ y: 0 }}
                exit={{
                  y: "150%",
                  transition: { duration: 0.35, ease: "easeIn" },
                }}
                transition={{ duration: 0.6, ease: [0.3, 1.45, 0.4, 1] }}
              >
                <Mascot
                  name={name}
                  pose="about"
                  viewBox="-66 -134 132 132"
                  className="absolute -top-[44%] -left-[28%] h-[150%] w-[150%] max-w-none drop-shadow-[0_0_1px_rgba(255,250,238,0.9)]"
                />
              </motion.span>
            </AnimatePresence>
          </span>
        </span>

        <span className="absolute -right-[9px] -bottom-[5px] rounded-[10px] bg-[#c9452c] px-[7px] pt-0.5 pb-[3px] text-xs leading-tight font-bold text-white shadow-[0_3px_8px_-2px_#0008]">
          V2
        </span>
      </button>
    </div>
  );
}

export default VersionTwoButton;
