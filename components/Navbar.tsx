"use client";
import { useEffect } from 'react';

const navigationLinks = [
  { label: 'Home', href: '#' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' }
];

const Navbar = () => {
  useEffect(() => {
    console.log("TransportGo website loaded successfully");
  }, []);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    console.log("Navigation clicked:", event.currentTarget.textContent);
  };

  return (
    <nav className="navbar">
      <ul className="navbar-list">
        {navigationLinks.map((link) => (
          <li key={link.label} className="navbar-item">
            <a
              href={link.href}
              className="navbar-link"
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
