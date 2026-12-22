import { useEffect, useRef, useState } from "react";

export default function Header({ homePrefix }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 48rem)");
    const close = () => setMenuOpen(false);
    function closeOutside(event) {
      if (!header.current.contains(event.target)) close();
    }

    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [menuOpen]);

  function closeOnEscape(event) {
    if (event.key !== "Escape" || !menuOpen) return;
    setMenuOpen(false);
    toggle.current.focus();
  }

  return (
    <header id="header" ref={header} onKeyDown={closeOnEscape}>
      <a href="/">MartynRoberts.dev</a>
      <button
        ref={toggle}
        type="button"
        aria-controls="main-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen(open => !open)}
      >
        {menuOpen ? "Close" : "Menu"}
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M3 5H21" />
          <path d="M3 12H21" />
          <path d="M3 19H21" />
        </svg>
      </button>
      <nav id="main-navigation" aria-label="Main">
        {["Work", "Experience", "About", "Contact"].map(label => (
          <a
            key={label}
            href={homePrefix + "#" + label.toLowerCase()}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
