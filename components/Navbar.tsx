"use client";

import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" }
];

const Navbar = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, label: string) => {
    console.log(`Navigation clicked: ${label}`);
  };

  return (
    <nav className="nav">
      {navLinks.map(link => (
        <Link
          key={link.label}
          href={link.href}
          legacyBehavior
        >
          <a
            className="nav-link"
            onClick={e => handleNavClick(e, link.label)}
          >
            {link.label}
          </a>
        </Link>
      ))}
    </nav>
  );
};

export default Navbar;
