import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Problems from "../components/Problems";
import Services from "../components/Services";
import Projects from "../components/Projects";
import Results from "../components/Results";
import TechStack from "../components/TechStack";
import WhyMe from "../components/WhyMe";
import Testimonials from "../components/Testimonials";
import Process from "../components/Process";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar />
      <main>
        <Hero />
        <Problems />
        <Services />
        <Projects />
        <Results />
        <TechStack />
        <WhyMe />
        <Testimonials />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
