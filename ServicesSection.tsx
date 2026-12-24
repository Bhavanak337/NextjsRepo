import React from "react";
import ServiceCard from "./ServiceCard";

const ServicesSection: React.FC = () => {
  return (
    <section className="services" id="services">
      <h2>Our Services</h2>
      <div className="service-container">
        <ServiceCard
          title="Car Booking"
          description="Book a comfortable car for your trip."
        />
        <ServiceCard
          title="Airport Transfer"
          description="Easy transportation to the airport."
        />
        <ServiceCard
          title="City Rides"
          description="Travel anywhere within the city."
        />
      </div>
    </section>
  );
};

export default ServicesSection;
