import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import PreLoader from "./pages/PreLoader";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";
import Navbar from "./Navbar"

function App() {

  const [isLoading,setIsLoading] = useState(true);

  useEffect(()=>{
      const timer = setTimeout( () =>{
        setIsLoading(false);
      },2000)

       return () => clearTimeout(timer);
  },[])
  return (
    <>
  {/* <AnimatePresence mode="wait">
  {isLoading && <PreLoader />}
</AnimatePresence> */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

export default App;