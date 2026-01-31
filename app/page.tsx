import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import BackgroundShapes from "@/components/BackgroundShapes";
import SocialSidebar from "@/components/SocialSidebar";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      <BackgroundShapes />
      <Navbar />
      <SocialSidebar />

      <div className="relative z-10 container mx-auto">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>
    </main>
  );
}
