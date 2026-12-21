import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="logo">Shams<span>.dev</span></a>
      <ul className="nav-links">
        <li><a href="#projects"><small>01</small>Projects</a></li>
        <li><a href="#about"><small>02</small>About</a></li>
        <li><a href="#contact"><small>03</small>Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;