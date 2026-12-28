import React, { useState } from "react";
import Navigation from "./Navigation";

export default function Header() {
  const [navOpen, setNavOpen] = useState(false);

  const handleMenuToggle = () => {
    setNavOpen((open) => !open);
  };

  const handleNavLinkClick = () => {
    setNavOpen(false);
  };

  return (
    <header className="site-header" role="banner">
      <div className="brand">
        <a href="#home">Café Aurelia</a>
      </div>
      <button
        className="menu-toggle"
        aria-controls="primary-nav"
        aria-expanded={navOpen}
        aria-label="Toggle navigation"
        onClick={handleMenuToggle}
        type="button"
      >
        <span aria-hidden="true">☰</span>
      </button>
      <Navigation isOpen={navOpen} onNavLinkClick={handleNavLinkClick} />
    </header>
  );
}
