import { about } from "../data/about";
import "../styles/Footer.css";

function Footer() {
  const reading = about.now.find((row) => row.label === "Reading");

  return (
    <footer className="footer">
      <p>© 2026 Şumeysət Havalayeva</p>
      {reading && (
        <p className="footer-reading">
          <span aria-hidden="true">📖</span> Currently reading: <em>{reading.text}</em>
        </p>
      )}
      <a href="#" className="link">
        Back to top ↑
      </a>
    </footer>
  );
}

export default Footer;
