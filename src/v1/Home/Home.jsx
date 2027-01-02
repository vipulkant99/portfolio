import { useEffect, useState } from "react";
import Header from "./Components/Header";
import AboutSection from "./sections/AboutSection";
import EducationSection from "./sections/EducationSection";
import CertificatesSection from "./sections/CertificatesSection";
import WorkSection from "./sections/WorkSection";
import HeroSection from "./sections/HeroSection";
import ProjectSection from "./sections/ProjectSection";
import TestimonialSection from "./sections/TestimonialSection";
import { HiArrowNarrowUp } from "react-icons/hi";
import FooterSection from "./sections/FooterSection";
import SocialGridSection from "./sections/SocialGridSection";
import VersionTwoButton from "./Components/VersionTwoButton";
import { saveVersion, VERSION_ONE } from "../../util/version";
import { useDarkMode } from "./hook/useDarkMode";

function Home() {
  useEffect(() => saveVersion(VERSION_ONE), []);

  const [activeSection, setActiveSection] = useState("");
  const [currentProject, setCurrentProject] = useState(null);
  const { isDark } = useDarkMode();
  let isTop = activeSection !== "hero";

  useEffect(() => {
    const sections = [
      "hero",
      "about",
      "education",
      "certificates",
      "experience",
      "projects",
      "testimonial",
      "contact",
    ];

    // Shrink the detection area to a line across the middle of the screen, so
    // the active section is whichever one crosses it, however tall it is.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        className={`${
          currentProject
            ? "pointer-events-none overflow-hidden blur-sm select-none"
            : ""
        }`}
      ></div>
      <div className={isDark ? "dark bg-page" : ""}>
        <Header
          className={`${currentProject ? "hidden" : ""}`}
          activeSection={activeSection}
        />
        <div>
          <section
            id="hero"
            className="flex min-h-screen items-center justify-center bg-page sm:h-screen"
          >
            <HeroSection />
          </section>

          <section id="about">
            <AboutSection />
          </section>

          <section id="education">
            <EducationSection />
          </section>

          <section id="certificates">
            <CertificatesSection />
          </section>

          <section id="experience">
            <WorkSection />
          </section>

          <section id="projects" className="min-h-screen">
            <ProjectSection
              currentProject={currentProject}
              setCurrentProject={setCurrentProject}
            />
          </section>
          <section id="testimonial">
            <TestimonialSection />
          </section>

          <section id="contact">
            <SocialGridSection />
          </section>

          <VersionTwoButton raised={isTop} />

          {isTop && (
            <button
              type="button"
              aria-label="Back to top"
              className="group fixed right-6 bottom-6 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border glow-hover border-line bg-btn p-1 text-btn-ink sm:h-16 sm:w-16"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <HiArrowNarrowUp
                size={36}
                className="transition duration-300 group-hover:-translate-y-1 group-hover:text-glow"
              />
            </button>
          )}
          <div className="top-0 z-0 h-0.5 w-full bg-gradient-to-r from-line via-glow to-line" />
          <FooterSection />
        </div>
      </div>
    </>
  );
}

export default Home;
