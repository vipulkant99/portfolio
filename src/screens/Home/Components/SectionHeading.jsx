import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationControls,
  useInView,
  useReducedMotion,
} from "motion/react";
import {
  PiBriefcaseDuotone,
  PiCertificateDuotone,
  PiChatsCircleDuotone,
  PiGraduationCapDuotone,
  PiPaperPlaneTiltDuotone,
  PiRocketLaunchDuotone,
  PiStackDuotone,
  PiUserCircleDuotone,
} from "react-icons/pi";

// Flies out of the badge at the top right and comes back in at the bottom left
const flyThrough = {
  x: [0, 64, -64, 0],
  y: [0, -64, 64, 0],
  transition: {
    duration: 0.9,
    times: [0, 0.4, 0.401, 1],
    ease: ["easeIn", "linear", "easeOut"],
  },
};
const soft = { duration: 0.7, ease: "easeInOut" };

// from: where the icon starts when the section appears. hover: what it does on hover.
const icons = {
  About: {
    Icon: PiUserCircleDuotone,
    from: { scale: 0.4 },
    hover: { scale: [1, 1.22, 0.94, 1], transition: soft },
  },
  "Technical Skills": {
    Icon: PiStackDuotone,
    from: { y: -26 },
    hover: { y: [0, -9, 3, 0], scaleY: [1, 1.15, 0.9, 1], transition: soft },
  },
  Education: {
    Icon: PiGraduationCapDuotone,
    from: { y: -30, rotate: -25 },
    hover: { y: [0, -14, 0], rotate: [0, -22, 0], transition: soft },
  },
  Certifications: {
    Icon: PiCertificateDuotone,
    from: { scale: 0.4, rotate: -20 },
    hover: { rotate: [0, -12, 10, 0], scale: [1, 1.15, 1], transition: soft },
  },
  "Work Experience": {
    Icon: PiBriefcaseDuotone,
    from: { rotate: -30 },
    hover: { rotate: [0, -16, 13, -7, 0], transition: soft },
  },
  Projects: {
    Icon: PiRocketLaunchDuotone,
    from: { x: -34, y: 34 },
    hover: flyThrough,
  },
  Testimonials: {
    Icon: PiChatsCircleDuotone,
    from: { scale: 0.4, rotate: 15 },
    hover: { scale: [1, 1.18, 1], rotate: [0, -10, 8, 0], transition: soft },
  },
  "Let's Connect": {
    Icon: PiPaperPlaneTiltDuotone,
    from: { x: -36, y: 24 },
    hover: flyThrough,
  },
};
const rest = { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, scaleY: 1 };

export function SectionHeading({ title }) {
  const { Icon, from, hover } = icons[title];
  const ref = useRef(null);
  const controls = useAnimationControls();
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const still = useReducedMotion();

  useEffect(() => {
    if (still) controls.set(rest);
    else if (inView)
      controls.start({
        ...rest,
        transition: {
          type: "spring",
          stiffness: 110,
          damping: 11,
          delay: 0.25,
        },
      });
    else controls.set({ opacity: 0, ...from });
  }, [inView, still, controls, from]);

  return (
    <motion.div
      ref={ref}
      onHoverStart={() => !still && controls.start({ ...rest, ...hover })}
      className="group mx-auto flex w-fit cursor-default items-center justify-center gap-3 sm:gap-4"
    >
      <span className="h-16 w-16 shrink-0 rounded-full bg-linear-to-br from-glow via-line to-glow-soft p-0.5 shadow-[0_0_26px_-8px_var(--c-glow)] transition-shadow duration-300 group-hover:shadow-[0_0_34px_-2px_var(--c-glow)] sm:h-20 sm:w-20">
        <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-surface text-accent">
          <motion.span initial={{ opacity: 0, ...from }} animate={controls}>
            <Icon className="h-10 w-10 sm:h-12 sm:w-12" />
          </motion.span>
        </span>
      </span>
      <h1 className="font-space-grotesk text-3xl tracking-normal text-ink transition-colors duration-300 group-hover:text-accent sm:text-4xl sm:tracking-wide md:text-5xl lg:text-6xl">
        {title}
      </h1>
    </motion.div>
  );
}
