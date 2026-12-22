import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Projects />

      <About />

      <section id="contact">
        <p className="label">03 / Contact</p>
        <h2>Let's work <em>together</em>.</h2>
      </section>
    </>
  );
}

export default App;