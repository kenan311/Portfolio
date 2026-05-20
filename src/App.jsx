import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import CVSection from "./components/CVSection.jsx";
import DualIdentity from "./components/DualIdentity.jsx";
import Experience from "./components/Experience.jsx";
import FloatingBackground from "./components/FloatingBackground.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Loader from "./components/Loader.jsx";
import Navbar from "./components/Navbar.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen overflow-hidden bg-ink text-white antialiased">
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>
      <FloatingBackground />
      <Navbar sections={sections} />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="relative z-10"
      >
        <Hero />
        <About />
        <DualIdentity />
        <Projects />
        <Skills />
        <Experience />
        <CVSection />
        <Contact />
      </motion.main>
      <Footer />
    </div>
  );
}
