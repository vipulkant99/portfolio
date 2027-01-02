import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createLayers } from "../util/createLayers";
import { createPageScroll } from "../util/pageScroll";
import { neighbourPage, pageOrder } from "../util/pages";

const LEAVE_TIME = 170;

// Connects React with the moving layers: which page is open, which one is
// leaving, and every way to get to another one.
// rootRef: the version 2 page    sheetRef: the box for the words
// thumbRef: its scroll bar       wordsRef: the words of the open page
export function useLayers({ rootRef, sheetRef, thumbRef, wordsRef, isDark }) {
  const [view, setView] = useState({ id: 0, page: "home", direction: 1 });
  const pageRef = useRef("home");
  const layersRef = useRef(null);
  const scrollRef = useRef(null);

  // direction: 1 is down the stack, -1 is up. When scrolling up you arrive at
  // the end of the words.
  const openPage = useCallback(
    (page, scrolled = 0) => {
      const before = pageRef.current;
      if (page === before) return;
      pageRef.current = page;

      const isBack = before !== "home" && pageOrder(page) < pageOrder(before);
      const words = wordsRef.current;
      const leaving = page !== "home" &&
        words && {
          page: before,
          width: words.clientWidth,
          height: words.clientHeight,
        };

      setView((current) => ({
        id: current.id + 1,
        page,
        direction: scrolled || (isBack ? -1 : 1),
        startAtEnd: scrolled < 0,
        leaving: leaving && { ...leaving, id: current.id },
      }));
    },
    [wordsRef],
  );

  useLayoutEffect(() => {
    const layers = createLayers({
      root: rootRef.current,
      isDark: document.documentElement.classList.contains("dark"),
      onOpen: openPage,
    });
    const scroll = createPageScroll({
      sheet: sheetRef.current,
      thumb: thumbRef.current,
      onStep(direction) {
        const next = neighbourPage(pageRef.current, direction);
        if (next) openPage(next, direction);
        return Boolean(next);
      },
    });
    layersRef.current = layers;
    scrollRef.current = scroll;

    return () => {
      layers.destroy();
      scroll.destroy();
    };
  }, [rootRef, sheetRef, thumbRef, openPage]);

  useLayoutEffect(() => layersRef.current.setDark(isDark), [isDark]);

  useLayoutEffect(() => {
    layersRef.current.show(view.page);
    scrollRef.current.setWords(wordsRef.current, view.startAtEnd);
  }, [view.id, view.page, view.startAtEnd, wordsRef]);

  // The old words fade out first
  useEffect(() => {
    if (!view.leaving) return;
    const timer = setTimeout(
      () => setView((current) => ({ ...current, leaving: null })),
      LEAVE_TIME,
    );
    return () => clearTimeout(timer);
  }, [view.leaving]);

  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && openPage("home");
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openPage]);

  const hoverLayer = useCallback((id) => layersRef.current.hover(id), []);

  return { view, openPage, hoverLayer };
}
