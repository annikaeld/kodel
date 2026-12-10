import { useState, useEffect, useRef } from "react";
import Logo from "../Logo/Logo";
import "./Header.css";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <header className="site-header">
      <Logo />

      <button
        ref={menuButtonRef}
        type="button"
        className="menu-toggle"
        aria-expanded={isOpen}
        aria-controls="main-navigation"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{isOpen ? "Close" : "Menu"}</span>

        <span className="menu-icon" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      <nav
        id="main-navigation"
        aria-label="Main navigation"
        className={`site-navigation ${isOpen ? "is-open" : ""}`}
      >
        <ul className="site-nav">
          <li>
            <a href="/#work" onClick={() => setIsOpen(false)}>
              Work
            </a>
          </li>
          <li>
            <a href="/#about" onClick={() => setIsOpen(false)}>
              About
            </a>
          </li>
          <li>
            <a href="/#contact" onClick={() => setIsOpen(false)}>
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
