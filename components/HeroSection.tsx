"use client";
import React, { useEffect } from "react";
import Button from "./Button";

const HeroSection: React.FC = () => {
  useEffect(() => {
    console.log("TransportGo website loaded successfully");
  }, []);

  return (
    <section className="hero">
      <h1>Welcome to TransportGo</h1>
      <p>Book your transportation easily, quickly, and safely.</p>
      <Button />
    </section>
  );
};

export default HeroSection;
