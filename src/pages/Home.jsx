import React, { useState, useRef, useEffect } from 'react'; 
import "./Homec.css"
import About from './About'
import { motion } from 'framer-motion';

// PNGS
import myProfileImage from '../assets/me.png';
import myProfilename from '../assets/name.png';
import myProfilenamestroke from '../assets/name_stroke.png';
import floatImg1 from '../assets/computer.png'
import floatImg2 from '../assets/file.png'
import floatImg3 from '../assets/e_icon.png'
import floatImg4 from '../assets/recyclebin.png'

const cornerCoordinates = [
  { top: '10%', left: '8%' },     
  { top: '10%', right: '8%' },    
  { bottom: '10%', left: '8%' }, 
  { bottom: '10%', right: '8%' }  
]

export default function Home() {

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  // THE FIX: The reference that represents the entire screen area
  const constraintsRef = useRef(null);

  const handleMouseMove = (e) => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const moveX = (e.clientX - centerX) / 40; 
    const moveY = (e.clientY - centerY) / 40;
    setMousePos({ x: moveX, y: moveY });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const floatduration = 6;
  const floatImages = [floatImg1, floatImg2, floatImg3, floatImg4];

  return (
    <>
    
    <div 
      ref={constraintsRef}
      className="relative w-full h-screen overflow-hidden" 
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      id='home'
    >
      
      {/* Centered Portfolio Stack */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <div className="grid place-items-center w-full max-w-8xl homepos relative pointer-events-none">
          
          <motion.div 
            className="col-start-1 row-start-1 z-0 w-full"
            initial={{opacity:0,y:100}} animate={{opacity:1,y:0}} transition={{duration:1,delay:2.2,ease:"easeOut"}}
          >
            <img 
              src={myProfilename} 
              alt="Solid Name" 
              className="col-start-1 row-start-1 z-0 w-full object-contain transition-transform duration-200 ease-out" 
              style={{ transform: `translate(${mousePos.x * -1}px, ${mousePos.y * -1}px)` }}
            />
          </motion.div>
          
          <motion.div 
            className="col-start-1 row-start-1 z-10 pointer-events-auto"
            initial={{opacity:0,y:100}} animate={{opacity:1,y:0}} transition={{duration:1,delay:2.5,ease:"easeOut"}}
          >
            <img 
              src={myProfileImage} 
              alt="Aayush" 
              className="col-start-1 row-start-1 z-10 object-cover object-top mephoto transition-transform duration-200 ease-out translate-y-5" 
              style={{ transform: `translate(${mousePos.x * 0.5}px, calc(-120px + ${mousePos.y * 0.5}px))` }} 
            />
          </motion.div>
          
          <motion.div 
            className="col-start-1 row-start-1 z-20 w-full pointer-events-none"
            initial={{opacity:0,y:100}} animate={{opacity:1,y:0}} transition={{duration:1,delay:2.7,ease:"easeOut"}}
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

      {/* Floating Images Wrapper */}
      <div className="absolute inset-0 pointer-events-none">
        {floatImages.map((imgSrc, index) => (

          <div
            key={index}
            style={cornerCoordinates[index]}
            className="absolute z-30 pointer-events-auto"
          >
            <motion.img
              src={imgSrc}
              alt="Floating Element"
              className='w-20 h-20 object-cover'

              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                /* THE FIX: Applying the loop specifically to 'y' allows hover scaling to work perfectly! */
                y: {
                  duration: floatduration,
                  ease: "easeInOut",
                  repeat: Infinity,
                  delay: index * 1.5,
                }
              }}
              whileHover={{ scale: 1.15, cursor: "grab" }}
              whileTap={{ scale: 0.95, cursor: "grabbing" }}

              drag
              /* THE FIX: Re-applied the full screen boundaries so they share the exact same massive area */
              dragConstraints={constraintsRef}
              dragElastic={0.1}
            />
          </div>

        ))}
      </div>

    </div>
      <About />
      </>
  )
}