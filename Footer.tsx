"use client";
import React, { useEffect, useState } from "react";

const Footer: React.FC = () => {
  const [year, setYear] = useState<string>("2026");
  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);
  return (
    <footer>
      <p>
        © <span id="current-year">{year}</span> Café Aurelia
      </p>
    </footer>
  );
};

export default Footer;
