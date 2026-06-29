import React, { useRef, useState, useEffect, useMemo } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring, animate } from 'framer-motion';

const ScrubLine = ({ children }) => {
  const lineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start 90%", "start 50%"]
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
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

export const Highlight = ({ children, colorClass = "bg-[#dc5c00]" }) => {
  return (
    <span className='relative inline-block px-1 whitespace-nowrap overflow-hidden text-white font-bold hitxt'>
      <span className='relative z-0'>{children}</span>
      <motion.span
        variants={{
          hidden: { x: "0%" },
          visible: { x: "-100%" }
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-30% 0px -40% 0px" }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        className={`absolute top-0 left-0 w-full h-full ${colorClass}`}
      />
    </span>
  )
}

const InteractivePill = ({ name }) => {
  const [dodgeOffset, setDodgeOffset] = useState({
    x: 0,
    y: 0
  });

  const floatDuration = useMemo(
    () => 3 + Math.random() * 2, []
  );

  const floatDelay = useMemo(
    () => Math.random() * 2,
    []
  );

  const floatDistance = useMemo(
    () => (Math.random() > 0.5 ? 6 : -6), []
  );

  const handleFlee = () => {
    const jumpX = (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 25 + 15);
    const jumpY = (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 25 + 15);
    setDodgeOffset({
      x: jumpX,
      y: jumpY
    });
  };
  
  const handleReset = () => {
    setDodgeOffset({
      x: 0,
      y: 0
    });
  };

  return (
    <div className='p-3 cursor-cursor' onMouseEnter={handleFlee} onMouseLeave={handleReset}>
      <motion.div animate={{ x: dodgeOffset.x, y: dodgeOffset.y }} transition={{ type: "spring", stiffness: 60, damping: 10 }}>
        <motion.div animate={{ y: [floatDistance, -floatDistance, floatDistance], opacity: [0.6, 1, 0.6] }} transition={{ duration: floatDuration, repeat: Infinity, ease: "easeInOut", delay: floatDelay }} className="px-6 py-3 flex justify-center items-center font-bold rounded-full bg-white/[0.03] backdrop-blur-xl border border-white/10 text-neutral-400 shadow-[0_4px_30px_rgba(0,0,0,0.1)] hover:bg-gradient-to-r hover:from-[#ff6a00] hover:to-[#dc5c00] hover:text-white hover:border-[#ff6a00]/50 hover:shadow-[0_0_40px_rgba(255,106,0,0.6)] hover:scale-110 hover:-rotate-2 transition-all duration-300 ease-out whitespace-nowrap will-change-transform">
          {name}
        </motion.div>
      </motion.div>
    </div>
  )
}

const SkillRow = ({ skills, direction = 1, speed = 80 }) => {
  if (!skills || skills.length === 0)
    return null;

  return (
    <div className="flex w-full py-1">
      <motion.div className='flex gap-2 w-max pr-2 will-change-transform' animate={{ x: direction === 1 ? ["0%", "-50%"] : ["-50%", "0%"] }} transition={{ duration: speed, repeat: Infinity, ease: "linear" }}>
        {[...skills, ...skills].map(
          (skill, index) => (
            <InteractivePill key={index} name={skill} />
          )
        )}
      </motion.div>
    </div>
  )
}
const AnimatedRank = () => {
  const count = useMotionValue(10000);
  const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString() + "+");

  useEffect(() => {
    const controls = animate(count, 999999, {
      duration: 120, // Slower counting speed
      ease: "linear",
      repeat: Infinity,
      repeatType: "loop"
    });
    return controls.stop;
  }, [count]);

  return <motion.span>{rounded}</motion.span>;
};

const FloatingIcon = ({ children, style, delay = 0, duration = 4 }) => {
  return (
    <motion.div
      className="absolute drop-shadow-xl"
      style={{ 
        top: style.top, 
        left: style.left, 
        right: style.right, 
        bottom: style.bottom,
        transformStyle: "preserve-3d" 
      }}
      initial={{ z: style.z, scale: style.scale || 1 }}
      animate={{ 
        y: ["-15px", "15px", "-15px"],
        rotateZ: ["-10deg", "10deg", "-10deg"]
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay
      }}
    >
      {children}
    </motion.div>
  )
}

const ProjectCard = ({ title, subtitle, href, bgClass, glowColor, icons }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["20deg", "-20deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-20deg", "20deg"]);
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["100%", "-100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["100%", "-100%"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d", // Required for inner 3D popping
      }}
      className="group relative flex items-center justify-center w-72 h-96 sm:w-80 sm:h-[400px] rounded-3xl cursor-pointer transition-shadow duration-300"
    >
      <div className={`absolute inset-[-4px] -z-10 rounded-[2rem] bg-gradient-to-br ${glowColor} blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      <div className={`absolute inset-0 rounded-3xl overflow-hidden border border-white/10 ${bgClass}`}>
        <motion.div
          style={{ x: glareX, y: glareY }}
          className="absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-3xl pointer-events-none opacity-30 group-hover:opacity-80 transition-opacity duration-300"
        />
      </div>
      <div 
        className="relative w-full h-full flex flex-col items-center justify-center pointer-events-none" 
        style={{ transformStyle: "preserve-3d" }}
      >
        <div 
          style={{ transform: "translateZ(30px)" }} 
          className="absolute inset-6 border border-white/5 rounded-2xl" 
        />
        {icons && icons.map((iconProps, i) => (
          <FloatingIcon key={i} {...iconProps} />
        ))}
        <div 
          style={{ transform: "translateZ(90px)" }}
          className="font-['dtgetai'] text-5xl text-white font-black tracking-widest drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)]"
        >
          {title}
        </div>
        <div 
          style={{ transform: "translateZ(60px)" }}
          className="mt-6 px-5 py-2 bg-black/40 backdrop-blur-md rounded-full text-xs sm:text-sm font-bold text-white tracking-[0.2em] uppercase border border-white/10 shadow-xl"
        >
          {subtitle}
        </div>
      </div>
    </motion.a>
  );
};

const ReactiveContactCard = ({ link, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a 
      href={link.url} 
      target="_blank" 
      rel="noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d"
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className={`group relative flex flex-col justify-between p-8 h-40 rounded-3xl border border-white/5 bg-[#0a0a0a] transition-all duration-300 ${link.hoverBorder} hover:shadow-[0_20px_40px_rgba(0,0,0,0.8)]`}
    >
      <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${link.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      
      <div className="relative z-10 flex flex-col h-full justify-between pointer-events-none" style={{ transformStyle: "preserve-3d", transform: "translateZ(30px)" }}>
        <span className="text-neutral-500 font-bold uppercase tracking-widest text-xs drop-shadow-md" style={{ transform: "translateZ(10px)" }}>{link.subtitle}</span>
        <span className={`text-3xl font-black text-white font-['dtgetai'] tracking-wider transition-colors duration-300 ${link.hoverText} drop-shadow-xl`} style={{ transform: "translateZ(40px)" }}>
          {link.name}
          <span className="inline-block ml-2 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">↗</span>
        </span>
      </div>
    </motion.a>
  );
};

const About = () => {
  const [skillRows, setSkillRows] = useState([]);

  useEffect(() => {
    fetch("/skill.txt")
      .then((response) => response.text())
      .then((text) => {
        const allskills = text
          .split("\n")
          .filter(skill => skill.trim() !== "");
        const numRows = 8;
        const itemsPerRow = Math.ceil(
          allskills.length / numRows
        );
        const dividedRows = []
        for (let i = 0; i < numRows; i++) {
          dividedRows.push(
            allskills.slice(
              i * itemsPerRow,
              (i + 1) * itemsPerRow
            )
          );
        }
        setSkillRows(dividedRows);
      })
      .catch((err) =>
        console.error("Could not load Skill.txt ", err));
  }, []);

  return (
    <section id="about" className="relative w-full flex flex-col items-center overflow-hidden">

      <div className='bg-gradient-to-b from-[#111111] to-[#FF6A00] w-full'>
        <div className='text-center flex flex-col'>
          <h2 className="abtxt font-black tracking-tighter text-white font-['dtgetai'] ">
            <ScrubLine>Getting it wrong until I get it right</ScrubLine>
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
          <h2 className="abtxt mt-32 ctst font-black tracking-[0.05em] text-white font-['dtgetai'] ">
            <ScrubLine>CURRENT STATUS</ScrubLine>
          </h2>
          <p className="abptxt mt-2 text-neutral-400">
            <ScrubLine>Currently pursuing </ScrubLine>
            <Highlight>B.TECH</Highlight>
            <ScrubLine>in</ScrubLine>
            <Highlight>Computer Science & Engineering</Highlight>
          </p>
          <p className="abptxt mt-3 text-neutral-400 font-['dtgetai']">
            <ScrubLine>from College RANK </ScrubLine>
            <Highlight><AnimatedRank /></Highlight>
          </p>
          <p className="abptxt sesyear mt-10 text-neutral-400">
            <ScrubLine>Session </ScrubLine>
            <Highlight colorClass='bg-[#F97316]'>2025-2029</Highlight>
          </p>
          <div className='h-1 mt-30 '></div>
        </div>
      </div >

      <div
        id='skills'
        className="relative text-center flex flex-col w-full bg-[#050505] pb-20 pt-40 border-t border-white/5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.03) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      >
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[40vw] h-[40vw] bg-[#FF6A00]/10 blur-[120px] rounded-full pointer-events-none z-0" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[30vw] h-[30vw] bg-[#dc5c00]/10 blur-[100px] rounded-full pointer-events-none z-0" />

        <div>
          <h2 className="abtxt mb-16 ctst font-black tracking-tighter text-white font-['dtgetai'] relative z-10 drop-shadow-2xl">
            <ScrubLine>WHAT I AM INTO</ScrubLine>
          </h2>

          <div className="relative flex flex-col pt-20 w-full z-10">
            <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#050505] to-transparent z-20 pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#050505] to-transparent z-20 pointer-events-none" />

            {skillRows.map((row, index) => (
              <SkillRow
                key={index}
                skills={row}
                direction={index % 2 === 0 ? 1 : -1}
                speed={index % 2 === 0 ? 80 : 110}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="min-h-[900px] flex flex-col items-center w-full bg-[#FF6A00] relative pt-32 pb-20 px-4 overflow-hidden" style={{ perspective: "1000px" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF6A00] via-[#ea580c] to-[#c2410c] pointer-events-none z-0" />
        <div className="absolute top-40 -left-1/4 w-[150%] flex overflow-hidden pointer-events-none opacity-20 mix-blend-overlay z-0">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex whitespace-nowrap font-['dtgetai'] text-[15vw] font-black text-black tracking-widest"
          >
            CREATE BUILD CODE EDIT REALM CREATE BUILD CODE EDIT REALM CREATE BUILD CODE EDIT REALM
          </motion.div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000f_1px,transparent_1px),linear-gradient(to_bottom,#0000000f_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none z-0" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.2)_0%,transparent_70%)] pointer-events-none z-0" />

        <h2 className="abtxt mb-24 ctst font-black tracking-tighter text-[#111] font-['dtgetai'] drop-shadow-md relative z-10">
          <ScrubLine>PROJECTS</ScrubLine>
        </h2>
        <div className="flex flex-col md:flex-row gap-20 md:gap-32 w-full max-w-6xl justify-center items-center pt-20">
          
          <div className="relative">

            <ProjectCard 
              title="EDITING"
              subtitle="Visual Realm"
              href="/projects/editing" 
              bgClass="bg-[#111111]" 
              glowColor="from-[#a855f7] via-[#ec4899] to-[#3b82f6]"
              icons={[
                { // Camera - Purple
                  style: { top: '15%', left: '10%', z: 80, scale: 1.5 },
                  delay: 0,
                  children: <svg className="w-10 h-10 text-[#a855f7] drop-shadow-[0_0_12px_rgba(168,85,247,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>
                },
                { // Scissors - Pink
                  style: { bottom: '20%', right: '10%', z: 120, scale: 1.3 },
                  delay: 1,
                  children: <svg className="w-12 h-12 text-[#ec4899] drop-shadow-[0_0_12px_rgba(236,72,153,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="6" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><line x1="20" y1="4" x2="8.12" y2="15.88"></line><line x1="14.47" y1="14.48" x2="20" y2="20"></line><line x1="8.12" y1="8.12" x2="12" y2="12"></line></svg>
                },
                { // Film - Blue
                  style: { top: '25%', right: '15%', z: 40, scale: 1 },
                  delay: 2,
                  children: <svg className="w-8 h-8 text-[#3b82f6] drop-shadow-[0_0_10px_rgba(59,130,246,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>
                },
                { // Clapperboard - Red
                  style: { bottom: '30%', left: '15%', z: 90, scale: 1.1 },
                  delay: 0.5,
                  children: <svg className="w-9 h-9 text-[#ef4444] drop-shadow-[0_0_12px_rgba(239,68,68,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z"></path><path d="M2 8h20"></path><path d="m4 4 4 4"></path><path d="m10 4 4 4"></path><path d="m16 4 4 4"></path></svg>
                },
                { // Image - Teal
                  style: { top: '40%', right: '5%', z: 110, scale: 1.4 },
                  delay: 1.5,
                  children: <svg className="w-10 h-10 text-[#14b8a6] drop-shadow-[0_0_12px_rgba(20,184,166,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                },
                { // Wand - Yellow
                  style: { bottom: '15%', left: '40%', z: 60, scale: 1.2 },
                  delay: 2.5,
                  children: <svg className="w-8 h-8 text-[#eab308] drop-shadow-[0_0_12px_rgba(234,179,8,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m15 5 4 4"></path><path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"></path><path d="m8 6 2-2"></path><path d="m18 16 2-2"></path><path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"></path><path d="m21 21-1.5-1.5"></path></svg>
                }
              ]}
            />
          </div>
          
          <div className="relative">

            <ProjectCard 
              title="CODING" 
              subtitle="Logic Engine"
              href="/projects/coding" 
              bgClass="bg-[#111111]" 
              glowColor="from-[#FF6A00] via-[#dc5c00] to-transparent"
              icons={[
                { // Brackets - Orange
                  style: { top: '20%', left: '10%', z: 100, scale: 1.4 },
                  delay: 0.5,
                  children: <svg className="w-10 h-10 text-[#FF6A00]/80 drop-shadow-[0_0_15px_rgba(255,106,0,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                },
                { // Terminal - Orange
                  style: { bottom: '15%', right: '15%', z: 70, scale: 1.2 },
                  delay: 1.5,
                  children: <svg className="w-12 h-12 text-[#FF6A00]/60 drop-shadow-[0_0_15px_rgba(255,106,0,0.3)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>
                },
                { // Server - Orange
                  style: { top: '10%', right: '20%', z: 130, scale: 1 },
                  delay: 2.5,
                  children: <svg className="w-8 h-8 text-[#FF6A00]/70 drop-shadow-[0_0_12px_rgba(255,106,0,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
                },
                { // Gear - Orange
                  style: { bottom: '25%', left: '15%', z: 90, scale: 1.3 },
                  delay: 1,
                  children: <svg className="w-9 h-9 text-[#FF6A00]/50 drop-shadow-[0_0_12px_rgba(255,106,0,0.2)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                },
                { // Git Branch - Orange
                  style: { top: '40%', right: '5%', z: 110, scale: 1.5 },
                  delay: 0,
                  children: <svg className="w-10 h-10 text-[#FF6A00]/90 drop-shadow-[0_0_12px_rgba(255,106,0,0.5)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="6" y1="3" x2="6" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path></svg>
                },
                { // Monitor - Orange
                  style: { bottom: '15%', left: '40%', z: 50, scale: 1.1 },
                  delay: 2,
                  children: <svg className="w-8 h-8 text-[#FF6A00]/60 drop-shadow-[0_0_12px_rgba(255,106,0,0.3)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
                }
              ]}
            />
          </div>
        </div>
      </div>
      <div id="contacts" className="w-full bg-[#050505] flex flex-col items-center justify-center pt-32 relative overflow-hidden border-t border-white/5">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 px-6 py-2 rounded-full border border-green-500/30 bg-green-500/10 flex items-center gap-3 shadow-[0_0_20px_rgba(34,197,94,0.2)]"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]" />
          <span className="text-green-500 font-bold tracking-widest text-sm uppercase">Open to Work</span>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="abtxt mb-16 font-black tracking-tighter text-white font-['dtgetai'] drop-shadow-[0_0_30px_rgba(255,106,0,0.6)] text-center z-10"
        >
          LET'S CONNECT
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 w-full px-6 md:px-12 xl:px-20 z-10 mb-32">
          {[
            { name: "Email", url: "https://mail.google.com/mail/?view=cm&fs=1&to=Aush110804@gmail.com&su=Portfolio%20Inquiry:%20Let's%20Connect!&body=Hi%20Aayush,%0A%0AI%20saw%20your%20portfolio%20and%20would%20love%20to%20talk%20about...", subtitle: "Aush110804@gmail.com", color: "from-red-500/20 to-transparent", hoverBorder: "group-hover:border-red-500/50", hoverText: "group-hover:text-red-500" },
            { name: "LinkedIn", url: "https://www.linkedin.com/in/aayush-raj-a70a63272/", subtitle: "Professional Network", color: "from-blue-500/20 to-transparent", hoverBorder: "group-hover:border-blue-500/50", hoverText: "group-hover:text-blue-500" },
            { name: "GitHub", url: "https://github.com/Aayush-Raj-01", subtitle: "Code Repository", color: "from-white/20 to-transparent", hoverBorder: "group-hover:border-white/50", hoverText: "group-hover:text-white" },
            { name: "LeetCode", url: "https://leetcode.com/u/RashmalaiOG/", subtitle: "Problem Solving", color: "from-yellow-500/20 to-transparent", hoverBorder: "group-hover:border-yellow-500/50", hoverText: "group-hover:text-yellow-500" },
            { name: "Instagram", url: "https://www.instagram.com/rashmalaiog/", subtitle: "Social Media", color: "from-pink-500/20 to-transparent", hoverBorder: "group-hover:border-pink-500/50", hoverText: "group-hover:text-pink-500" }
          ].map((link, i) => (
            <ReactiveContactCard key={i} link={link} index={i} />
          ))}
        </div>
        <div className="w-full bg-black py-12 flex items-center justify-center border-t border-white/5">
          <h1 className="font-['dtgetai'] text-[10vw] leading-none text-white/[0.03] font-black tracking-widest text-center select-none w-full overflow-hidden whitespace-nowrap">
            AAYUSH RAJ
          </h1>
        </div>

      </div>
    </section>
  )
}

export default About;