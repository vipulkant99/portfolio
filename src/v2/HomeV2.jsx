import { useRef, useState } from "react";
import { getSavedMascot, saveMascot } from "../mascot/mascots";
import { useDarkMode } from "../v1/Home/hook/useDarkMode";
import ClassicButton from "./Components/ClassicButton";
import Hero from "./Components/Hero";
import LayerLabels from "./Components/LayerLabels";
import LayerMascots from "./Components/LayerMascots";
import Sheet from "./Components/Sheet";
import TopBar from "./Components/TopBar";
import { useLayers } from "./hook/useLayers";
import { useLogos } from "./hook/useLogos";
import { useVersionTwoPage } from "./hook/useVersionTwoPage";
import { getTheme } from "./util/theme";
import "./v2.css";

// Version 2: every section is a layer of paper. Scroll or click to open one.
function HomeV2() {
  const rootRef = useRef(null);
  const sheetRef = useRef(null);
  const thumbRef = useRef(null);
  const wordsRef = useRef(null);
  const [mascot, setMascot] = useState(getSavedMascot);
  const { isDark } = useDarkMode();

  useVersionTwoPage();
  useLogos();
  const { view, openPage, hoverLayer } = useLayers({
    rootRef,
    sheetRef,
    thumbRef,
    wordsRef,
    isDark,
  });
  const isOpen = view.page !== "home";

  function changeMascot(name) {
    setMascot(name);
    saveMascot(name);
  }

  return (
    <div
      ref={rootRef}
      className={`v2 ${isDark ? "is-dark" : ""} ${isOpen ? "is-open" : ""}`}
    >
      {/* Safari takes the colour of its bottom bar from this strip */}
      <div
        className="safari-strip"
        style={{ backgroundColor: getTheme(isDark).layers.at(-1) }}
      />
      <canvas className="layers" />
      <Hero isOpen={isOpen} />
      <LayerMascots
        name={mascot}
        isOpen={isOpen}
        onOpen={openPage}
        onHover={hoverLayer}
      />
      <LayerLabels onOpen={openPage} onHover={hoverLayer} />
      <Sheet
        view={view}
        sheetRef={sheetRef}
        thumbRef={thumbRef}
        wordsRef={wordsRef}
        onOpen={openPage}
      />
      <TopBar
        mascot={mascot}
        onMascotChange={changeMascot}
        onHome={() => openPage("home")}
      />
      <ClassicButton />
    </div>
  );
}

export default HomeV2;
