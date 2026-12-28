import React from "react";
import Navigation from "./Navigation";

const Header: React.FC = () => {
  return (
    <header className="site-header" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="brand">
        <a href="#home">Café Aurelia</a>
      </div>
      <Navigation />
    </header>
  );
};

export default Header;
