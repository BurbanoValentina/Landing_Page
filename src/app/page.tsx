import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import Bestsellers from "@/components/Bestsellers";
import OurPromise from "@/components/OurPromise";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFF5F5]">
      <Navbar />
      <Hero />
      <MenuSection />
      <Bestsellers />
      <OurPromise />
      <Footer />
    </main>
  );
}
