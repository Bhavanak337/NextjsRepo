"use client";

import React, { useEffect } from "react";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import ServicesSection from "../components/ServicesSection";
import AboutSection from "../components/AboutSection";
import Footer from "../components/Footer";

const HomePage: React.FC = () => {
  useEffect(() => {
    console.log("TransportGo website loaded successfully");
  }, []);

  return (
    <>
      <Header />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
