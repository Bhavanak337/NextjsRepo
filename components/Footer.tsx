"use client";
import React, { useEffect, useRef } from "react";

const Footer: React.FC = () => {
  const yearRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (yearRef.current) {
      yearRef.current.textContent = String(new Date().getFullYear());
    }
  }, []);

  return (
    <footer>
      <span>© <span ref={yearRef}>2026</span> Café Aurelia</span>
    </footer>
  );
};

export default Footer;
