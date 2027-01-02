import { useEffect, useRef, useState } from "react";

// The lines between the parts of the skill map, with dots that travel along
// them. They are drawn in real pixels, so the dots stay round at any size.
// The dots start in the past: one that waits for its turn would show in the
// top left corner.
function SkillWires() {
  const ref = useRef(null);
  const [{ width, height }, setSize] = useState({ width: 0, height: 0 });
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const middle = height / 2;
  const split = (part) =>
    `M${width * 0.64} ${middle}C${width * 0.69} ${middle} ${width * 0.67} ${height * part} ${width * 0.72} ${height * part}`;
  const wires = [
    `M${width * 0.28} ${middle}H${width * 0.36}`,
    split(0.22),
    split(0.78),
  ];

  return (
    <svg ref={ref} aria-hidden="true">
      {width > 0 &&
        wires.map((path, i) => (
          <g key={i}>
            <path d={path} fill="none" stroke="var(--muted)" strokeWidth="2" />
            {!calm && (
              <circle r="4.5" fill="var(--ink)">
                <animateMotion
                  dur={i ? "2.2s" : "1.5s"}
                  begin={`${i * -0.35}s`}
                  repeatCount="indefinite"
                  path={path}
                />
              </circle>
            )}
          </g>
        ))}
    </svg>
  );
}

export default SkillWires;
