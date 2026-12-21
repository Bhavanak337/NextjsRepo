import React from "react";
import Navbar from "./Navbar";

const Header: React.FC = () => (
  <header className="header">
    <div className="header__container">
      <h1 className="header__logo">TransportGo</h1>
      <Navbar />
    </div>
  </header>
);

export default Header;
