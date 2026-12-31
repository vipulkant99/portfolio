import { MovingCards } from "../Components/MovingCards";
import { BackendStacks, FrontendStacks } from "../../../util/constants";
import { SectionHeading } from "../Components/SectionHeading";
import { ScrollAnimation } from "../../ScrollAnimation";

function AboutSection() {
  return (
    <div
      id="about"
      className="relative flex min-h-screen flex-col overflow-hidden bg-page"
    >
      <ScrollAnimation>
        <div className="mt-28 flex flex-wrap items-center justify-center gap-2 px-4 sm:px-8 md:px-16">
          <SectionHeading title="About" />
        </div>
        <p className="mt-8 px-4 text-center font-inter text-ink sm:px-12 md:px-20">
          Full-stack developer with 3+ years of experience building mobile and
          web applications, from the first screen to the backend behind it. I
          currently work at HouzeGuru, an early-stage consumer tech startup,
          where I build Flutter apps and Node.js services for A Wise Home, an
          AI-powered home management platform for Indian families. I work mainly
          with Flutter, Node.js and PostgreSQL, and I'm increasingly focused on
          backend engineering and applied GenAI, including LLM-based systems and
          RAG pipelines.
        </p>
        <div
          id="skills"
          className="mt-16 flex flex-wrap items-center justify-center gap-2 px-4"
        >
          <SectionHeading title="Technical Skills" />
        </div>

        <div className="relative mt-7 flex w-full flex-col items-center justify-center overflow-hidden rounded-md py-3 antialiased">
          <MovingCards
            items={FrontendStacks}
            direction="right"
            speed="medium"
          />
          <MovingCards items={BackendStacks} direction="left" speed="medium" />
        </div>
      </ScrollAnimation>
    </div>
  );
}

export default AboutSection;
