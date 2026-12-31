import { RiCloseCircleLine } from "react-icons/ri";
import { AnimatedTooltip } from "./AnimatedTooltip";
function SingleProject({ currentProject, onClick, ref }) {
  return (
    <div className="fixed inset-0 z-50 flex h-full w-full items-center justify-center overflow-hidden bg-black/50 backdrop-blur-sm">
      <div
        ref={ref}
        className="mx-4 flex w-full max-w-[500px] flex-col rounded-2xl border border-line bg-surface"
      >
        <div className="relative w-full">
          <img
            src={currentProject.image}
            alt={currentProject.title}
            className="h-48 w-full rounded-t-2xl border-b border-line object-fill sm:h-64"
          />
          <button
            type="button"
            aria-label="Close"
            className="absolute top-3 right-3 z-10 cursor-pointer rounded-full bg-btn text-btn-ink"
            onClick={onClick}
          >
            <RiCloseCircleLine size={32} />
          </button>
        </div>
        <div className="flex flex-grow flex-col px-6 pt-6">
          <h3 className="font-space-grotesk text-2xl font-bold text-ink">
            {currentProject.title}
          </h3>
          <p className="pt-2 text-sm leading-relaxed text-muted">
            {currentProject.info}
          </p>
        </div>
        <div className="mx-6 my-6 flex flex-wrap gap-2">
          <AnimatedTooltip items={currentProject.techStack} />
        </div>
      </div>
    </div>
  );
}

export default SingleProject;
