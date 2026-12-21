"use client";

import React from "react";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" }
];

const Navbar: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, label: string) => {
    console.log("Navigation clicked:", label);
    // Allow default anchor navigation for hash links
  };

  return (
    <nav className="navbar" aria-label="Main Navigation">
      <ul className="nav-list">
        {navLinks.map((link) => (
          <li key={link.label} className="nav-item">
            <a
              href={link.href}
              className="nav-link"
              onClick={(e) => handleNavClick(e, link.label)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
