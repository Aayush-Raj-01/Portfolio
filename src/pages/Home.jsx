import React, { useState,useEffect } from 'react'; 
import "./Homec.css"
import { motion } from 'framer-motion';
import myProfileImage from '../assets/me.png';
import myProfilename from '../assets/name.png';
import myProfilenamestroke from '../assets/name_stroke.png';
import floatImg1 from '../assets/'

export default function Home() {
  // 1. State to hold our dynamic X and Y coordinates
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // 2. The Math: Calculate mouse distance from the center of the screen
  const handleMouseMove = (e) => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    // Divide by 40 to slow down the movement. Decrease 40 to make it more sensitive!
    const moveX = (e.clientX - centerX) / 40; 
    const moveY = (e.clientY - centerY) / 40;

    setMousePos({ x: moveX, y: moveY });
  };

  // 3. Reset everything perfectly to center when the mouse leaves the screen
  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };



  const floatduration = 6;

  return (
    <div 
      className="grid place-items-center h-screen overflow-hidden" 
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      
      <div className="grid place-items-center w-full max-w-8xl -translate-y-10 relative">
        
        {/* LAYER 1: Background Text (Moves opposite: * -1) */}
        <motion.div 
        className="col-start-1 row-start-1 z-0 w-full"
        initial={{opacity:0,y:100}}
        animate={{opacity:1,y:0}}
        transition={{duration:1,delay:2.2,ease:"easeOut"}}
        >

        <img 
          src={myProfilename} 
          alt="Solid Name" 
          /* Added duration-200 ease-out so it "glides" smoothly instead of jumping */
          className="col-start-1 row-start-1 z-0 w-full object-contain transition-transform duration-200 ease-out" 
          style={{ transform: `translate(${mousePos.x * -1}px, ${mousePos.y * -1}px)` }}
          />
          </motion.div>
        
        {/* LAYER 2: Portrait (Moves slowly: * 0.5) */}
        <motion.div 
        className="col-start-1 row-start-1 z-10"
        initial={{opacity:0,y:100}}
        animate={{opacity:1,y:0}}
        transition={{duration:1,delay:2.5,ease:"easeOut"}}
        >
        <img 
          src={myProfileImage} 
          alt="Aayush" 
          className="col-start-1 row-start-1 z-10 object-cover object-top mephoto transition-transform duration-200 ease-out translate-y-5" 
          /* ⚠️ CRITICAL: I moved your -translate-y-30 (-120px) directly into the math here so it doesn't get overwritten! */
          style={{ transform: `translate(${mousePos.x * 0.5}px, calc(-120px + ${mousePos.y * 0.5}px))` }} 
          />
          </motion.div>
        
        {/* LAYER 3: Stroke Text (Moves fastest: * 1.5) */}
        <motion.div 
        className="col-start-1 row-start-1 z-20 w-full pointer-events-none"
        initial={{opacity:0,y:100}}
        animate={{opacity:1,y:0}}
        transition={{duration:1,delay:2.7,ease:"easeOut"}}
        >
        <img 
          src={myProfilenamestroke} 
          alt="Stroke Name" 
          className="col-start-1 row-start-1 z-12 w-full object-contain pointer-events-none transition-transform duration-200 ease-out" 
          style={{ transform: `translate(${mousePos.x * 0.2}px, ${mousePos.y * 0.2}px)` }}
          />
          </motion.div>

      </div>

    </div>
  )
}