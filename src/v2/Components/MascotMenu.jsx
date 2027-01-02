import { useEffect, useRef, useState } from "react";
import Mascot from "../../mascot/Mascot";
import { MASCOT_LIST } from "../../mascot/mascots";

// The round button with the current face, and the three to choose from
function MascotMenu({ mascot, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const current = MASCOT_LIST.find(({ name }) => name === mascot);

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (event) => {
      if (!menuRef.current.contains(event.target)) setIsOpen(false);
    };
    // Escape closes this menu first, and not the open layer behind it
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      event.stopImmediatePropagation();
      setIsOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown, true);
    };
  }, [isOpen]);

  function choose(event, name) {
    onChange(name);
    setIsOpen(false);
    // With the keyboard, go back to the button
    if (!event.detail) buttonRef.current.focus({ preventScroll: true });
  }

  return (
    <div className="mascot-menu" ref={menuRef}>
      <button
        ref={buttonRef}
        type="button"
        className="mascot-button glass"
        aria-expanded={isOpen}
        aria-label={`Mascot: ${current.label}. Choose another`}
        onClick={() => setIsOpen((open) => !open)}
      >
        <Mascot name={mascot} viewBox={current.face} />
      </button>

      <div
        className="mascot-list glass"
        role="group"
        aria-label="Choose a mascot"
        hidden={!isOpen}
      >
        {MASCOT_LIST.map(({ name, label, face }) => (
          <button
            key={name}
            type="button"
            className={name === mascot ? "is-on" : ""}
            aria-pressed={name === mascot}
            onClick={(event) => choose(event, name)}
          >
            <Mascot name={name} viewBox={face} />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default MascotMenu;
