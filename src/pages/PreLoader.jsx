import React, { useEffect } from 'react'
import { motion } from "framer-motion";

const PreLoader = () => {

  return (
    <>
    <div>
      
        <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none"
        exit={{
          opacity: 0,
          transition: {
            delay: 0.8,
            duration: 0.5,
          },
        }}
      >
        <div>
          <motion.span 
            className="noai bg-gradient-to-br from-white/80 to-white/20 bg-clip-text text-5xl md:text-7xl lg:text-8xl xl:text-10xl font-extrabold text-transparent drop-shadow-lg"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            NO AI ZONE LOADING ....
          </motion.span>
        </div>
      </motion.div>
      <motion.div className="fixed inset-0 z-35 flex pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div key={i} className="flex-1 bg-gradient-to-b from-[#ff7b00] to-[#0D0D0D]"
          exit={{
            y: "-105%",
            transition: {
              duration: 1.3,
              delay: i * 0.1
            }
          }}
          >
          </motion.div>
        ))}
      </motion.div>
      <motion.div className="fixed inset-0 z-32 flex pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div key={i} className="flex-1 bg-[#0D0D0D]"
          exit={{
            y: "-105%",
            filter: "blur(8px)",
            
            transition: {
              duration: 1.3,
              delay: i * 0.1 + 0.05,
            }
          }}
          >
          </motion.div>
        ))}
      </motion.div>
        </div>
    </>
  )
}

export default PreLoader