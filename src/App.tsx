import Achievement from "./components/Achievement";
import BackToTop from "./components/BackToTop";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Organizations from "./components/Organizations";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-deep-navy text-warm-white">
      <a href="#konten" className="skip-link">
        Lewati ke konten utama
      </a>

      <Navbar />

      <main id="konten" tabIndex={-1} className="relative outline-none">
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Organizations />
        <Achievement />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
