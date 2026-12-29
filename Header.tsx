import Navigation from "./Navigation";
import React from "react";

const Header: React.FC = () => (
  <header className="site-header">
    <a className="brand" href="#home">
      Café Aurelia
    </a>
    <Navigation />
  </header>
);

export default Header;
