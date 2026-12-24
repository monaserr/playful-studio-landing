import { useState } from "react";
import { filters, projects } from "../data.js";

export default function Work() {
  const [filter, setFilter] = useState("all");
  const visible = projects.filter((p) => filter === "all" || p.cat === filter);

  return (
    <section className="section work-sec" id="work">
      <div className="sec-head reveal">
        <span className="tag tag-teal">02 — Selected work</span>
        <h2>
          Fresh from
          <br />
          the fizz lab
        </h2>
        <p>Concept projects from our studio sketchbook. Filter by flavour.</p>
      </div>

      <div className="filters reveal" role="tablist" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={filter === f.id}
            className={`filter ${filter === f.id ? "active" : ""}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="work-grid">
        {visible.map((project, i) => (
          <article
            key={`${filter}-${project.title}`}
            className="card pop-in"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <div className={`thumb ${project.tone}`}>
              <img src={project.src} alt={project.alt} loading="lazy" />
              <span className="thumb-word">{project.word}</span>
            </div>
            <div className="card-meta">
              <h3>{project.title}</h3>
              <span>{project.meta}</span>
            </div>
            <p>{project.text}</p>
          </article>
        ))}
      </div>
      {visible.length === 0 && (
        <p className="work-empty">No projects in this flavour yet — try another!</p>
      )}
    </section>
  );
}
