import HeroScene from "@/components/HeroScene";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Expertise from "@/components/Expertise";
import FeaturedWork from "@/components/FeaturedWork";
import Gallery from "@/components/Gallery";
import Journey from "@/components/Journey";
import TechField from "@/components/TechField";
import Statement from "@/components/Statement";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <HeroScene />
      <Hero />
      <About />
      <Expertise />
      <FeaturedWork />
      <Gallery />
      <Journey />
      <TechField />
      <Statement />
      <Contact />
      <Footer />
    </main>
  );
}
