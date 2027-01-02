import { EducationTimeline } from "../../util/constants";
import GlideRows from "../Components/GlideRows";

const newestFirst = [...EducationTimeline].reverse();

function EducationSection() {
  return (
    <>
      <h2>Education</h2>
      <GlideRows className="rows-years">
        {newestFirst.map(({ time, degree, company }) => (
          <div key={degree} className="row">
            <b className="row-years">{time.replace(" - ", " – ")}</b>
            <h3>{degree}</h3>
            <p>{company}</p>
          </div>
        ))}
      </GlideRows>
    </>
  );
}

export default EducationSection;
