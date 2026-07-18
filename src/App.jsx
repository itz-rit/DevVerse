import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Skills from "./components/Skills/Skills";
import Timeline from "./components/Timeline/Timeline";

function App() {
  return (
    <>
    <Navbar />
    <Hero />
    <About />
    <Skills />
    <Projects />
      <Timeline />
    <Contact />
    <Footer />
  
    </>
  );
}

export default App;