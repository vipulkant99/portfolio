import { MovingCards } from "../Components/MovingCards";
import {
  aboutDetails,
  aboutIntro,
  BackendStacks,
  FrontendStacks,
} from "../../../util/constants";
import { SectionHeading } from "../Components/SectionHeading";
import { ScrollAnimation } from "../../ScrollAnimation";

function AboutSection() {
  return (
    <div
      className="relative flex min-h-screen flex-col overflow-hidden bg-page"
    >
      <ScrollAnimation>
        <div className="mt-28 flex flex-wrap items-center justify-center gap-2 px-4 sm:px-8 md:px-16">
          <SectionHeading title="About" />
        </div>
        <p className="mt-8 px-4 text-center font-inter text-ink sm:px-12 md:px-20">
          {aboutIntro} {aboutDetails}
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
