import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { AnimatePresence } from "framer-motion";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import PreLoader from "./pages/PreLoader";
import Navbar from "./Navbar";
import Snowflakes from "./components/Snowflakes";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();
  const prevPathRef = useRef(null);

  useEffect(() => {
    const isCurrentlyProjects = location.pathname.startsWith('/projects');
    const wasProjects = prevPathRef.current ? prevPathRef.current.startsWith('/projects') : null;

    if (wasProjects === null) {

      setIsLoading(true);
      const timer = setTimeout(() => setIsLoading(false), 2000);
      prevPathRef.current = location.pathname;
      return () => clearTimeout(timer);
    } else if (isCurrentlyProjects !== wasProjects) {

      setIsLoading(true);
      const timer = setTimeout(() => setIsLoading(false), 2000);
      prevPathRef.current = location.pathname;
      return () => clearTimeout(timer);
    } else {

      setIsLoading(false);
      prevPathRef.current = location.pathname;
    }
  }, [location.pathname]);

  return (
    <>
      <Snowflakes />

      <AnimatePresence mode="wait">
        {isLoading && <PreLoader key="preloader" />}
      </AnimatePresence>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:tab" element={<Projects />} />
        
        {/* Catch-all route for unknown URLs */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;