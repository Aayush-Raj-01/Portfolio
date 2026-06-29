import React, { useRef, useState, useEffect } from 'react';
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
    const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });
    const [isReady, setIsReady] = useState(false);
    const [activeTab, setActiveTab] = useState('home');
    
    const navRef = useRef(null);
    const location = useLocation();
    const navigate = useNavigate();
    useEffect(() => {
        if (location.pathname.startsWith('/projects')) {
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
    useEffect(() => {
        movePill();
    }, [activeTab]);
    useEffect(() => {
        const sections = navItems.map(item => document.getElementById(item.id)).filter(Boolean);
        
        if (sections.length === 0) return;

        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -60% 0px',
            threshold: 0
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveTab(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);
        sections.forEach(section => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        window.addEventListener('resize', movePill);
        return () => window.removeEventListener('resize', movePill);
    }, []);
    const handleNavClick = (e, targetId) => {
        e.preventDefault();
        
        setActiveTab(targetId);

        if (targetId === 'projects') {
            navigate('/projects');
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
        <nav className="fixed top-0 left-0 w-full z-30 flex justify-center pt-6 pb-4">
            <div ref={navRef} className="flex gap-4 px-4 py-2 rounded-full nave relative backdrop-blur-md bg-neutral-950/40 border border-white/5">
                <div 
                    className="sliding-gummy-pill absolute top-2 bottom-2 rounded-full pointer-events-none"
                    style={{
                        left: `${pillStyle.left}px`,
                        width: `${pillStyle.width}px`,
                        opacity: pillStyle.opacity,
                        transition: isReady ? 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)' : 'none',
                        backgroundColor: 'rgba(255,255,255,0.1)'
                    }}
                />
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        data-id={item.id} 
                        onClick={(e) => handleNavClick(e, item.id)}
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