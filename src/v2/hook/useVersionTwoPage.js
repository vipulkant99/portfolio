import { useLayoutEffect } from "react";
import { saveVersion, VERSION_TWO } from "../../util/version";

// Gives the whole browser page the version 2 colour while it is open. See
// html.v2-page in v2.css.
export function useVersionTwoPage() {
  useLayoutEffect(() => {
    saveVersion(VERSION_TWO);

    const page = document.documentElement;
    const matchBrowserBars = () => {
      document.querySelector('meta[name="theme-color"]').content =
        getComputedStyle(page).getPropertyValue("--c-page").trim();
    };

    page.classList.add("v2-page");
    matchBrowserBars();

    return () => {
      page.classList.remove("v2-page");
      matchBrowserBars();
    };
  }, []);
}
