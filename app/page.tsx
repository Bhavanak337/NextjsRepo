import Header from "../../Header";
import HeroSection from "../../HeroSection";
import MenuGrid from "../../MenuGrid";
import StorySection from "../../StorySection";
import ReservationSection from "../../ReservationSection";
import Footer from "../../Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <MenuGrid />
        <StorySection />
        <ReservationSection />
      </main>
      <Footer />
    </>
  );
}
