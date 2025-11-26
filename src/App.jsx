import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Features from "./components/Features";
import Footer from "./components/Footer";
import MoodDetector from "./components/MoodDetector";

function App() {
  return (
    <Router>
      <div className="font-sans overflow-hidden">
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <Features />
                <Footer />
              </>
            }
          />
          <Route path="/mood" element={<MoodDetector />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
