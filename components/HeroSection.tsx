import React from "react";

export default function HeroSection() {
  return (
    <section id="home" className="hero" aria-label="Welcome">
      <div className="eyebrow">Freshly made, happily shared</div>
      <h1>Good food.<br />Good mornings.</h1>
      <p>Seasonal dishes, handcrafted coffee, and a warm table waiting for you.</p>
      <a href="#reserve" className="button">Reserve a table</a>
    </section>
  );
}
