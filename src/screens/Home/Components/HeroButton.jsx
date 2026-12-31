import { motion } from "motion/react";
import { useDarkMode } from "../hook/useDarkMode";

function HeroButton({ className, children, onClick, disabled }) {
  const { isDark } = useDarkMode();
  return (
    <motion.button
      whileHover={
        !disabled
          ? {
              boxShadow: isDark
                ? "0px 10px 25px color-mix(in srgb, var(--c-glow) 30%, transparent)"
                : "0px 10px 25px color-mix(in srgb, var(--c-glow) 80%, transparent)",
              //y: -20,
            }
          : {}
      }
      whileTap={{
        y: [0, 30],
      }}
      style={{
        translateZ: 100,
        willChange: "transform, opacity",
      }}
      transition={{
        duration: 0.3,
        ease: "easeInOut",
      }}
      onClick={onClick}
      disabled={disabled}
      className={`group relative rounded-lg bg-btn font-bold text-btn-ink shadow-[0px_1px_2px_0px_rgba(255,255,255,0.1)_inset,0px_-1px_2px_0px_rgba(255,255,255,0.1)_inset] ${className}`}
    >
      <span
        className={`font-space-grotesk transition-colors duration-300 ${disabled ? "" : "group-hover:text-glow"}`}
      >
        {children}
      </span>
      <span className="absolute inset-x-0 bottom-px mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-glow to-transparent"></span>
      <span
        className={`absolute inset-x-0 bottom-px mx-auto h-[4px] w-full bg-gradient-to-r from-transparent via-glow to-transparent opacity-0 blur-sm transition-opacity duration-300 ${disabled ? "" : "group-hover:opacity-100"}`}
      ></span>
    </motion.button>
  );
}

export default HeroButton;
