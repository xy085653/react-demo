import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Features from "./components/Features";
import Process from "./components/Process";
import Showcase from "./components/Showcase";
import Testimonials from "./components/Testimonials";
import Clients from "./components/Clients";
import Cta from "./components/Cta";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <div className="grain-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <Process />
        <Showcase />
        <Testimonials />
        <Clients />
        <Cta />
      </main>
      <Footer />
    </>
  );
}

export default App;
