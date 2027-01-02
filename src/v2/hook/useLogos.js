import { useEffect } from "react";
import { BackendStacks, FrontendStacks } from "../../util/constants";

const WAIT = 1500;
const logos = []; // kept, so the browser does not forget them

// Loads the skill logos once the page is calm, so they are there when the
// Skills layer opens
export function useLogos() {
  useEffect(() => {
    if (logos.length) return;

    const timer = setTimeout(() => {
      for (const { src } of [...FrontendStacks, ...BackendStacks]) {
        const logo = new Image();
        logo.src = src;
        logos.push(logo);
      }
    }, WAIT);

    return () => clearTimeout(timer);
  }, []);
}
