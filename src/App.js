import "./App.css";
import Navbar from "./components/navbar";
import Home from "./components/home";
import About from "./components/about";
import Experience from "./components/experience";
import Projects from "./components/projects";
import TechnicalSkills from "./components/technicalskills";
import Contact from "./components/contact";
import { profile } from "./data/portfolio";

function App() {
  return (
    <div className="min-h-screen bg-mist-50 text-ink-900">
      <Navbar />
      <main>
        <Home />
        <About />
        <Experience />
        <Projects />
        <TechnicalSkills />
        <Contact />
      </main>
      <footer className="border-t border-ink-900/10 bg-mist-50 px-5 py-8 text-center text-sm text-ink-600 md:px-8">
        © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind CSS.
      </footer>
    </div>
  );
}

export default App;
