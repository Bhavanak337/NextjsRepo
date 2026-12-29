"use client";
import React, { useRef, useState } from "react";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Our story", href: "#story" },
  { label: "Reserve", href: "#reserve" }
];

const Navigation: React.FC = () => {
  const [navOpen, setNavOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const handleToggle = () => {
    setNavOpen((open) => !open);
  };

  const handleNavLinkClick = () => {
    setNavOpen(false);
  };

  return (
    <>
      <button
        className="menu-toggle"
        aria-controls="primary-nav"
        aria-expanded={navOpen}
        aria-label="Toggle navigation"
        onClick={handleToggle}
        type="button"
      >
        <span aria-hidden="true">☰</span>
      </button>
      <nav
        id="primary-nav"
        className={`primary-nav${navOpen ? " is-open" : ""}`}
        aria-label="Primary navigation"
        ref={navRef}
      >
        <ul>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={handleNavLinkClick}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Navigation;
