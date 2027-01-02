import { useId } from "react";
import Astronaut from "./Astronaut";
import Penguin from "./Penguin";
import Professional from "./Professional";
import { FoldContext } from "./foldContext";
import "./mascot.css";

const MASCOTS = {
  professional: Professional,
  penguin: Penguin,
  astronaut: Astronaut,
};

// name: professional, penguin or astronaut
// pose: about (waves), education, certificates, experience, projects, skills,
//       testimonials, contact, or face (nothing worn or floating)
// Give it, or something around it, the class "mascot-play" to start the small
// animation of its pose.
function Mascot({
  name = "professional",
  pose = "face",
  viewBox = "-90 -130 180 180",
  className = "",
}) {
  const Drawing = MASCOTS[name];
  const foldId = `fold-${useId().replace(/\W/g, "")}`;

  return (
    <svg
      viewBox={viewBox}
      className={`mascot mascot-pose-${pose} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={foldId}>
          <stop offset=".5" stopColor="#000" stopOpacity="0" />
          <stop offset=".5" stopColor="#000" stopOpacity=".13" />
        </linearGradient>
      </defs>
      <FoldContext value={`url(#${foldId})`}>
        <Drawing pose={pose} />
      </FoldContext>
    </svg>
  );
}

export default Mascot;
