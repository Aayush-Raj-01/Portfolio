import React, { useState, useRef, useEffect } from 'react'; 
import "./Homec.css"
import About from './About'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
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

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothConfig = { stiffness: 50, damping: 20, mass: 1 };
  const smoothX = useSpring(mouseX, smoothConfig);
  const smoothY = useSpring(mouseY, smoothConfig);

  const nameSolidX = useTransform(smoothX, v => v * -1);
  const nameSolidY = useTransform(smoothY, v => v * -1);

  const photoX = useTransform(smoothX, v => v * 0.5);
  const photoY = useTransform(smoothY, v => (v * 0.5) - 120);

  const nameStrokeX = useTransform(smoothX, v => v * 0.2);
  const nameStrokeY = useTransform(smoothY, v => v * 0.2);
  const constraintsRef = useRef(null);

  const handleMouseMove = (e) => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const moveX = (e.clientX - centerX) / 40; 
    const moveY = (e.clientY - centerY) / 40;
    mouseX.set(moveX);
    mouseY.set(moveY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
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
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <div className="grid place-items-center w-full max-w-8xl homepos relative pointer-events-none">
          
          <motion.div 
            className="col-start-1 row-start-1 z-0 w-full"
            initial={{opacity:0,y:100}} animate={{opacity:1,y:0}} transition={{duration:1,delay:2.2,ease:"easeOut"}}
          >
            <motion.img 
              src={myProfilename} 
              alt="Solid Name" 
              className="col-start-1 row-start-1 z-0 w-full object-contain" 
              style={{ x: nameSolidX, y: nameSolidY }}
            />
          </motion.div>
          
          <motion.div 
            className="col-start-1 row-start-1 z-10 pointer-events-auto"
            initial={{opacity:0,y:100}} animate={{opacity:1,y:0}} transition={{duration:1,delay:2.5,ease:"easeOut"}}
          >
            <motion.img 
              src={myProfileImage} 
              alt="Aayush" 
              className="col-start-1 row-start-1 z-10 object-cover object-top mephoto translate-y-5" 
              style={{ x: photoX, y: photoY }} 
            />
          </motion.div>
          
          <motion.div 
            className="col-start-1 row-start-1 z-20 w-full pointer-events-none"
            initial={{opacity:0,y:100}} animate={{opacity:1,y:0}} transition={{duration:1,delay:2.7,ease:"easeOut"}}
          >
            <motion.img 
              src={myProfilenamestroke} 
              alt="Stroke Name" 
              className="col-start-1 row-start-1 z-12 w-full object-contain pointer-events-none" 
              style={{ x: nameStrokeX, y: nameStrokeY }}
            />
          </motion.div>

        </div>
      </div>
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
              className='w-20 h-20 object-cover drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)]'

              animate={{
                y: [0, -20, 0],
                rotateZ: [-3, 3, -3],
              }}
              transition={{
                /* THE FIX: Applying the loop specifically allows hover scaling to work perfectly! */
                y: {
                  duration: floatduration,
                  ease: "easeInOut",
                  repeat: Infinity,
                  delay: index * 1.5,
                },
                rotateZ: {
                  duration: floatduration * 1.5,
                  ease: "easeInOut",
                  repeat: Infinity,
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