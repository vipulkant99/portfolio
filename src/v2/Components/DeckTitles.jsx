import { useEffect, useRef, useState } from "react";
import { jobTitles } from "../../util/constants";
import { useDarkMode } from "../../v1/Home/hook/useDarkMode";
import { getTheme, needsDarkText, toRgb } from "../util/theme";

const TURN_TIME = 2800;
const PLACES = ["is-first", "is-second", "is-third"];

// The newest title first, each on a card in the colour of a layer
const TITLES = [jobTitles[2], jobTitles[0], jobTitles[1]];
const LAYERS = [3, 1, 4];

// Three cards on a small stack. The first one keeps moving to the back.
function DeckTitles({ paused }) {
  const ref = useRef(null);
  const [turn, setTurn] = useState(0);
  const { isDark } = useDarkMode();
  const { layers } = getTheme(isDark);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (paused || calm.matches) return;

    const timer = setInterval(() => {
      // createLayers lets the page rest when nobody uses it
      if (document.hidden || ref.current.closest(".is-resting")) return;
      setTurn((current) => current + 1);
    }, TURN_TIME);

    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div
      ref={ref}
      className="hero-titles"
      role="img"
      aria-label={TITLES.join(", ")}
    >
      <div className="deck">
        {TITLES.map((title, i) => {
          const place = (i - (turn % 3) + 3) % 3;
          const color = layers[LAYERS[i]];
          const isGoingBack = turn > 0 && place === 2;

          return (
            <span
              key={title}
              className={`deck-card ${PLACES[place]} ${isGoingBack ? "is-going-back" : ""}`}
              style={{
                "--title-color": color,
                "--title-ink": needsDarkText(toRgb(color)) ? "#11181b" : "#fff",
              }}
            >
              <b>{title}</b>
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default DeckTitles;
