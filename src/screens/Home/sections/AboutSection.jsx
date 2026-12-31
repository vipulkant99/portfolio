import { AiOutlineTool } from "react-icons/ai";
import { BsPersonCircle } from "react-icons/bs";
import { MovingCards } from "../Components/MovingCards";
import { BackendStacks, FrontendStacks } from "../../../util/constants";
import { ScrollAnimation } from "../../ScrollAnimation";

function AboutSection() {

  return (
    <div
      id="about"
      className="relative flex min-h-screen flex-col overflow-hidden bg-white dark:bg-black"
    >
      <ScrollAnimation>
        <div className="mt-28 flex flex-wrap items-center justify-center gap-2 px-4 sm:px-8 md:px-16">
          <BsPersonCircle className="h-16 w-16 text-indigo-600 sm:h-20 sm:w-20 dark:text-indigo-400" />
          <h1 className="font-space-grotesk text-center text-3xl tracking-normal text-slate-800 sm:text-4xl sm:tracking-wide md:text-5xl lg:text-6xl dark:text-slate-100">
            About
          </h1>
        </div>
        <p className="font-inter mt-8 px-4 text-center text-slate-800 sm:px-12 md:px-20 dark:text-slate-300">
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
          className="mx-16 mt-16 flex flex-wrap items-center justify-center gap-2"
        >
          <AiOutlineTool className="h-16 w-16 text-indigo-600 sm:h-20 sm:w-20 dark:text-indigo-400" />
          <h1 className="font-space-grotesk text-center text-3xl tracking-normal text-slate-800 sm:text-4xl sm:tracking-wide md:text-5xl lg:text-6xl dark:text-slate-100">
            Technical Skills
          </h1>
        </div>

        <div className="relative mt-10 flex w-full flex-col items-center justify-center overflow-hidden rounded-md antialiased">
          <MovingCards items={FrontendStacks} direction="right" speed="medium" />
          <MovingCards items={BackendStacks} direction="left" speed="medium" />
        </div>
      </ScrollAnimation>
    </div>
  );
}

export default AboutSection;
