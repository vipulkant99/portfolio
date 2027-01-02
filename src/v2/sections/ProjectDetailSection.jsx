import { PiArrowRightBold, PiArrowULeftDownBold } from "react-icons/pi";
import { projectDetails } from "../../util/constants";
import LogoTile from "../Components/LogoTile";
import { projectPage } from "../util/pages";

function ProjectDetailSection({ index, onOpen }) {
  const { title, info, image, techStack } = projectDetails[index];
  const isLast = index === projectDetails.length - 1;

  return (
    <>
      <div className="project-text">
        <small>
          Project {index + 1} of {projectDetails.length}
        </small>
        <h2>{title}</h2>
        <p>{info}</p>

        <div className="project-tools">
          {techStack.map(({ name, src }) => (
            <span key={name} className="glass-card">
              <LogoTile src={src} />
              {name}
            </span>
          ))}
        </div>

        <div className="project-buttons">
          <button
            type="button"
            className="glass-card back-button"
            onClick={() => onOpen("projects")}
          >
            <PiArrowULeftDownBold />
            All projects
          </button>
          {!isLast && (
            <button
              type="button"
              className="glass-card"
              onClick={() => onOpen(projectPage(index + 1))}
            >
              Next
              <PiArrowRightBold />
            </button>
          )}
        </div>
      </div>

      <div className="glass-card project-frame">
        <img src={image} alt={`${title} screens`} decoding="async" />
      </div>
    </>
  );
}

export default ProjectDetailSection;
