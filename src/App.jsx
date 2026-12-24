import { useEffect } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Work from "./components/Work.jsx";
import Voices from "./components/Voices.jsx";
import { Marquee, Services, Process } from "./components/Sections.jsx";
import { Cta, Footer } from "./components/CtaFooter.jsx";

export default function App() {
  // Staggered scroll reveals for every .reveal block.
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
            setTimeout(() => {
              entry.target.style.transitionDelay = "0ms";
            }, 1000);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip font-body text-ink">
      <div className="noise" aria-hidden="true"></div>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Work />
        <Process />
        <Voices />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
