import Header from "../Header";
import Hero from "../Hero";
import ServicesSection from "../ServicesSection";
import AboutSection from "../AboutSection";
import Footer from "../Footer";
import React from "react";

// Server Component: no client-side hooks or effects here

export default function Page() {
  return (
    <>
      <Header />
      <Hero />
      <ServicesSection />
      <AboutSection />
      <Footer />
    </>
  );
}
