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
      className="scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]"
      style={{
        "--animation-duration": `${items.length * secondsPerCard[speed]}s`,
        "--animation-direction": direction === "left" ? "forwards" : "reverse",
      }}
    >
      <ul
        className={`animate-scroll flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4 ${
          pauseOnHover ? "[&:hover]:[animation-play-state:paused]" : ""
        }`}
      >
        {/* The list is shown twice so the loop has no visible gap */}
        {[...items, ...items].map((item, index) => (
          <li
            className="flex w-fit items-center gap-2 rounded-2xl bg-white p-2 shadow-md shadow-gray-100"
            key={index}
            aria-hidden={index >= items.length}
          >
            <img src={item.src} alt={item.name} className="h-10 w-10" />
            <h3 className="font-space-grotesk text-2xl tracking-wide">
              {item.name}
            </h3>
          </li>
        ))}
      </ul>
    </div>
  );
};
