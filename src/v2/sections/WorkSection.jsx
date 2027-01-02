import { WorkTimeline } from "../../util/constants";

function WorkSection() {
  return (
    <>
      <h2>Work Experience</h2>
      <div className="cards cards-two cards-top">
        {WorkTimeline.map(({ time, title, company, content }) => (
          <div key={company} className="glass-card job">
            <small>{time}</small>
            <h3>{title}</h3>
            <p>{company}</p>
            <ul>
              {content.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

export default WorkSection;
