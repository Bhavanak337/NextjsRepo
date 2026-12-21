"use client";

import { useEffect } from 'react';

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' }
];

const Navbar: React.FC = () => {
  useEffect(() => {
    console.log("TransportGo website loaded successfully");
  }, []);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    console.log("Navigation clicked:", event.currentTarget.textContent);
  };

  return (
    <nav className="navbar">
      <ul className="nav-list">
        {navLinks.map((link) => (
          <li key={link.label} className="nav-item">
            <a
              href={link.href}
              className="nav-link"
              onClick={handleNavClick}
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
