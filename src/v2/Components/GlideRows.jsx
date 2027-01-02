import { useRef } from "react";

// Wide rows, with one sheet of glass that glides to the row under the mouse
function GlideRows({ className = "", children }) {
  const rowsRef = useRef(null);

  function onPointerMove(event) {
    const rows = rowsRef.current;
    const row = event.target.closest(".row");
    if (!row) return;

    // The glass appears at the first row, and only glides after that
    const isNew = !rows.classList.contains("is-on");
    rows.classList.toggle("is-new", isNew);
    rows.style.setProperty("--row-top", `${row.offsetTop}px`);
    rows.style.setProperty("--row-height", `${row.offsetHeight}px`);
    if (isNew) {
      rows.getBoundingClientRect();
      rows.classList.add("is-on");
    }
  }

  return (
    <div
      ref={rowsRef}
      className={`rows ${className}`}
      onPointerMove={onPointerMove}
      onPointerLeave={() => rowsRef.current.classList.remove("is-on")}
    >
      {children}
    </div>
  );
}

export default GlideRows;
