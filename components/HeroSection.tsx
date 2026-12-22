"use client";

import BookRideButton from "./BookRideButton";
import { useEffect } from "react";

const HeroSection = () => {
  useEffect(() => {
    console.log("TransportGo website loaded successfully");
  }, []);

  return (
    <section className="hero">
      <h1>Welcome to TransportGo</h1>
      <p>Book your transportation easily, quickly, and safely.</p>
      <BookRideButton />
    </section>
  );
};

export default HeroSection;
