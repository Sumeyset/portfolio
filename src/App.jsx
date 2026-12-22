import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Projects />

      <section id="about">
        <p className="label">02 / About</p>
        <h2>A bit about <em>me</em></h2>
      </section>

      <section id="contact">
        <p className="label">03 / Contact</p>
        <h2>Let's work <em>together</em>.</h2>
      </section>
    </>
  );
}

export default App;