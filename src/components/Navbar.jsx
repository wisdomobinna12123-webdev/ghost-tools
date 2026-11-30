import { useState } from "react";
import { A, useNav } from "./nav-context.jsx";
import { ThemeToggle } from "./ThemeToggle.jsx";

export function GhostMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="10" fill="var(--primary)" />
      <path fill="#fff" d="M8 15c0-4.4 3.6-8 8-8s8 3.6 8 8v8.2l-2.2-1.5-2.3 1.5-2.5-1.7-2.5 1.7-2.3-1.5L8 23.2V15z" />
      <circle cx="13.2" cy="15.2" r="1.25" fill="var(--primary)" />
      <circle cx="18.8" cy="15.2" r="1.25" fill="var(--primary)" />
    </svg>
  );
}

export function Navbar() {
  const { path } = useNav();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav">
        <A to="/" className="brand" onClick={() => setOpen(false)}>
          <GhostMark />
          <span>Ghost Tools</span>
        </A>

        <nav className="nav-links" aria-label="Primary">
          <A to="/">Home</A>
          <A to="/#tools">Tools</A>
          <A to="/#privacy">Privacy</A>
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <i className={open ? "fa-solid fa-xmark" : "fa-solid fa-bars"} aria-hidden="true"></i>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="menu-panel open">
          <A to="/" onClick={() => setOpen(false)}><i className="fa-solid fa-house"></i> Home</A>
          <A to="/#tools" onClick={() => setOpen(false)}><i className="fa-solid fa-toolbox"></i> Tools</A>
          <A to="/#privacy" onClick={() => setOpen(false)}><i className="fa-solid fa-shield-halved"></i> Privacy</A>
          <span className="sr-only">Current path {path}</span>
        </div>
      )}
    </header>
  );
}