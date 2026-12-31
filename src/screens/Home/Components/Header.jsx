import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { HiMenu, HiOutlineMoon, HiOutlineSun, HiX } from "react-icons/hi";
import { useDarkMode } from "../hook/useDarkMode";

export default function Header({ activeSection, className }) {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { isDark, toggleDarkMode } = useDarkMode();
  const headerRef = useRef(null);
  const shownTheme = useRef(isDark);

  // iPhone Safari colours its top bar once from a blurred header and keeps it.
  // Hiding the header for two frames on theme change makes it pick again.
  useEffect(() => {
    if (shownTheme.current === isDark) return;
    shownTheme.current = isDark;
    if (!window.matchMedia("(hover: none)").matches) return;

    const header = headerRef.current;
    header.style.display = "none";
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        header.style.display = "";
      });
    });
    return () => {
      cancelAnimationFrame(frame);
      header.style.display = "";
    };
  }, [isDark]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(() => window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItemClass = (section) =>
    `text-base font-inter transition-all duration-200 ease-in-out hover:bg-line hover:p-2 hover:rounded-lg w-auto ${
      activeSection === section
        ? "text-accent font-bold"
        : "text-muted hover:text-ink"
    }`;

  function onHeaderClick(sectionName) {
    return document
      .getElementById(sectionName)
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 right-0 left-0 z-50 px-4 transition-all duration-300 ${className} ${
        scrolled
          ? "mx-2 my-1 rounded-4xl bg-surface/80 shadow backdrop-blur-md sm:mx-12 sm:my-4"
          : "bg-page shadow backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex items-center justify-between px-4 py-3">
        <motion.img
          className="m-0.5 h-12 w-12 cursor-pointer rounded-full hover:scale-105"
          src="/profile_pic.jpg"
          alt="profilePic"
          onClick={() => navigate("/")}
        />
        {/* <h1 className="text-2xl font-semibold text-slate-100 font-inter">
          Your Name
        </h1> */}
        <div className="lg:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? (
              <HiX size={24} className={isDark ? "text-white" : "text-black"} />
            ) : (
              <HiMenu
                size={24}
                className={isDark ? "text-white" : "text-black"}
              />
            )}
          </button>
        </div>

        <nav className="hidden items-center space-x-8 lg:flex">
          <button onClick={toggleDarkMode}>
            {isDark ? (
              <div className="flex items-center justify-center hover:rounded-full hover:bg-line hover:p-2">
                <HiOutlineSun color="white" size={20} />
              </div>
            ) : (
              <div className="group flex items-center justify-center hover:rounded-full hover:bg-line hover:p-2">
                <HiOutlineMoon className="text-ink" size={20} />
              </div>
            )}
          </button>
          {[
            "about",
            "education",
            "certificates",
            "experience",
            "projects",
            "testimonial",
            "contact",
          ].map((section) => (
            <button
              key={section}
              onClick={() => onHeaderClick(section)}
              className={navItemClass(section)}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          ))}
        </nav>

        {menuOpen && (
          <div className="absolute top-full left-0 flex w-full flex-col space-y-4 bg-page pb-4 shadow-md lg:hidden">
            <button
              onClick={toggleDarkMode}
              className="mt-4 flex items-center justify-center"
            >
              {isDark ? (
                <HiOutlineSun color="white" size={20} />
              ) : (
                <HiOutlineMoon color="black" size={20} />
              )}
            </button>
            {[
              "about",
              "education",
              "certificates",
              "experience",
              "projects",
              "testimonial",
              "contact",
            ].map((section) => (
              <button
                key={section}
                onClick={() => {
                  onHeaderClick(section);
                  setMenuOpen(false);
                }}
                className={navItemClass(section)}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </div>
        )}

        {/* <nav className="space-x-8">
          <button onClick={toggleDarkMode}>
            {isDark ? (
              <HiOutlineSun color="white" size={20} />
            ) : (
              <HiOutlineMoon color="black" size={20} />
            )}
          </button>
          <button
            onClick={() => onHeaderClick("about")}
            className={navItemClass("about")}
          >
            About
          </button>
          <button
            onClick={() => onHeaderClick("experience")}
            className={navItemClass("experience")}
          >
            Experience
          </button>
          <button
            onClick={() => onHeaderClick("projects")}
            className={navItemClass("projects")}
          >
            Projects
          </button>
          <button
            onClick={() => onHeaderClick("testimonial")}
            className={navItemClass("testimonial")}
          >
            Testimonials
          </button>
          <button
            onClick={() => onHeaderClick("contact")}
            className={navItemClass("contact")}
          >
            Contact
          </button>
        </nav> */}
      </div>
    </header>
  );
}
