import React, { Children, useRef } from 'react'
import {motion,useScroll,useTransform } from 'framer-motion';

const ScrubLine = ({ children }) => {
  const lineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset:["start 90%","start 50%"]
  });

  const opacity = useTransform(scrollYProgress,[0,1],[0,1]);
  return(
    <motion.span 
      ref={lineRef} 
      style={{ opacity }} 
      initial={{ opacity: 0 }} 
      className="inline-block mr-[0.25em]"
    >
    {children}
  </motion.span>
  )
}

export const Highlight = ({ children }) => {
return (
  <span className='relative inline-block px-1 whitespace-nowrap overflow-hidden text-white font-bold hitxt' >
    <span className='relative z-0'>{children}</span>
    <motion.span 
      variants={{
        hidden: { x: "0%" },     
        visible: { x: "-110%" } 
      }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      className="absolute top-0 left-0 w-full h-full bg-[#dc5c00]" 
    />
  </span>
)
}
const About = () => {


  return (
    <section id="about" className="relative w-full bg-[#111111] flex flex-col items-center px-6">

      <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{
        once:false,margin:"0px 0px -70% 0px"
      }}
      className='text-center flex flex-col '
      >
        <h2 className="abtxt font-black tracking-tighter text-white font-['dtgetai'] ">
          <ScrubLine>Getting it wrong until -I get it right</ScrubLine>
        </h2>
        <p className="abptxt mt-7 text-neutral-400">
          <ScrubLine>A Editor which brings</ScrubLine>
          <Highlight>imagination</Highlight> 
          <ScrubLine>into</ScrubLine>
          <Highlight>REALM.</Highlight>
        </p>
        <p className="abptxt mt-2 text-neutral-400">
          <ScrubLine>Sipping the  </ScrubLine>
          <Highlight>COFFEE</Highlight> 
          <ScrubLine>, tapping the  </ScrubLine>
          <Highlight>Keyboard</Highlight> 
          <ScrubLine>and improvising the </ScrubLine>
          <Highlight>TECH.</Highlight>
        </p>
        <h2 className="abtxt mt-18 ctst font-black tracking-tighter text-white font-['dtgetai'] ">
          <ScrubLine>CURRENT STATUS</ScrubLine>
        </h2>
        <p className="abptxt mt-2 text-neutral-400">
          <ScrubLine>Currently pursuing </ScrubLine>
          <Highlight>B.TECH</Highlight> 
          <ScrubLine>in</ScrubLine>
          <Highlight>Computer Science & Engineering</Highlight>
        </p>
      </motion.div>

      <div className="h-[100vh]" />

    </section> 
  )
}

export default About
