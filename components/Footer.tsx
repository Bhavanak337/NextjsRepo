"use client";
import React, { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState<number>(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer>
      <span>
        © {year} Café Aurelia
      </span>
    </footer>
  );
}
