import { useState } from "react";
import useInView from "../hooks/useInView";
import "../styles/Contact.css";

const EMAIL = "sumeysethavalayeva@gmail.com";

const LINKS = [
  {
    label: "LinkedIn",
    text: "şumeysət-havalayeva",
    // ş and ə written the way URLs need them (%C5%9F and %C9%99)
    href: "https://www.linkedin.com/in/%C5%9Fumeys%C9%99t-havalayeva",
  },
  { label: "GitHub", text: "Sumeyset", href: "https://github.com/Sumeyset" },
];

function Contact() {
  const [ref, visible] = useInView({ threshold: 0.25 });
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: open the mail app instead
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <section id="contact" ref={ref} className={visible ? "is-visible" : ""}>
      <p className="label reveal">03 / Contact</p>
      <h2 className="reveal" style={{ "--d": 120 }}>
        Let's <em>talk</em>.
      </h2>

      {/* a postcard: message on the left, "address" on the right */}
      <div className="postcard reveal" style={{ "--d": 250 }}>
        <div className="postcard-message">
          <p>Hi, and thanks for scrolling all the way down!</p>
          <p>
            I'm open to internships and junior developer roles, and happy to talk about a project
            or just answer a question. Email is the quickest way to reach me.
          </p>
          <p className="postcard-sign">Shumeysat</p>
        </div>

        <div className="postcard-address">
          <div className="postcard-stamp" aria-hidden="true">
            <span className="stamp-top">AZ · 2026</span>
            <span className="stamp-art">✦</span>
            <span className="stamp-bottom">Baku</span>
          </div>
          <div className="postcard-postmark" aria-hidden="true">
            <span>shamz.dev</span>
          </div>

          <ul className="postcard-lines">
            <li>
              <span className="line-label">Email</span>
              <a href={`mailto:${EMAIL}`} className="line-value">
                {/* <wbr> lets a long address break before the @ only */}
                {EMAIL.split("@")[0]}
                <wbr />@{EMAIL.split("@")[1]}
              </a>
              <button
                type="button"
                className={`copy-btn ${copied ? "is-copied" : ""}`}
                onClick={copyEmail}
                aria-label={copied ? "Email copied" : "Copy email address"}
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </li>
            {LINKS.map((link) => (
              <li key={link.label}>
                <span className="line-label">{link.label}</span>
                <a href={link.href} target="_blank" rel="noreferrer" className="line-value">
                  {link.text} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
          <span className="sr-only" role="status">
            {copied ? "Email address copied" : ""}
          </span>
        </div>
      </div>
    </section>
  );
}

export default Contact;
