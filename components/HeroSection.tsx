import React from "react";
import BookRideButton from "./BookRideButton";

const HeroSection: React.FC = () => (
  <section className="hero">
    <div className="hero__content">
      <h2 className="hero__title">Welcome to TransportGo</h2>
      <p className="hero__subtitle">Book your transportation easily, quickly, and safely.</p>
      <BookRideButton />
    </div>
  </section>
);

export default HeroSection;
