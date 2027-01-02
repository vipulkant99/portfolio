import { FaLinkedin } from "react-icons/fa6";
import { testimonialData } from "../../util/constants";

// The link in each card covers the whole card, see sections.css
function TestimonialsSection() {
  return (
    <>
      <h2>Testimonials</h2>
      <div className="quotes">
        {testimonialData.map(({ name, title, img, info, link }) => (
          <blockquote key={name}>
            <p>{info}</p>
            <footer>
              <img src={img} alt="" decoding="async" />
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                aria-label={`${name} on LinkedIn`}
              >
                <b>{name}</b>
                <small>{title}</small>
              </a>
              <FaLinkedin aria-hidden="true" />
            </footer>
          </blockquote>
        ))}
      </div>
    </>
  );
}

export default TestimonialsSection;
