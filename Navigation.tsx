"use client";
import React, { useState, useRef, useEffect } from "react";

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Our story", href: "#story" },
  { label: "Reserve", href: "#reserve" }
];

const Navigation: React.FC = () => {
  const [navOpen, setNavOpen] = useState(false);
  const navRef = useRef<HTMLUListElement>(null);
  const toggleNav = () => {
    setNavOpen((open) => !open);
  };
  const closeNav = () => {
    setNavOpen(false);
  };
  // Close nav on link click (for mobile)
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const handleLinkClick = (e: Event) => {
      if ((e.target as HTMLElement).tagName === "A") {
        closeNav();
      }
    };
    nav.addEventListener("click", handleLinkClick);
    return () => {
      nav.removeEventListener("click", handleLinkClick);
    };
  }, []);
  return (
    <nav aria-label="Primary navigation">
      <button
        className="menu-toggle"
        aria-controls="primary-nav"
        aria-expanded={navOpen}
        onClick={toggleNav}
        aria-label="Toggle navigation"
        type="button"
      >
        <span aria-hidden="true">☰</span>
      </button>
      <ul
        id="primary-nav"
        className={`primary-nav${navOpen ? " is-open" : ""}`}
        ref={navRef}
      >
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
