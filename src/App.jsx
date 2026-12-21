import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App(){
  return(
    <>
      <Navbar />
      <Hero />
      <section id="projects">
        <p className="label">01 / Projects</p>
        <h2>Things I've <em>built</em></h2>
      </section>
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