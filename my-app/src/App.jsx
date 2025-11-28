import "./App.css";
import Header from "./pages/Header/Header"
import About from "./pages/About/About";
import Skills from "./pages/Skills/Skills";
import Projects from "./pages/Projects/Projects";
import Footer from "./pages/Footer/Footer"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "skeleton-css/css/skeleton.css";

function App() {
  return (
    <div>
      <Router>
        <Routes>
          
          <Route path="/" element={<Header />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
             <Route path="/projects" element={<Projects />} />
     <Route path="/contact" element={<Footer />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
