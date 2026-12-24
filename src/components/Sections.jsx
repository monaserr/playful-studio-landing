import { services, steps } from "../data.js";

export function Marquee() {
  const row = "BRANDING ✦ WEB DESIGN ✦ MOTION ✦ SOCIAL ✦ PACKAGING ✦ NAMING ✦ ";
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <span>{row}</span>
        <span>{row}</span>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section className="section" id="services">
      <div className="sec-head reveal">
        <span className="tag tag-coral">01 — What we do</span>
        <h2>
          Pick your
          <br />
          flavour 🍓
        </h2>
        <p>Four ways we turn “meh” into “whoa”. Mix and match — we will bring the sprinkles.</p>
      </div>
      <div className="services">
        {services.map((service, i) => (
          <article key={service.title} className={`service ${service.tone} reveal`}>
            <div className="s-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <ul>
              {service.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <span className="s-num">/0{i + 1}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section" id="process">
      <div className="sec-head reveal">
        <span className="tag tag-yellow">03 — How it works</span>
        <h2>
          From spark
          <br />
          to sparkle
        </h2>
      </div>
      <div className="process">
        {steps.map((step, i) => (
          <article key={step.title} className="step reveal">
            <span className="step-n">{i + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
