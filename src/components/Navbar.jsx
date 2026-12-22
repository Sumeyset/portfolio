import { useEffect, useState } from "react";
import "../styles/Navbar.css";

const LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const pad = (number) => String(number).padStart(2, "0");

function Navbar() {
  const [open, setOpen] = useState(false); // the phone menu

  // while the menu is open: Esc closes it, and the page behind can't scroll
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // if the screen gets wide again (rotating a tablet), close the menu
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 721px)");
    const onChange = (event) => event.matches && setOpen(false);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <nav className={`navbar ${open ? "is-open" : ""}`} aria-label="Main">
      <a href="#" className="logo" onClick={() => setOpen(false)}>
        shamz<span>.dev</span>
      </a>

      <button
        type="button"
        className="menu-btn"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="nav-links"
      >
        <span className="menu-word">{open ? "Close" : "Menu"}</span>
        <span className="menu-icon" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      <ul id="nav-links" className="nav-links">
        {LINKS.map((link, i) => (
          <li key={link.href} style={{ "--i": i }}>
            <a href={link.href} onClick={() => setOpen(false)}>
              <small>{pad(i + 1)}</small>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
