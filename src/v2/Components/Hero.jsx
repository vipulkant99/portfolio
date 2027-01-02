import DeckTitles from "./DeckTitles";

const isTouch =
  window.matchMedia("(hover: none)").matches || window.innerWidth < 600;

function Hero({ isOpen }) {
  return (
    <div className="hero">
      <h1>
        <span className="hero-line">
          <span>Vipul Kant</span>
        </span>
        <span className="hero-line">
          <span>Chaturvedi</span>
        </span>
      </h1>
      <DeckTitles paused={isOpen} />
      <p className="hero-hint">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 4v16M5.5 13.5L12 20l6.5-6.5" />
        </svg>
        {isTouch
          ? "Swipe up to open a layer, or tap one"
          : "Scroll to open the next layer, or click one"}
      </p>
    </div>
  );
}

export default Hero;
