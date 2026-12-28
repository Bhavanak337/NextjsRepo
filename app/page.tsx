import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import MenuGrid from "../components/MenuGrid";
import StorySection from "../components/StorySection";
import ReservationSection from "../components/ReservationSection";
import Footer from "../components/Footer";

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
