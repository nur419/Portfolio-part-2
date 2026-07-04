import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
    <main>
      {/* Custom mouse cursor */}
      <Cursor />

      {/* Scroll reveal observer */}
      <ScrollReveal />

      {/* Sections */}
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <TechStack />
      <Projects />
      <Contact />
      <Footer />
    </main>
    </>
  );
}
