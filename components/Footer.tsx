"use client";
import React, { useEffect, useState } from "react";

const Footer: React.FC = () => {
  const [year, setYear] = useState<number>(2026);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return (
    <footer>
      © {year} Café Aurelia
    </footer>
  );
};

export default Footer;
