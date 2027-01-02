import { PiArrowRightBold } from "react-icons/pi";
import { projectDetails } from "../../util/constants";
import { projectPage } from "../util/pages";

function ProjectsSection({ onOpen }) {
  return (
    <>
      <h2>Projects</h2>
      <div className="project-grid">
        {projectDetails.map(({ title, image }, i) => (
          <button
            key={title}
            type="button"
            className="project-card glass-card"
            onClick={() => onOpen(projectPage(i))}
          >
            <span className="project-picture">
              <img src={image} alt="" decoding="async" />
            </span>
            <b>
              {title}
              <PiArrowRightBold />
            </b>
          </button>
        ))}
      </div>
    </>
  );
}

export default ProjectsSection;
