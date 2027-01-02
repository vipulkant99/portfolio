import { aboutDetails, aboutIntro } from "../../util/constants";

const FACTS = [
  { title: "3+ years", text: "Building mobile and web applications" },
  {
    title: "HouzeGuru",
    text: "Flutter apps and Node.js services for A Wise Home",
  },
  { title: "Applied GenAI", text: "LLM-based systems and RAG pipelines" },
];

function AboutSection() {
  return (
    <>
      <h2>About</h2>
      <div>
        <p className="about-lead">{aboutIntro}</p>
        <p className="about-details">{aboutDetails}</p>
        <div className="cards about-facts">
          {FACTS.map(({ title, text }) => (
            <div key={title} className="glass-card">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default AboutSection;
