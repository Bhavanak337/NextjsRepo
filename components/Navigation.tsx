import React from "react";

interface NavigationProps {
  isOpen: boolean;
  onNavLinkClick: () => void;
}

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Our story", href: "#story" },
  { label: "Reserve", href: "#reserve" }
];

export default function Navigation({ isOpen, onNavLinkClick }: NavigationProps) {
  return (
    <nav
      id="primary-nav"
      className={`primary-nav${isOpen ? " is-open" : ""}`}
      aria-label="Primary navigation"
    >
      <ul>
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={onNavLinkClick}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
