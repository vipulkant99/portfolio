import { useState } from "react";

import HeroButton from "../Components/HeroButton";
import { Timeline, TimelineItem } from "../Components/Timeline";
import { WorkTimeline } from "../../../util/constants";
import { ScrollAnimation } from "../../ScrollAnimation";

function WorkSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="relative flex flex-col overflow-hidden bg-page">
      <ScrollAnimation>
        <div className="mt-28 mb-8 px-4 sm:px-8">
          <Timeline title="Work Experience">
            {WorkTimeline.map((item) => {
              const isOpen = openIndex === item.index;
              return (
                <TimelineItem
                  key={item.index}
                  start={item.start}
                  title={item.title}
                  time={item.time}
                  company={item.company}
                  action={
                    <HeroButton
                      className="flex h-10 shrink-0 items-center justify-center px-4 text-lg whitespace-nowrap"
                      onClick={() => setOpenIndex(isOpen ? null : item.index)}
                    >
                      {isOpen ? "Show Less" : "Show More"}
                    </HeroButton>
                  }
                >
                  {isOpen && (
                    <ul className="mt-5 list-outside list-disc space-y-2 border-t border-line pt-5 pl-5 text-ink marker:text-accent">
                      {item.content.map((desc) => (
                        <li key={desc}>{desc}</li>
                      ))}
                    </ul>
                  )}
                </TimelineItem>
              );
            })}
          </Timeline>
        </div>
      </ScrollAnimation>
    </div>
  );
}

export default WorkSection;
