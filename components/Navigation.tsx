"use client";
import React, { useState, useRef, useEffect } from "react";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Our story", href: "#story" },
  { label: "Reserve", href: "#reserve" }
];

const Navigation: React.FC = () => {
  const [navOpen, setNavOpen] = useState(false);
  const navRef = useRef<HTMLUListElement>(null);

  // Close nav on link click
  const handleNavLinkClick = () => {
    setNavOpen(false);
  };

  // Close nav on outside click (optional, not in original JS)
  // useEffect(() => {
  //   const handleClick = (e: MouseEvent) => {
  //     if (navOpen && navRef.current && !navRef.current.contains(e.target as Node)) {
  //       setNavOpen(false);
  //     }
  //   };
  //   document.addEventListener("mousedown", handleClick);
  //   return () => document.removeEventListener("mousedown", handleClick);
  // }, [navOpen]);

  return (
    <nav aria-label="Primary navigation">
      <button
        className="menu-toggle"
        aria-controls="primary-nav"
        aria-expanded={navOpen}
        aria-label="Toggle navigation"
        onClick={() => setNavOpen((open) => !open)}
        type="button"
      >
        <span aria-hidden="true">☰</span>
        <span className="sr-only">Toggle navigation</span>
      </button>
      <ul
        id="primary-nav"
        className={`primary-nav${navOpen ? " is-open" : ""}`}
        ref={navRef}
      >
        <li>
          <a href="#home" onClick={handleNavLinkClick}>Café Aurelia</a>
        </li>
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={handleNavLinkClick}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
