import { useState } from "react";
import { BackendStacks, FrontendStacks } from "../../util/constants";
import LogoTile from "../Components/LogoTile";
import SkillWires from "../Components/SkillWires";

const LISTS = [
  { title: "Frontend", skills: FrontendStacks },
  { title: "Backend", skills: BackendStacks },
];

// The parts of an app, and the skills that light up when you pick one.
// main: shown on the part itself    place: where it stands on the map
const PARTS = [
  {
    title: "Frontend",
    note: "What people see, tap and use.",
    main: ["Flutter", "React.js"],
    others: [
      "Dart",
      "Javascript",
      "TypeScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Next.js",
    ],
    place: { left: 0, top: "28%" },
  },
  {
    title: "Backend",
    note: "The logic and APIs behind every screen.",
    main: ["Node.js", "Express.js"],
    others: [
      "Javascript",
      "TypeScript",
      "Python",
      "Firebase",
      "Supabase",
      "Docker",
      "GCP",
      "Linux",
    ],
    place: { left: "36%", top: "28%" },
  },
  {
    title: "Data",
    note: "Where everything is stored and found again.",
    main: ["PostgreSQL", "Mongo DB"],
    others: ["MySQL", "Firebase", "Supabase"],
    place: { left: "72%", top: 0 },
  },
  {
    title: "GenAI",
    note: "Language models put to work inside an app.",
    main: ["OpenAI API", "LangChain"],
    others: ["Python"],
    place: { left: "72%", bottom: 0 },
  },
];

const getLogo = (name) =>
  [...FrontendStacks, ...BackendStacks].find((skill) => skill.name === name)
    .src;

function SkillsSection() {
  const [picked, setPicked] = useState(0);
  const part = PARTS[picked];
  const isUsed = (name) =>
    part.main.includes(name) || part.others.includes(name);

  return (
    <>
      <div className="skills-intro">
        <h2>Technical Skills</h2>
        <div className="skills-note">
          <p key={part.title}>{part.note}</p>
        </div>
      </div>

      <div className="skill-map">
        <SkillWires />
        {PARTS.map(({ title, main, place }, i) => (
          <button
            key={title}
            type="button"
            className={`skill-part glass-card ${i === picked ? "is-on" : ""}`}
            aria-pressed={i === picked}
            style={place}
            onClick={() => setPicked(i)}
          >
            <span className="skill-icons">
              {main.map((name) => (
                <LogoTile key={name} src={getLogo(name)} />
              ))}
            </span>
            <b>{title}</b>
            <small>{main.join(", ")}</small>
          </button>
        ))}
      </div>

      <div className="skill-lists">
        {LISTS.map(({ title, skills }) => (
          <div key={title}>
            <h3>{title}</h3>
            <div>
              {skills.map(({ name, src }) => (
                <span
                  key={name}
                  className={`skill-chip ${isUsed(name) ? "is-on" : ""}`}
                >
                  <LogoTile src={src} />
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default SkillsSection;
