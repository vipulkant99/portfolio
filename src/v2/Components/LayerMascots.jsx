import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Mascot from "../../mascot/Mascot";
import { SECTIONS } from "../util/pages";

const FALL_TIME = 220;
const NEXT_MASCOT = 55;

// One mascot on the edge of its layer. When another one is chosen, the old one
// drops off the edge and the new one lands.
function SeatedMascot({ name, pose, delay }) {
  const [shown, setShown] = useState(name);
  const [phase, setPhase] = useState("");
  const jumpRef = useRef(null);

  useEffect(() => {
    if (name === shown) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (calm.matches) {
      setShown(name);
      return;
    }

    const fall = setTimeout(() => setPhase("is-falling"), delay);
    const land = setTimeout(() => {
      setShown(name);
      setPhase("is-above");
    }, delay + FALL_TIME);

    return () => {
      clearTimeout(fall);
      clearTimeout(land);
    };
  }, [name, shown, delay]);

  useLayoutEffect(() => {
    if (phase !== "is-above") return;
    // Reading the size makes the browser start from the place above
    jumpRef.current.getBoundingClientRect();
    setPhase("");
  }, [phase]);

  return (
    <div ref={jumpRef} className={`mascot-jump ${phase}`}>
      <Mascot name={shown} pose={pose} />
    </div>
  );
}

// createLayers moves the seats along the edges
function LayerMascots({ name, isOpen, onOpen, onHover }) {
  return (
    <div className="mascots" aria-hidden="true">
      {SECTIONS.map(({ id }, i) => (
        <div
          key={id}
          className="mascot-seat"
          style={{ "--mascot-delay": `${i * -0.83}s` }}
          onClick={() => !isOpen && onOpen(id)}
          onMouseEnter={() => !isOpen && onHover(id)}
          onMouseLeave={() => onHover(null)}
        >
          <SeatedMascot
            name={name}
            pose={id}
            delay={isOpen ? 0 : i * NEXT_MASCOT}
          />
        </div>
      ))}
    </div>
  );
}

export default LayerMascots;
