import { useCallback, useEffect, useState } from "react";
import { voices } from "../data.js";

export default function Voices() {
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0);
  const total = voices.length;

  const go = useCallback(
    (n) => {
      setIndex(((n % total) + total) % total);
      setCycle((c) => c + 1); // restart the auto-advance timer
    },
    [total]
  );

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % total), 5500);
    return () => clearInterval(timer);
  }, [total, cycle]);

  return (
    <section className="section voices" id="voices">
      <div className="sec-head reveal">
        <span className="tag tag-pink">04 — Kind words</span>
        <h2>
          People are
          <br />
          talking…
        </h2>
      </div>
      <div className="slider reveal">
        <div className="slides" style={{ transform: `translateX(-${index * 100}%)` }}>
          {voices.map((voice) => (
            <blockquote key={voice.name} className="slide">
              <p>“{voice.quote}”</p>
              <footer>
                <img className="voice-avatar" src={voice.src} alt={voice.alt} loading="lazy" />
                <span className="voice-who">
                  <strong>{voice.name}</strong>
                  <span>{voice.role}</span>
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
        <div className="slider-ui">
          <button aria-label="Previous testimonial" onClick={() => go(index - 1)}>
            ←
          </button>
          <div className="dots">
            {voices.map((voice, i) => (
              <button
                key={voice.name}
                aria-label={`Go to testimonial ${i + 1}`}
                className={i === index ? "active" : ""}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <button aria-label="Next testimonial" onClick={() => go(index + 1)}>
            →
          </button>
        </div>
      </div>
    </section>
  );
}
