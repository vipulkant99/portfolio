import { PiArrowRightBold } from "react-icons/pi";
import { socials } from "../../util/constants";

function ContactSection() {
  return (
    <>
      <h2>Contact</h2>
      <div className="cards cards-top">
        {socials.map(({ title, description, href, icon }) => (
          <a
            key={title}
            className="glass-card contact-card"
            href={href}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-top">
              <span
                className={`contact-icon ${title === "Resume" ? "is-red" : ""}`}
                aria-hidden="true"
              >
                {icon}
              </span>
              <PiArrowRightBold />
            </span>
            <small>{title}</small>
            <h3>{description}</h3>
          </a>
        ))}
      </div>
    </>
  );
}

export default ContactSection;
