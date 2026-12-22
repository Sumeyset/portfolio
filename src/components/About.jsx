import { useEffect, useState } from "react";
import { about } from "../data/about";
import useInView from "../hooks/useInView";
import "../styles/About.css";

const pad = (number) => String(number).padStart(2, "0");

// Shows text, and highlights any [gap] that still needs filling in
function Fill({ text }) {
  return text.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith("[") ? (
      <mark key={i} className="todo" title="Fill this in: src/data/about.js">
        {part.slice(1, -1)}
      </mark>
    ) : (
      part
    )
  );
}

// "teachers" → "readers" → "real people" → ...
function RotatingWord({ words, running }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!running) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((a) => (a + 1) % words.length), 2400);
    return () => clearInterval(timer);
  }, [running, words.length]);

  const previous = (active - 1 + words.length) % words.length;

  return (
    // all words sit in the same spot, so the line never changes width
    <span className="rotator" aria-hidden="true">
      {words.map((word, i) => (
        <em
          key={word}
          className={i === active ? "is-active" : i === previous ? "is-leaving" : ""}
        >
          {word}.
        </em>
      ))}
    </span>
  );
}

function About() {
  const [headRef, headVisible] = useInView({ threshold: 0.4 });
  const [bodyRef, bodyVisible] = useInView();
  const [timeRef, timeVisible] = useInView();
  const [listRef, listVisible] = useInView();

  const initials = "S";

  return (
    <section id="about">
      <div ref={headRef} className={`about-head ${headVisible ? "is-visible" : ""}`}>
        <p className="label reveal">02 / About</p>
        <h2
          className="reveal"
          style={{ "--d": 120 }}
          aria-label={`I build things for ${about.rotating.join(", ")}.`}
        >
          <span aria-hidden="true">I build things for </span>
          <RotatingWord words={about.rotating} running={headVisible} />
        </h2>
      </div>

      <div ref={bodyRef} className={`about-grid ${bodyVisible ? "is-visible" : ""}`}>
        {/* a polaroid, taped to the page */}
        <figure className="about-photo reveal">
          <span className="about-tape" aria-hidden="true" />
          {about.photo ? (
            <img src={about.photo} alt="Portrait of Shumeysat" />
          ) : (
            <div className="about-photo-empty" aria-hidden="true">
              <span>{initials}</span>
              <small>your photo here</small>
            </div>
          )}
          <figcaption>
            <Fill text={about.photoCaption} />
          </figcaption>
        </figure>

        <div className="about-body">
          <p className="about-lead reveal" style={{ "--d": 150 }}>
            <Fill text={about.lead} />
          </p>

          {about.story.map((paragraph, i) => (
            <p key={i} className="about-story reveal" style={{ "--d": 250 + i * 100 }}>
              <Fill text={paragraph} />
            </p>
          ))}

          <div className="about-now reveal" style={{ "--d": 450 }}>
            <p className="about-now-title">
              <span className="about-dot" aria-hidden="true" />
              Right now
            </p>
            <dl>
              {about.now.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>
                    <Fill text={row.text} />
                  </dd>
                </div>
              ))}
              <div className="about-open">
                <dt>Open to</dt>
                <dd>
                  <Fill text={about.lookingFor} />
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div ref={timeRef} className={`about-timeline ${timeVisible ? "is-visible" : ""}`}>
        {[
          { title: "Work experience", items: about.experience },
          { title: "Education", items: about.education },
        ].map((group, g) => (
          <div key={group.title} className="about-timeline-group">
            <p className="label reveal" style={{ "--d": g * 120 }}>
              {group.title}
            </p>
            <ol>
              {group.items.map((item, i) => (
                <li key={item.title} className="reveal" style={{ "--d": 120 + g * 120 + i * 100 }}>
                  <span className="about-when">{item.when}</span>
                  <h3>{item.title}</h3>
                  <p className="about-where">{item.where}</p>
                  <p className="about-what">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div ref={listRef} className={`about-lists ${listVisible ? "is-visible" : ""}`}>
        <div className="about-values">
          <p className="label reveal">What I care about</p>
          <ol>
            {about.values.map((value, i) => (
              <li key={value.title} className="reveal" style={{ "--d": 100 + i * 120 }}>
                <span className="about-num">{pad(i + 1)}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="about-toolkit">
          <p className="label reveal">Toolkit</p>
          {about.toolkit.map((row, i) => (
            <div key={row.group} className="about-tool-row reveal" style={{ "--d": 150 + i * 100 }}>
              <span>{row.group}</span>
              <ul className="project-stack">
                {row.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
