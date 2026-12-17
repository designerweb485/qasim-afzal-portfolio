import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import WhoIHelp from "../components/WhoIHelp";
import Problems from "../components/Problems";
import Projects from "../components/Projects";
import Services from "../components/Services";
import Process from "../components/Process";
import Results from "../components/Results";
import Testimonials from "../components/Testimonials";
import TechStack from "../components/TechStack";
import WhyMe from "../components/WhyMe";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar />
      <main>
        <Hero />
        <WhoIHelp />
        <Problems />
        <Projects />
        <Services />
        <Process />
        <Results />
        <Testimonials />
        <TechStack />
        <WhyMe />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
