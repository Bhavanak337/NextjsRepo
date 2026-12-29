import Header from "../Header";
import Hero from "../Hero";
import MenuGrid from "../MenuGrid";
import StorySection from "../StorySection";
import ReservationSection from "../ReservationSection";
import Footer from "../Footer";
import React from "react";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MenuGrid />
        <StorySection />
        <ReservationSection />
      </main>
      <Footer />
    </>
  );
}
