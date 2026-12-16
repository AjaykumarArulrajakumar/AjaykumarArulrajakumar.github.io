import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";
import SceneShell from "@/components/three/SceneShell";
import Hero from "@/components/sections/Hero";
import Metrics from "@/components/sections/Metrics";
import Stack from "@/components/sections/Stack";
import Pipeline from "@/components/sections/Pipeline";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import { Marquee } from "@/components/motion/SplitWords";

export default function Home() {
  return (
    <>
      <Nav />
      <SceneShell />
      <main id="main">
        <Hero />
        <Metrics />
        <Stack />
        <Pipeline />
        <Marquee items={["SQL", "Python", "Power BI", "Statistics", "Excel", "Forecasting", "Dashboards", "AI automation"]} />
        <Projects />
        <About />
        <Experience />
        <Marquee dark items={["Data analyst", "Financial analyst", "Business analyst", "Supply chain analyst", "Open to work"]} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
