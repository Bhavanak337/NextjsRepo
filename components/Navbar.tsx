"use client";
import React from "react";

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" }
];

const Navbar: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, label: string) => {
    // For anchor links, allow default scroll behavior
    console.log(`Navigation clicked: ${label}`);
  };

  return (
    <nav className="navbar" aria-label="Main Navigation">
      <ul className="navbar__list">
        {NAV_LINKS.map(link => (
          <li key={link.label} className="navbar__item">
            <a
              href={link.href}
              className="navbar__link"
              onClick={e => handleNavClick(e, link.label)}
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
