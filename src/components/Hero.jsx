import "../styles/Hero.css";

// Hand-drawn pen strokes. pathLength="1" lets the CSS "draw" any path the same way.
function Underline() {
  return (
    <svg className="pen pen-underline" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength="1" d="M3 13 C 60 5, 120 17, 180 10 S 270 6, 297 12" />
    </svg>
  );
}

function Circle() {
  return (
    <svg className="pen pen-circle" viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
      <path
        pathLength="1"
        d="M125 7 C 62 2, 9 18, 10 42 C 11 68, 92 78, 152 70 C 196 63, 198 31, 170 17 C 146 5, 98 4, 58 12"
      />
    </svg>
  );
}

function Arrow({ className, d, head }) {
  return (
    <svg className={`pen pen-arrow ${className}`} viewBox="0 0 80 70" aria-hidden="true">
      <path pathLength="1" d={d} />
      <path pathLength="1" className="pen-head" d={head} />
    </svg>
  );
}

function Hero() {
  return (
    <header className="hero">
      <div className="hero-meta">
        <span className="label">Portfolio · 2026</span>
        <span className="hero-status">
          <span className="hero-dot" aria-hidden="true" />
          Open to internships
        </span>
      </div>

      <h1 className="hero-title">
        <span className="hero-line" style={{ "--i": 0 }}>
          <span>
            Hi, I'm{" "}
            <span className="hero-name">
              Shumeysat.
              <Underline />
            </span>
          </span>
        </span>
        <span className="hero-line" style={{ "--i": 1 }}>
          <span>I build web apps</span>
        </span>
        <span className="hero-line" style={{ "--i": 2 }}>
          <span>
            that{" "}
            <span className="hero-circled">
              <em>feel good</em>
              <Circle />
            </span>{" "}
            to use.
          </span>
        </span>
      </h1>

      {/* margin note pointing at the circled words */}
      <p className="hero-note hero-note-1" aria-hidden="true">
        <Arrow className="arrow-1" d="M70 8 C 45 6, 22 18, 12 52" head="M4 40 L12 54 L22 44" />
        the part I care about most
      </p>

      <div className="hero-bottom">
        <p className="hero-intro">
          I'm an IT student at UNEC in Baku and a freelance web developer, currently building
          features for a live house rental booking site. Two of my own apps are live too: a cosy{" "}
          <a href="#projects" className="link">reading app</a> and a{" "}
          <a href="#projects" className="link">classroom platform</a> for English teachers.
        </p>

        <div className="hero-cta">
          <a href="#projects" className="hero-btn">
            See my work <span aria-hidden="true">↓</span>
          </a>
          <a href="#about" className="link">
            About me
          </a>

          {/* second note, pointing back at the button */}
          <p className="hero-note hero-note-2" aria-hidden="true">
            both are live, go try them!
            <Arrow className="arrow-2" d="M6 60 C 30 60, 52 48, 64 14" head="M54 20 L64 10 L70 24" />
          </p>
        </div>
      </div>
    </header>
  );
}

export default Hero;
