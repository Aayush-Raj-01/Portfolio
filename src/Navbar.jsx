import React, { useRef, useState, useEffect } from 'react';
import { NavLink, useLocation } from "react-router-dom";

const Navbar = () => {
    const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });
    const [isReady, setIsReady] = useState(false);
    const navRef = useRef(null);
    const location = useLocation();


    const movePill = () => {
        if (navRef.current) {
            const activeLink = navRef.current.querySelector('[aria-current="page"]');
            if (activeLink) {
                setPillStyle({
                    left: activeLink.offsetLeft,
                    width: activeLink.offsetWidth,
                    opacity: 1
                });
                setTimeout(() => setIsReady(true), 50);
                
            }
        }
    }
    useEffect(() => {
    const timer = setTimeout(movePill, 10);
    return () => clearTimeout(timer);
  }, [location]); 

  useEffect(() => {
    window.addEventListener('resize', movePill);
    return () => window.removeEventListener('resize', movePill);
  }, []);

    return (

        <nav className="flex justify-center py-4">
            <div ref={navRef} className="flex gap-4 px-4 py-2 rounded-full nave ">
                <div 
          className="sliding-gummy-pill"
          style={{
            left: `${pillStyle.left}px`,
            width: `${pillStyle.width}px`,
            opacity: pillStyle.opacity,
            transition: isReady ? 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)' : 'none',
          }}
        />

                <NavLink to="/" className="nav-button-text z-10">Home</NavLink>
                <NavLink to="/about" className="nav-button-text z-10">About</NavLink>
                <NavLink to="/skills" className="nav-button-text z-10">Skills</NavLink>
                <NavLink to="/contacts" className="nav-button-text z-10">Contacts</NavLink>
                <NavLink to="/projects" className="nav-button-text z-10">Projects</NavLink>

            </div>
        </nav>
    )
}

export default Navbar