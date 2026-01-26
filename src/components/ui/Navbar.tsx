import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleNavigation = (id: string) => {
        if (location.pathname === '/') {
            scrollToSection(id);
        } else {
            navigate('/', { state: { scrollTo: id } });
            // Fallback if state doesn't trigger scroll immediately on some routers
            setTimeout(() => {
                scrollToSection(id);
            }, 100);
        }
    };

    return (
        <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-4 bg-[#0a0a0a]/80 backdrop-blur-md' : 'py-8 bg-transparent'}`}>
            <div className="container mx-auto px-6 md:px-12 flex justify-between items-center mix-blend-difference text-[#F5F1EC]">
                <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm font-sans tracking-[0.2em] uppercase font-bold hover:text-[#B8966F] transition-colors">
                    The Real Deal
                </Link>

                <nav className="hidden md:flex gap-8 text-xs font-sans tracking-widest">
                    <button onClick={() => handleNavigation('projects ')} className="hover:text-[#B8966F] transition-colors duration-300 uppercase">PROJECTS</button>
                    <button onClick={() => handleNavigation('services')} className="hover:text-[#B8966F] transition-colors duration-300 uppercase">SERVICES</button>
                    {/* <Link to="/about" className="hover:text-[#B8966F] transition-colors duration-300">ABOUT</Link> */}
                    <button onClick={() => handleNavigation('contact')} className="hover:text-[#B8966F] transition-colors duration-300 uppercase">CONTACT</button>
                </nav>

                {/* Mobile Menu Button Placeholder */}
                <button className="md:hidden text-white" aria-label="Menu">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                </button>
            </div>
        </header>
    );
};
