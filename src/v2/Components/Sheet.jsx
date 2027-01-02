import { projectDetails } from "../../util/constants";
import { projectIndex } from "../util/pages";
import AboutSection from "../sections/AboutSection";
import CertificatesSection from "../sections/CertificatesSection";
import ContactSection from "../sections/ContactSection";
import EducationSection from "../sections/EducationSection";
import ProjectDetailSection from "../sections/ProjectDetailSection";
import ProjectsSection from "../sections/ProjectsSection";
import SkillsSection from "../sections/SkillsSection";
import TestimonialsSection from "../sections/TestimonialsSection";
import WorkSection from "../sections/WorkSection";

const CONTENT = {
  about: AboutSection,
  education: EducationSection,
  certificates: CertificatesSection,
  experience: WorkSection,
  projects: ProjectsSection,
  skills: SkillsSection,
  testimonials: TestimonialsSection,
  contact: ContactSection,
};

function PageContent({ page, onOpen }) {
  const index = projectIndex(page);
  if (projectDetails[index]) {
    return <ProjectDetailSection index={index} onOpen={onOpen} />;
  }

  const Content = CONTENT[page];
  return <Content onOpen={onOpen} />;
}

// The words of the open layer. createLayers gives the box its place, size and
// colours, createPageScroll moves the words.
function Sheet({ view, sheetRef, thumbRef, wordsRef, onOpen }) {
  const { id, page, direction, leaving } = view;
  const isHome = page === "home";
  const kind = projectIndex(page) < 0 ? page : "project";

  const words = [
    leaving && { ...leaving, isLeaving: true },
    !isHome && { id, page },
  ].filter(Boolean);

  return (
    <main ref={sheetRef} className={`sheet sheet-${kind}`} hidden={isHome}>
      {words.map(({ id, page, isLeaving, width, height }) => (
        <div
          key={id}
          ref={isLeaving ? undefined : wordsRef}
          tabIndex={-1}
          className={`sheet-scroll ${isLeaving ? "is-leaving" : ""}`}
          style={{
            width,
            height,
            "--enter-from": direction < 0 ? "-30px" : "30px",
            "--leave-to": direction < 0 ? "22px" : "-22px",
          }}
        >
          <div className="sheet-content">
            <PageContent page={page} onOpen={onOpen} />
          </div>
        </div>
      ))}
      <i ref={thumbRef} className="sheet-thumb" />
    </main>
  );
}

export default Sheet;
