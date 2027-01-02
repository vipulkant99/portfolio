import Astronaut from "./Astronaut";
import Penguin from "./Penguin";
import Professional from "./Professional";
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

  return (
    <svg
      viewBox={viewBox}
      className={`mascot mascot-pose-${pose} ${className}`}
      aria-hidden="true"
    >
      {/* Every mascot brings the same shapes, so a shared id is fine */}
      <defs>
        <linearGradient id="mascot-fold">
          <stop offset=".5" stopColor="#000" stopOpacity="0" />
          <stop offset=".5" stopColor="#000" stopOpacity=".13" />
        </linearGradient>
        <clipPath id="mascot-shirt">
          <polygon points="-13,-54 13,-54 0,-16" />
        </clipPath>
        <clipPath id="mascot-screen">
          <rect x="-17.5" y="-31" width="35" height="62" rx="5" />
        </clipPath>
      </defs>
      <Drawing pose={pose} />
    </svg>
  );
}

export default Mascot;
