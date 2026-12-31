import { motion } from "motion/react";
import { SectionHeading } from "./SectionHeading";

// One heading with its own line and cards. The width is fixed, so opening a
// card never changes the size or position of the others.
export function Timeline({ title, children }) {
  return (
    <div className="mx-auto w-full max-w-3xl md:max-w-[56rem] md:pl-32">
      <div className="flex flex-wrap items-center justify-center gap-2 md:-ml-32">
        <SectionHeading title={title} />
      </div>
      <div className="mt-12 space-y-10 border-l-2 border-line pl-6 md:pl-10">
        {children}
      </div>
    </div>
  );
}

export function TimelineItem({
  start,
  title,
  time,
  company,
  action,
  children,
}) {
  return (
    <div className="relative">
      <div className="mb-3 text-3xl font-semibold text-ink md:absolute md:top-3 md:-left-40 md:mb-0 md:w-24 md:text-right">
        {start}
      </div>
      <div className="absolute top-2.5 -left-[33px] h-4 w-4 rounded-full bg-accent md:top-6 md:-left-[49px]" />
      <motion.div
        whileHover={{ y: -10 }}
        className="card group w-full px-6 py-4"
      >
        <div className="flex flex-col justify-between gap-1 lg:flex-row lg:items-baseline lg:gap-4">
          <h3 className="text-2xl font-bold text-ink transition-colors duration-300 group-hover:text-accent lg:text-[1.7rem]">
            {title}
          </h3>
          <span className="text-base whitespace-nowrap text-muted">{time}</span>
        </div>
        <div className="mt-3 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
          <span className="text-lg font-semibold text-accent">{company}</span>
          {action}
        </div>
        {children}
      </motion.div>
    </div>
  );
}
