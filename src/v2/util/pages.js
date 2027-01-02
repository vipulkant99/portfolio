import { projectDetails } from "../../util/constants";

// The sections, from the top layer to the bottom one. The ids are also the
// names of the mascot poses.
export const SECTIONS = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "certificates", label: "Certificates" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

export const SECTION_IDS = SECTIONS.map((section) => section.id);

// A page is "home", a section id, or one open project: "project-0", "project-1"
export const projectPage = (index) => `project-${index}`;

export const projectIndex = (page) =>
  page.startsWith("project-") ? Number(page.slice(8)) : -1;

export const sectionIndex = (page) =>
  SECTION_IDS.indexOf(projectIndex(page) < 0 ? page : "projects");

// Where a page stands between the others, to know if we go up or down
export const pageOrder = (page) =>
  sectionIndex(page) + (projectIndex(page) + 1) / 20;

// The page one scroll further (1) or back (-1), or undefined at both ends
export function neighbourPage(page, direction) {
  const project = projectIndex(page);

  if (project >= 0) {
    const next = project + direction;
    if (next < 0) return "projects";
    return next < projectDetails.length ? projectPage(next) : "skills";
  }

  const order = ["home", ...SECTION_IDS];
  return order[order.indexOf(page) + direction];
}
