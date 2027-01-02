import { useEffect, useRef } from "react";
import { useDarkMode } from "../v1/Home/hook/useDarkMode";
import { playBurst } from "./burst";

// Circles that open out of a button. center: the middle of the button
function ColorBurst({ to, center }) {
  const canvasRef = useRef(null);
  const { isDark } = useDarkMode();

  useEffect(
    () => playBurst(canvasRef.current, { to, isDark, center }),
    [to, isDark, center],
  );

  return (
    <canvas ref={canvasRef} className="fixed inset-0 z-50 h-full w-full" />
  );
}

export default ColorBurst;
