// Seconds each card takes, so rows of any length move at the same speed
const secondsPerCard = { fast: 1.25, normal: 2.5, medium: 5 };

export const MovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
}) => {
  return (
    <div
      className="scroller relative z-20 -my-3 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)] hover:z-30"
      style={{
        "--animation-duration": `${items.length * secondsPerCard[speed]}s`,
        "--animation-direction": direction === "left" ? "forwards" : "reverse",
      }}
    >
      <ul
        className={`skill-row flex w-max min-w-full shrink-0 animate-scroll flex-nowrap gap-4 py-7 ${
          pauseOnHover ? "hover:[animation-play-state:paused]" : ""
        }`}
      >
        {/* The list is shown twice so the loop has no visible gap */}
        {[...items, ...items].map((item, index) => (
          // The li stays still and the tile inside lifts, so it can't slip out from under the mouse
          <li
            className="group/tile shrink-0"
            key={index}
            aria-hidden={index >= items.length}
          >
            <div className="skill-tile flex w-fit items-center gap-2 rounded-2xl bg-white p-2 shadow-md shadow-gray-100 transition duration-300 group-hover/tile:[box-shadow:0_0_0_2px_var(--c-glow),0_6px_20px_-2px_var(--c-glow)] motion-safe:group-hover/tile:-translate-y-1.5">
              <img
                src={item.src}
                alt={item.name}
                className="h-10 w-10 transition-transform duration-300 motion-safe:group-hover/tile:scale-110"
              />
              {/* The tile is white in both themes, so its text is always dark */}
              <h3 className="font-space-grotesk text-2xl tracking-wide text-[#151a23]">
                {item.name}
              </h3>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
