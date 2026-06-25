import React, { useEffect } from 'react'
import { motion } from "framer-motion";

const PreLoader = () => {




  return (
    <>
    <div>
      
      <motion.div
        className="absolute inset-0 z-50 flex items-center justify-center"
        exit={{
          opacity: 0,
          transition: {
            delay: 0.7,
            duration: 0.3,
          },
        }}
      >
        <div>
          <span className="noai bg-gradient-to-br from-white/80 to-white/20 bg-clip-text text-5xl md:text-7xl lg:text-8xl xl:text-10xl font-extrabold text-transparent drop-shadow-lg -py-1000"
          >
            NO AI ZONE LOADING ....
          </span>
        </div>
      </motion.div>
      <motion.div className="fixed inset-0 z-35 flex">
        {[...Array(8)].map((_, i) => (
          <motion.div key={i} className="flex-1 bg-gradient-to-b from-[#ff7b00] to-[#0D0D0D]"
          exit={{
            y: "-105%",
            transition: {
              duration: 1,
              delay: i * 0.1
            }
          }}
          >
          </motion.div>
        ))}
      </motion.div>
      <motion.div className="fixed inset-0 z-32 flex">
        {[...Array(8)].map((_, i) => (
          <motion.div key={i} className="flex-1 bg-[#0D0D0D]"
          exit={{
            y: "-105%",
            filter: "blur(8px)",
            
            transition: {
              duration: 1,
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