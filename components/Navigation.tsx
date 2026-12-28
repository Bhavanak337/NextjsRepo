"use client";
import React, { useRef, useState } from "react";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Our story", href: "#story" },
  { label: "Reserve", href: "#reserve" }
];

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLUListElement>(null);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const handleNavLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav aria-label="Primary navigation">
      <button
        className="menu-toggle"
        aria-controls="primary-nav"
        aria-expanded={isOpen}
        aria-label="Toggle navigation"
        onClick={handleToggle}
        type="button"
      >
        <span aria-hidden="true">☰</span>
      </button>
      <ul
        id="primary-nav"
        className={`primary-nav${isOpen ? " is-open" : ""}`}
        ref={navRef}
      >
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={handleNavLinkClick}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
