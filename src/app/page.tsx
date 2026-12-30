import About from "@/components/About";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import CareerTimeline from "@/components/CareerTimeline";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <CareerTimeline />
      <Certificates />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}
