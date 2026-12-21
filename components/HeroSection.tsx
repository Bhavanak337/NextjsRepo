import React from "react";
import BookRideButton from "./BookRideButton";

const HeroSection: React.FC = () => (
  <section className="hero-section">
    <div className="hero-content">
      <h2 className="hero-title">Welcome to TransportGo</h2>
      <p className="hero-description">Book your transportation easily, quickly, and safely.</p>
      <BookRideButton />
    </div>
  </section>
);

export default HeroSection;
