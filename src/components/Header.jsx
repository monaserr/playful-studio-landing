import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="header" id="top">
      <a className="logo" href="#top" aria-label="POPFIZZ home" onClick={close}>
        POP<span>FIZZ</span>
        <sup>®</sup>
      </a>
      <nav className={`nav ${open ? "open" : ""}`} id="nav" aria-label="Main navigation">
        <a href="#work" onClick={close}>Work</a>
        <a href="#services" onClick={close}>Services</a>
        <a href="#process" onClick={close}>Process</a>
        <a href="#voices" onClick={close}>Voices</a>
        <a className="nav-cta" href="#contact" onClick={close}>Start a project ↗</a>
      </nav>
      <button
        className={`burger ${open ? "open" : ""}`}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => setOpen((v) => !v)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
  );
}
