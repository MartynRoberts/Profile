import { useRef, useState } from "react";

const navigation = [
  ["Selected work", "#projects"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["About me", "#about"],
  ["Contact", "#contact"],
];

export default function Header({ homePrefix = "" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  function closeOnEscape(event) {
    if (!menuOpen || event.key !== "Escape") return;
    setMenuOpen(false);
    toggleRef.current?.focus();
  }

  return (
    <header
      id="header"
      onKeyDown={closeOnEscape}
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur"
    >
      <div className="flex min-w-0 items-center justify-between gap-4 px-6 py-3 lg:py-5">
        <a
          href="/"
          aria-label="MartynRoberts.dev home"
          className="min-w-0 truncate rounded-sm font-serif text-xl font-light leading-tight underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-theme-dark lg:text-2xl"
        >
          MartynRoberts.dev
        </a>

        <button
          type="button"
          ref={toggleRef}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-slate-300 text-slate-900 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme lg:hidden"
          aria-label={
            menuOpen ? "Close main navigation" : "Open main navigation"
          }
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-6 w-6"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>

        <nav className="hidden lg:block" aria-label="Main navigation">
          <ul className="flex items-center gap-8 text-base font-light text-slate-900">
            {navigation.map(([label, href]) => (
              <li key={href}>
                <a className="underline-offset-4 hover:underline" href={homePrefix + href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <nav
        id="mobile-navigation"
        hidden={!menuOpen}
        className="border-t border-slate-200 px-3 py-3 lg:hidden"
        aria-label="Mobile navigation"
      >
        <ul className="grid grid-cols-2 gap-1 text-base font-medium text-slate-900 sm:grid-cols-3">
          {navigation.map(([label, href]) => (
            <li key={href}>
              <a
                className="block rounded-lg px-3 py-3 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-theme"
                href={homePrefix + href}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
