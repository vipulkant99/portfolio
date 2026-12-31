import { SectionHeading } from "../Components/SectionHeading";
import { ScrollAnimation } from "../../ScrollAnimation";
import { testimonialData } from "../../../util/constants";

import { motion } from "motion/react";

function TestimonialSection() {
  return (
    <div
      id="testimonial"
      className="relative flex flex-col overflow-hidden bg-page"
    >
      <ScrollAnimation>
        <div className="mx-4 mt-28 flex flex-wrap items-center justify-center gap-2 sm:mx-8 sm:mt-24 sm:gap-8 lg:mx-16">
          <SectionHeading title="Testimonials" />
        </div>
        <div className="mx-auto mt-16 mb-12 grid max-w-7xl grid-cols-1 gap-6 px-4 pt-3 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {testimonialData.map((data) => (
            <motion.div
              key={data.name}
              whileHover={{
                y: -10,
              }}
              className="card group flex h-full flex-col p-6"
            >
              <p className="font-inter leading-relaxed text-ink">{data.info}</p>
              <div className="mt-auto flex items-center gap-4 pt-6">
                <img
                  src={data.img}
                  alt={data.name}
                  className="h-14 w-14 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0 flex-grow">
                  <h3 className="font-space-grotesk text-xl font-bold text-ink transition-colors duration-300 group-hover:text-accent">
                    {data.name}
                  </h3>
                  <p className="font-inter text-sm font-medium text-accent">
                    {data.title}
                  </p>
                </div>
                <a
                  href={data.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0"
                >
                  <img
                    src="/socials/linkedin.svg"
                    alt={`${data.name} on LinkedIn`}
                    className="h-8 w-8 rounded-full object-contain"
                  />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </ScrollAnimation>
    </div>
  );
}

export default TestimonialSection;
