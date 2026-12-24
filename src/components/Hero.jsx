import { useEffect, useRef } from "react";
import { heroPhotos, stats } from "../data.js";
import Counter from "./Counter.jsx";

export default function Hero() {
  const heroRef = useRef(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  // Pointer parallax: stickers & shapes drift with the mouse (signature motion).
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !fine) return;
    const layers = hero.querySelectorAll("[data-depth]");

    const loop = () => {
      current.current.x += (target.current.x - current.current.x) * 0.07;
      current.current.y += (target.current.y - current.current.y) * 0.07;
      layers.forEach((el) => {
        const depth = Number(el.getAttribute("data-depth"));
        el.style.setProperty("--px", `${(current.current.x * depth).toFixed(1)}px`);
        el.style.setProperty("--py", `${(current.current.y * depth).toFixed(1)}px`);
      });
      if (Math.abs(target.current.x - current.current.x) > 0.001 || Math.abs(target.current.y - current.current.y) > 0.001) {
        raf.current = requestAnimationFrame(loop);
      } else {
        raf.current = null;
      }
    };
    const kick = () => { if (!raf.current) raf.current = requestAnimationFrame(loop); };
    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      target.current.x = (e.clientX - r.left) / r.width - 0.5;
      target.current.y = (e.clientY - r.top) / r.height - 0.5;
      kick();
    };
    const onLeave = () => { target.current = { x: 0, y: 0 }; kick(); };
    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseleave", onLeave);
    return () => {
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseleave", onLeave);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="sticker s1" data-depth="18">EST. 2026 ★</div>
      <div className="sticker s2" data-depth="28">100% FIZZ</div>
      <div className="shape blob" data-depth="10" aria-hidden="true"></div>
      <div className="shape ring" data-depth="22" aria-hidden="true"></div>
      <div className="shape squiggle" data-depth="34" aria-hidden="true">〰〰〰</div>

      <p className="eyebrow">● A playful creative studio — Cairo / everywhere</p>
      <h1>
        WE MAKE
        <br />
        BRANDS <em className="hl-coral">POP</em>,
        <br />
        SITES <em className="hl-teal">FIZZ</em> &amp;
        <br />
        PEOPLE <span className="outline">SMILE.</span>
      </h1>

      <div className="hero-row">
        <p className="hero-sub">
          Branding, websites and motion for teams who refuse to be boring. Loud ideas, tidy systems, zero beige.
        </p>
        <div className="hero-actions">
          <a className="btn btn-dark" href="#work">See the fun ↓</a>
          <a className="btn btn-yellow" href="#contact">Book a call</a>
        </div>
      </div>

      <div className="hero-photos">
        {heroPhotos.map((photo, i) => (
          <figure
            key={photo.label}
            className="hero-photo"
            style={{ "--tilt": photo.tilt, animationDelay: `${0.55 + i * 0.12}s` }}
          >
            <img src={photo.src} alt={photo.alt} loading={i === 0 ? "eager" : "lazy"} />
            <figcaption>{photo.label}</figcaption>
          </figure>
        ))}
      </div>

      <div className="stats">
        {stats.map((stat) => (
          <div key={stat.label}>
            <strong>
              <Counter value={stat.value} />
            </strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
