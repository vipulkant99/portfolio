import { PiFileTextDuotone } from "react-icons/pi";
import { useDarkMode } from "../../v1/Home/hook/useDarkMode";
import MascotMenu from "./MascotMenu";

function TopBar({ mascot, onMascotChange, onHome }) {
  const { toggleDarkMode } = useDarkMode();

  return (
    <>
      <button
        type="button"
        className="brand glass"
        aria-label="Vipul Kant, home"
        onClick={onHome}
      >
        <img src="/favicon.png" alt="" />
        <b>Vipul Kant</b>
      </button>

      <div className="topbar">
        <a
          className="resume-link glass"
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          aria-label="Resume"
        >
          <PiFileTextDuotone />
          <span>Resume</span>
        </a>

        <MascotMenu mascot={mascot} onChange={onMascotChange} />

        <button
          type="button"
          className="theme-button glass"
          aria-label="Switch between light and dark"
          onClick={toggleDarkMode}
        >
          <svg
            className="sun"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="12" cy="12" r="4.3" />
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5" />
          </svg>
          <svg
            className="moon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          >
            <path d="M20 14.2A8.3 8.3 0 0 1 9.8 4a8.3 8.3 0 1 0 10.2 10.2z" />
          </svg>
        </button>
      </div>
    </>
  );
}

export default TopBar;
