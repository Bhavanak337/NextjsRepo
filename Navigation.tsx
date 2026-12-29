"use client";
import React, { useState, useRef, useEffect } from "react";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Our story", href: "#story" },
  { label: "Reserve", href: "#reserve" }
];

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Close menu when a nav link is clicked
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const handleLinkClick = () => {
      setIsOpen(false);
      if (menuToggleRef.current) {
        menuToggleRef.current.setAttribute("aria-expanded", "false");
      }
    };
    const links = nav.querySelectorAll("a");
    links.forEach(link => link.addEventListener("click", handleLinkClick));
    return () => {
      links.forEach(link => link.removeEventListener("click", handleLinkClick));
    };
  }, []);

  // Keep aria-expanded in sync
  useEffect(() => {
    if (menuToggleRef.current) {
      menuToggleRef.current.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }
  }, [isOpen]);

  return (
    <>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls="primary-nav"
        ref={menuToggleRef}
        onClick={() => setIsOpen(open => !open)}
      >
        <span className="sr-only">Toggle navigation</span>
        <span aria-hidden="true">☰</span>
      </button>
      <nav
        id="primary-nav"
        className={`primary-nav${isOpen ? " is-open" : ""}`}
        ref={navRef}
      >
        {navLinks.map(link => (
          <a key={link.href} href={link.href}>{link.label}</a>
        ))}
      </nav>
    </>
  );
};

export default Navigation;
