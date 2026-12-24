import { useState } from "react";

export function Cta() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setMsg("Hmm — that email looks flat. Check it and try again.");
      return;
    }
    setMsg(`🎉 Fizz received! We'll reply to ${value} within two working days.`);
    setEmail("");
  };

  return (
    <section className="cta reveal" id="contact">
      <div className="sticker s3">NO BEIGE!</div>
      <h2>
        GOT A BRAND
        <br />
        THAT NEEDS
        <br />
        <span className="outline-light">MORE FIZZ?</span>
      </h2>
      <p>Tell us the wild idea. We reply within two working days — usually with sketches.</p>
      <form className="cta-form" onSubmit={submit} noValidate>
        <label className="sr" htmlFor="email">
          Your email
        </label>
        <input
          type="email"
          id="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button className="btn btn-yellow" type="submit">
          Start the fizz ↗
        </button>
      </form>
      <p className="form-msg" role="status">
        {msg}
      </p>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <a className="logo logo-light" href="#top">
        POP<span>FIZZ</span>
        <sup>®</sup>
      </a>
      <nav aria-label="Footer">
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#process">Process</a>
        <a href="#contact">Contact</a>
      </nav>
      <button
        className="to-top"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑ Top
      </button>
      <p>© 2026 POPFIZZ Studio — a fictional studio concept designed &amp; built by Mohamed Nasser.</p>
      <p className="powered">
        Powered by{" "}
        <a
          className="mnx"
          href="https://www.linkedin.com/in/mohamed-nasser-9588a533b"
          target="_blank"
          rel="noopener noreferrer"
        >
          MNX
        </a>
      </p>
    </footer>
  );
}
