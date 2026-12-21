import React from "react";
import ServiceCard from "./ServiceCard";

const SERVICES = [
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#2a75b3" />
        <path d="M10 30V25C10 23.8954 10.8954 23 12 23H28C29.1046 23 30 23.8954 30 25V30" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="15" cy="30" r="2" fill="#fff" />
        <circle cx="25" cy="30" r="2" fill="#fff" />
      </svg>
    ),
    title: "Car Booking",
    description: "Book a comfortable car for your trip."
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#ffcc00" />
        <path d="M20 12V28" stroke="#123c69" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 20H28" stroke="#123c69" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Airport Transfer",
    description: "Easy transportation to the airport."
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#123c69" />
        <path d="M12 28L28 12" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <path d="M28 28L12 12" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "City Rides",
    description: "Travel anywhere within the city."
  }
];

const ServicesSection: React.FC = () => (
  <section className="services" id="services">
    <h2 className="services__title">Our Services</h2>
    <div className="services__list">
      {SERVICES.map(service => (
        <ServiceCard
          key={service.title}
          icon={service.icon}
          title={service.title}
          description={service.description}
        />
      ))}
    </div>
  </section>
);

export default ServicesSection;
