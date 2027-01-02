import { SECTIONS } from "../util/pages";

// The names are printed on the layers by the shader. These buttons lie on top
// of them, for the keyboard and for screen readers.
function LayerLabels({ onOpen, onHover }) {
  return (
    <nav aria-label="Sections">
      {SECTIONS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className="layer-label"
          onClick={() => onOpen(id)}
          onFocus={(event) =>
            event.target.matches(":focus-visible") && onHover(id)
          }
          onBlur={() => onHover(null)}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}

export default LayerLabels;
