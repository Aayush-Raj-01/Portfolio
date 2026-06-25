import React, { useRef, useState, useEffect } from 'react';
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
    const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });
    const [isReady, setIsReady] = useState(false);
    const [activeTab, setActiveTab] = useState('home'); // Added state for instant pill updates
    
    const navRef = useRef(null);
    const location = useLocation();
    const navigate = useNavigate();

    // Sync the active tab with the URL when the page loads
    useEffect(() => {
        if (location.pathname === '/projects') {
            setActiveTab('projects');
        } else {
            setActiveTab(location.hash.replace('#', '') || 'home');
        }
    }, [location]);

    const movePill = () => {
        if (navRef.current) {
            const activeLink = navRef.current.querySelector(`[data-id="${activeTab}"]`);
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

    // Move the pill whenever the activeTab changes
useEffect(() => {
    // 1. First, move the pill whenever the activeTab changes
    movePill();

    // 2. Add the Scroll-Spy logic inside the same effect
    const handleScroll = () => {
        const sections = navItems.map(item => item.id);
        for (const id of sections) {
            const element = document.getElementById(id);
            if (element) {
                const rect = element.getBoundingClientRect();
                // If section is in the top half of the screen
                if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
                    if (activeTab !== id) setActiveTab(id);
                    break; 
                }
            }
        }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
}, [activeTab]); // Now both pill movement and scroll-spy stay synced

    useEffect(() => {
        window.addEventListener('resize', movePill);
        return () => window.removeEventListener('resize', movePill);
    }, []);

    // FIXED: Corrected the spelling to handleNavClick (lowercase L)
    const handleNavClick = (e, targetId) => {
        e.preventDefault();
        
        setActiveTab(targetId); // Instantly moves the gummy pill!

        if (targetId === 'projects') {
            navigate('/projects'); // FIXED: Changed 'navigation' to 'navigate'
            return;
        }

        if (location.pathname !== '/') {
            navigate(`/#${targetId}`);
        } else {
            window.history.pushState(null, '', `/#${targetId}`);
            const element = document.getElementById(targetId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    // Auto-scroll when coming back from the projects page
    useEffect(() => {
        if (location.pathname === '/' && location.hash.length > 0) {
            const id = location.hash.replace('#', '');
            const element = document.getElementById(id);
            if (element) {
                setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
            }
        }
    }, [location]);

    const navItems = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'skills', label: 'Skills' },
        { id: 'projects', label: 'Projects' },
        { id: 'contacts', label: 'Contacts' }
    ];

    return (
        // Added pt-6 instead of py-4 to give it a bit more breathing room at the top
        <nav className="fixed top-0 left-0 w-full z-30 flex justify-center pt-6 pb-4">
            <div ref={navRef} className="flex gap-4 px-4 py-2 rounded-full nave relative backdrop-blur-md bg-neutral-950/40 border border-white/5">
                
                {/* The Sliding Gummy Pill */}
                <div 
                    className="sliding-gummy-pill absolute top-2 bottom-2 rounded-full pointer-events-none"
                    style={{
                        left: `${pillStyle.left}px`,
                        width: `${pillStyle.width}px`,
                        opacity: pillStyle.opacity,
                        transition: isReady ? 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)' : 'none',
                        backgroundColor: 'rgba(255,255,255,0.1)' // Make sure it's visible!
                    }}
                />

                {/* Generate all buttons using the array */}
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        data-id={item.id} 
                        onClick={(e) => handleNavClick(e, item.id)} // FIXED spelling here
                        className={`nav-button-text z-10 px-4 py-2 font-bold tracking-widest text-xs uppercase transition-colors ${activeTab === item.id ? 'text-white' : 'text-neutral-500 hover:text-white'}`}
                    >
                        {item.label}
                    </button>
                ))}

            </div>
        </nav>
    )
}

export default Navbar;