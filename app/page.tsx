import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Overview from "./components/Overview";
import FloorPlans from "./components/FloorPlans";
import Amenities from "./components/Amenities";
import Location from "./components/Location";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";
import Highlights from "./components/Highlights";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <Hero />
      <Overview/>
      <Highlights/>
      <FloorPlans/>
      <Amenities/>
      <Location/>
      <Footer/>
      <FloatingActions/>
    </main>
  );
}