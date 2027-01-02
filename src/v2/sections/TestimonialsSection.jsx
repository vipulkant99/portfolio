import { testimonialData } from "../../util/constants";

function TestimonialsSection() {
  return (
    <>
      <h2>Testimonials</h2>
      <div className="quotes">
        {testimonialData.map(({ name, title, img, info }) => (
          <blockquote key={name}>
            <p>{info}</p>
            <footer>
              <img src={img} alt="" decoding="async" />
              <span>
                <b>{name}</b>
                <small>{title}</small>
              </span>
            </footer>
          </blockquote>
        ))}
      </div>
    </>
  );
}

export default TestimonialsSection;
