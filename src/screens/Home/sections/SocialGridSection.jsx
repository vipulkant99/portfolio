import React from "react";
import { SectionHeading } from "../Components/SectionHeading";
import { ScrollAnimation } from "../../ScrollAnimation";
import { socials } from "../../../util/constants";

// Desktop shows 3 cards on top and 2 centered below. On tablets the last card
// sits alone, so it is centered too.
const cardPosition = {
  3: "lg:col-start-2",
  4: "md:col-span-2 md:w-1/2 md:justify-self-center lg:w-auto lg:justify-self-stretch",
};

const SocialCard = ({ title, description, icon, index, href }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`group relative -mt-px -ml-px flex flex-col items-center border py-12 text-center transition-colors duration-300 lg:col-span-2 border-line ${cardPosition[index] ?? ""}`}
  >
    <div
      className="pointer-events-none absolute inset-0 h-full w-full bg-gradient-to-t from-accent/15 to-transparent opacity-0 transition duration-300 group-hover:opacity-100"
    />

    <div className="relative z-10 mb-6 px-10 text-ink">
      {icon}
    </div>

    <div className="relative z-10 mb-2 w-full px-10 text-xl font-semibold">
      <div className="absolute inset-y-0 left-0 h-8 w-1.5 rounded-tr-full rounded-br-full bg-line transition-all duration-300 group-hover:bg-accent" />
      <span className="font-space-grotesk inline-block text-ink transition-transform duration-300 group-hover:translate-x-3">
        {title}
      </span>
    </div>

    <p className="font-inter relative z-10 max-w-xs px-10 text-sm leading-relaxed text-muted">
      {description}
    </p>
  </a>
);

function SocialGridSection() {
  return (
    <section id="connect" className="relative py-20 overflow-hidden bg-page">
      <ScrollAnimation>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col items-center justify-center mb-12 text-center">
            <div className="mx-4 mt-16 flex flex-wrap items-center justify-center gap-2 md:mx-16">
                      <SectionHeading title="Let's Connect" />
                    </div>
            <p className="text-muted max-w-2xl pt-4 text-2xl">
              I'm open to interesting projects and collaborations. Feel free to reach out through any of these platforms.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 relative z-10 py-10">
            {socials.map((social, index) => (
              <SocialCard key={index} {...social} index={index} />
            ))}
          </div>
        </div>
      </ScrollAnimation>
    </section>
  );
}

export default SocialGridSection;
