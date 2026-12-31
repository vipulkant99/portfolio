import { Timeline, TimelineItem } from "../Components/Timeline";
import { EducationTimeline } from "../../../util/constants";
import { ScrollAnimation } from "../../ScrollAnimation";

function EducationSection() {
  return (
    <div className="relative flex flex-col overflow-hidden bg-page">
      <ScrollAnimation>
        <div className="mt-28 mb-8 px-4 sm:px-8">
          <Timeline title="Education">
            {/* Newest first, same as the work list */}
            {[...EducationTimeline].reverse().map((item) => (
              <TimelineItem
                key={item.degree}
                start={item.start}
                title={item.degree}
                time={item.time}
                company={item.company}
              />
            ))}
          </Timeline>
        </div>
      </ScrollAnimation>
    </div>
  );
}

export default EducationSection;
