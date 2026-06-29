import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';

const VideoModal = ({ video, onClose }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-0">
    <div className="relative w-full h-full flex items-center justify-center">
      <iframe 
        src={`https://drive.google.com/file/d/${video.id}/preview`}
        className="w-full h-full"
        allow="autoplay"
        title="Video Player"
      />
      <button onClick={onClose} className="absolute top-8 right-8 bg-black/50 text-white p-4 rounded-full z-50">CLOSE ✕</button>
    </div>
  </motion.div>
);

const Projects = () => {
  const { tab } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });
  const pathLength = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const generatePath = () => {
    const N = data.length || 1;
    let path = '';
    for (let i = 0; i < N; i++) {
      const x = i % 2 === 0 ? 2 : 98;
      const y = (i + 0.5) * (100 / N);
      
      if (i === 0) {
        path += `M 50 0 C 50 ${y/2} ${x} ${y/2} ${x} ${y} `;
      } else {
        const prevX = i % 2 === 0 ? 98 : 2;
        const prevY = (i - 0.5) * (100 / N);
        const midY = (prevY + y) / 2;
        path += `C ${prevX} ${midY} ${x} ${midY} ${x} ${y} `;
      }
    }
    const lastX = (N - 1) % 2 === 0 ? 2 : 98;
    const lastY = (N - 0.5) * (100 / N);
    path += `C ${lastX} ${(lastY + 100) / 2} 50 ${(lastY + 100) / 2} 50 100`;
    return path;
  };
  const svgPath = generatePath();

  useEffect(() => {
    const fetchData = async () => {
      setData([]);
      if (tab === 'editing') {
        const folderId = import.meta.env.VITE_DRIVE_FOLDER_ID || import.meta.env.REACT_APP_DRIVE_FOLDER_ID || '';
        const apiKey = import.meta.env.VITE_GOOGLE_DRIVE_API_KEY || import.meta.env.REACT_APP_GOOGLE_DRIVE_API_KEY || '';
        const url = `https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents+and+mimeType+contains+'video'&fields=files(id,name,thumbnailLink)&key=${apiKey}`;
        const res = await fetch(url).then(r => r.json());
        if (res.files) {
          setData(res.files.map(f => ({ 
            id: f.id,
            title: f.name.replace(/\.[^/.]+$/, ""), 
            image: f.thumbnailLink 
          })));
        }
      } else {
        const res = await fetch('/coding.txt').then(r => r.text());
        setData(res.split('\n').filter(l => l.trim()).map(l => {
          const [name, link, why] = l.split('|');
          return { name, link: link?.trim(), why: why?.trim() };
        }));
      }
    };
    fetchData();
  }, [tab]);

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 bg-[#050505] text-white overflow-hidden">
      <AnimatePresence>{activeVideo && <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />}</AnimatePresence>
      
      <div className="flex justify-center mb-24 relative z-20">
        <div className="relative flex p-1 bg-[#111] rounded-full border border-white/10">
          <motion.div className="absolute top-1 bottom-1 w-[calc(50%-0.25rem)] rounded-full bg-[#FF6A00] z-0" animate={{ left: tab === 'editing' ? '0.25rem' : '50%' }} />
          <button onClick={() => navigate('/projects/editing')} className={`relative z-10 px-8 py-3 text-sm font-bold uppercase transition-colors ${tab === 'editing' ? 'text-white' : 'text-neutral-500 hover:text-white/70'}`}>Editing</button>
          <button onClick={() => navigate('/projects/coding')} className={`relative z-10 px-8 py-3 text-sm font-bold uppercase transition-colors ${tab === 'coding' ? 'text-white' : 'text-neutral-500 hover:text-white/70'}`}>Coding</button>
        </div>
      </div>

      <div ref={containerRef} className="max-w-4xl mx-auto flex flex-col gap-12 relative py-8">
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 hidden md:block" preserveAspectRatio="none" viewBox="0 0 100 100">
          <path d={svgPath} vectorEffect="non-scaling-stroke" stroke="rgba(255,255,255,0.05)" strokeWidth="4" fill="none" />
          <motion.path 
            d={svgPath} 
            vectorEffect="non-scaling-stroke" 
            stroke="#FF6A00" 
            strokeWidth="4" 
            fill="none" 
            style={{ pathLength }} 
            className="drop-shadow-[0_0_8px_rgba(255,106,0,0.8)]"
          />
        </svg>

        {data.map((item, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 50 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, margin: "-50px" }}
            className={`p-6 rounded-2xl relative z-10 shadow-2xl w-full md:w-[calc(50%-2rem)] transition-all duration-300 ${
              tab === 'coding' ? 'bg-gradient-to-br from-[#151515] to-[#050505] border border-white/5 border-l-2 border-l-[#FF6A00]' : 'bg-[#0a0a0a] border border-white/5'
            } ${i % 2 === 0 ? 'md:self-start' : 'md:self-end'}`}
          >
            <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#FF6A00] ring-[6px] ring-[#050505] shadow-[0_0_15px_rgba(255,106,0,0.5)] animate-pulse ${i % 2 === 0 ? '-left-3' : '-right-3'}`} />

            {tab === 'editing' ? (
              <>
                <div onClick={() => setActiveVideo(item)} className="cursor-pointer mb-6 overflow-hidden rounded-lg bg-black relative group shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1.5s] z-10 skew-x-12 pointer-events-none" />
                  
                  <img src={item.image} loading="lazy" className="w-full h-64 md:h-80 object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" alt={item.title} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative flex items-center justify-center w-24 h-24 opacity-90 group-hover:scale-110 transition-transform duration-500">
                      <div className="absolute inset-0 border-2 border-dashed border-[#FF6A00] rounded-full animate-[spin_8s_linear_infinite]" />
                      <div className="absolute inset-2 bg-[#FF6A00]/40 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(255,106,0,0.3)]">
                        <span className="text-white text-2xl ml-1 drop-shadow-md">▶</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-xl">{item.title}</h3>
                  <button onClick={() => setActiveVideo(item)} className="text-xs font-bold uppercase tracking-wider text-[#FF6A00] hover:text-white transition-colors">Play ▶</button>
                </div>
              </>
            ) : (
              <>
                <h3 className="font-bold text-2xl mb-2">{item.name}</h3>
                <p className="text-neutral-400 mb-4">{item.why}</p>
                <a href={item.link} target="_blank" rel="noreferrer" className="text-xs font-bold uppercase border-b border-[#FF6A00] hover:text-[#FF6A00] transition-colors">VIEW GITHUB ↗</a>
              </>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
export default Projects;