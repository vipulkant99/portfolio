import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";

import HeroButton from "../Components/HeroButton";
import { SectionHeading } from "../Components/SectionHeading";
import { ScrollAnimation } from "../../ScrollAnimation";
import { projectDetails } from "../../../util/constants";
import SingleProject from "../Components/SingleProject";
import { useOutsideClick } from "../hook/useOutsideClick";

function ProjectSection({ currentProject, setCurrentProject }) {
  const ref = useRef(null);
  //const id = useId();

  useEffect(() => {
    if (!currentProject) return;

    function onKeyDown(event) {
      if (event.key === "Escape") {
        setCurrentProject(null);
      }
    }

    // Freeze the page while the popup is open
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [currentProject, setCurrentProject]);

  useOutsideClick(ref, () => setCurrentProject(null));

  return (
    <>
      <AnimatePresence>
        {currentProject && typeof currentProject === "object" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 h-full w-full bg-black/20"
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {currentProject && typeof currentProject === "object" && (
          <SingleProject
            ref={ref}
            currentProject={currentProject}
            onClick={() => setCurrentProject(null)}
          />
        )}
      </AnimatePresence>
      <div
        id="projects"
        className="relative flex flex-col overflow-hidden bg-page"
      >
        <ScrollAnimation>
          <div className="mt-28 flex flex-wrap items-center justify-center gap-2 px-4 text-center sm:px-8 lg:px-16">
            <SectionHeading title="Projects" />
          </div>
          <div className="mx-auto mt-16 mb-12 grid max-w-7xl grid-cols-1 gap-6 px-4 pt-3 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
            {projectDetails.map((project, index) => {
              return (
                <motion.div
                  key={project.title}
                  whileHover={{
                    y: -10,
                  }}
                  onClick={() => setCurrentProject(project)}
                  className="card group mx-auto flex h-full w-full max-w-[400px] cursor-pointer flex-col overflow-hidden"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-48 w-full border-b border-line object-fill"
                  />
                  <div className="flex flex-grow flex-col items-start p-6">
                    <h3 className="font-space-grotesk text-2xl font-bold text-ink transition-colors duration-300 group-hover:text-accent">
                      {project.title}
                    </h3>
                    <p className="mt-2 mb-6 text-sm leading-relaxed text-muted">
                      {project.info}
                    </p>
                    <HeroButton
                      key={index}
                      className="mt-auto cursor-pointer px-4 py-2 text-lg"
                    >
                      Show More
                    </HeroButton>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </ScrollAnimation>
      </div>
    </>
  );
}

export default ProjectSection;
