import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navigation } from "@/sections/Navigation";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Blog } from "@/sections/Blog";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";
import { Analytics } from "@/components/Analytics";
import { AdminLogin } from "@/pages/Admin/Login";
import { AdminDashboard } from "@/pages/Admin/Dashboard";

function Portfolio() {
  return (
    <div className="min-h-screen bg-dark">
      <Analytics />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <PerformanceMonitor />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
