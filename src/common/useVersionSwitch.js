import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { BURST_TIME } from "./burst";

// Opens the other version after the colour burst. Show <ColorBurst> while
// burstCenter is set, and call openFrom with the button that was pressed.
export function useVersionSwitch(path) {
  const [burstCenter, setBurstCenter] = useState(null);
  const reduceMotion = useReducedMotion();
  const navigate = useNavigate();

  useEffect(() => {
    if (!burstCenter) return;
    const timer = setTimeout(() => navigate(path), BURST_TIME);
    return () => clearTimeout(timer);
  }, [burstCenter, navigate, path]);

  function openFrom(button) {
    if (reduceMotion) {
      navigate(path);
      return;
    }

    const box = button.getBoundingClientRect();
    setBurstCenter({
      x: box.left + box.width / 2,
      y: box.top + box.height / 2,
    });
  }

  return { burstCenter, openFrom };
}
