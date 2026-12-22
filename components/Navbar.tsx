"use client";
import React from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" }
];

const Navbar: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, label: string) => {
    console.log("Navigation clicked:", label);
  };

  return (
    <nav className="nav">
      {navLinks.map((link) => (
        link.href === "/" ? (
          <Link key={link.label} href={link.href} legacyBehavior>
            <a onClick={(e) => handleNavClick(e, link.label)}>{link.label}</a>
          </Link>
        ) : (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.label)}
          >
            {link.label}
          </a>
        )
      ))}
    </nav>
  );
};

export default Navbar;
