import { useState, useEffect, useRef } from 'react';
import Services3DBackground from '../components/Services/Services3DBackground';

const Services = () => {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
    const heroTextRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            const progress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
            setScrollProgress(progress);
        };

        const handleMouseMove = (e: MouseEvent) => {
            setCursorPos({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <Services3DBackground>
            <div className="w-full text-[#F5F1EC] font-sans selection:bg-[#C9A050] selection:text-black">

                {/* Custom Cursor */}
                <div
                    className="fixed w-6 h-6 border-2 border-[#C9A050] rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-200"
                    style={{
                        left: `${cursorPos.x}px`,
                        top: `${cursorPos.y}px`,
                        transform: 'translate(-50%, -50%)',
                    }}
                />

                {/* Scroll Progress Indicator */}
                <div className="fixed top-0 left-0 w-1 h-screen bg-white/5 z-40">
                    <div
                        className="w-full bg-gradient-to-b from-[#C9A050] to-[#B87333] transition-all duration-300"
                        style={{ height: `${scrollProgress * 100}%` }}
                    />
                    <div
                        className="absolute left-0 w-8 h-8 -translate-x-3.5"
                        style={{ top: `${scrollProgress * 100}%` }}
                    >
                        <svg width="32" height="32" viewBox="0 0 32 32" className="text-[#C9A050]">
                            <rect x="8" y="2" width="16" height="4" fill="currentColor" />
                            <rect x="12" y="6" width="8" height="20" fill="currentColor" />
                            <rect x="4" y="26" width="24" height="2" fill="currentColor" />
                        </svg>
                    </div>
                </div>

                {/* HERO SECTION */}
                <section className="h-screen flex flex-col justify-center items-center px-6 text-center relative overflow-hidden pointer-events-none">
                    <div
                        ref={heroTextRef}
                        className="relative"
                        style={{
                            transform: `scale(${1 + scrollProgress * 2}) translateZ(${-scrollProgress * 100}px)`,
                            opacity: 1 - scrollProgress * 2,
                        }}
                    >
                        <h1 className="text-[15vw] md:text-[12vw] leading-none font-serif font-light tracking-tighter">
                            <span className="inline-block" style={{
                                transform: `translateY(${scrollProgress * -100}px) rotate(${scrollProgress * -10}deg)`,
                                opacity: 1 - scrollProgress * 3
                            }}>OUR</span>
                            {' '}
                            <span className="inline-block bg-gradient-to-r from-[#C9A050] via-[#FFD700] to-[#C9A050] bg-clip-text text-transparent animate-gradient" style={{
                                transform: `translateY(${scrollProgress * 100}px) rotate(${scrollProgress * 10}deg)`,
                                opacity: 1 - scrollProgress * 3,
                                backgroundSize: '200% 200%'
                            }}>SERVICES</span>
                        </h1>
                    </div>

                    <p
                        className="mt-8 text-xl md:text-2xl font-light tracking-wide max-w-3xl mix-blend-difference"
                        style={{ opacity: 1 - scrollProgress * 3 }}
                    >
                        Building the future of <span className="text-[#C9A050] font-semibold">Chennai</span> with precision, innovation, and unwavering passion.
                    </p>

                    <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
                        <div className="text-xs tracking-[0.3em] uppercase text-white/60">Scroll to Explore</div>
                        <div className="w-[2px] h-20 bg-gradient-to-b from-[#C9A050] to-transparent animate-pulse" />
                    </div>

                    {/* Floating Metrics */}
                    <div
                        className="absolute top-1/4 left-10 text-left opacity-30 hover:opacity-100 transition-opacity duration-500"
                        style={{ transform: `translateY(${scrollProgress * 50}px)` }}
                    >
                        <div className="text-6xl font-bold text-[#C9A050] font-mono">200+</div>
                        <div className="text-sm tracking-widest">PROJECTS</div>
                    </div>

                    <div
                        className="absolute top-1/3 right-10 text-right opacity-30 hover:opacity-100 transition-opacity duration-500"
                        style={{ transform: `translateY(${scrollProgress * -50}px)` }}
                    >
                        <div className="text-6xl font-bold text-[#C9A050] font-mono">15+</div>
                        <div className="text-sm tracking-widest">YEARS</div>
                    </div>
                </section>

                {/* SERVICE 1: DESIGN & PLANNING */}
                <section className="min-h-screen flex items-center px-6 md:px-20 py-20 relative pointer-events-auto">
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent pointer-events-none" />

                    <div className="md:w-1/2 max-w-2xl relative group">
                        <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#C9A050] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        <div className="backdrop-blur-md bg-gradient-to-br from-black/40 to-black/20 p-10 md:p-14 border border-white/10 hover:border-[#C9A050]/50 transition-all duration-700 hover:shadow-2xl hover:shadow-[#C9A050]/20 transform hover:-translate-x-2">
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-7xl font-bold text-[#C9A050]/20 font-mono">01</span>
                                <span className="text-[#C9A050] tracking-[0.3em] text-xs uppercase font-bold">Foundation</span>
                            </div>

                            <h2 className="text-5xl md:text-6xl font-serif mb-6 leading-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                                Design & Planning
                            </h2>

                            <div className="w-20 h-[2px] bg-gradient-to-r from-[#C9A050] to-transparent mb-8" />

                            <p className="text-lg leading-relaxed text-white/70 mb-8">
                                We begin every project with comprehensive consultation to understand your vision. Our architectural design team creates detailed plans that blend aesthetics with functionality, ensuring your dream space becomes reality.
                            </p>

                            <div className="flex flex-wrap gap-3 text-xs font-mono">
                                {['ARCHITECTURE', 'BLUEPRINTS', '3D MODELING', 'CONSULTATION'].map((tag, i) => (
                                    <span
                                        key={i}
                                        className="px-4 py-2 bg-[#C9A050]/10 border border-[#C9A050]/30 text-[#C9A050] hover:bg-[#C9A050]/20 transition-colors cursor-default"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* VISUAL BREAK */}
                <section className="h-screen flex items-center justify-center relative pointer-events-none overflow-hidden">
                    <div
                        className="text-[18vw] font-serif font-bold leading-none text-transparent select-none"
                        style={{
                            WebkitTextStroke: '2px rgba(255,255,255,0.1)',
                            transform: `translateX(${scrollProgress * 100}px)`,
                        }}
                    >
                        PRECISION
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center max-w-md">
                            <div className="text-sm tracking-[0.4em] text-[#C9A050] mb-4">OUR PROCESS</div>
                            <div className="flex justify-center gap-8 text-white/40">
                                <div className="text-center">
                                    <div className="text-3xl font-bold mb-1">01</div>
                                    <div className="text-xs">DESIGN</div>
                                </div>
                                <div className="text-4xl text-white/20">→</div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold mb-1">02</div>
                                    <div className="text-xs">BUILD</div>
                                </div>
                                <div className="text-4xl text-white/20">→</div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold mb-1">03</div>
                                    <div className="text-xs">DELIVER</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SERVICE 2: CONSTRUCTION */}
                <section className="min-h-screen flex items-center justify-end px-6 md:px-20 py-20 relative pointer-events-auto">
                    <div className="absolute inset-0 bg-gradient-to-l from-black/40 to-transparent pointer-events-none" />

                    <div className="md:w-1/2 max-w-2xl relative group">
                        <div className="absolute -right-4 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#B87333] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        <div className="backdrop-blur-md bg-gradient-to-bl from-black/40 to-black/20 p-10 md:p-14 border border-white/10 hover:border-[#B87333]/50 transition-all duration-700 hover:shadow-2xl hover:shadow-[#B87333]/20 transform hover:translate-x-2">
                            <div className="flex items-center justify-end gap-4 mb-6">
                                <span className="text-[#B87333] tracking-[0.3em] text-xs uppercase font-bold">Execution</span>
                                <span className="text-7xl font-bold text-[#B87333]/20 font-mono">02</span>
                            </div>

                            <h2 className="text-5xl md:text-6xl font-serif mb-6 leading-tight text-right bg-gradient-to-l from-white to-white/60 bg-clip-text text-transparent">
                                Construction Management
                            </h2>

                            <div className="w-20 h-[2px] bg-gradient-to-l from-[#B87333] to-transparent mb-8 ml-auto" />

                            <p className="text-lg leading-relaxed text-white/70 mb-8 text-right">
                                From breaking ground to the final coat of paint, our project managers ensure every phase is executed with precision, adhering to timelines and budgets while maintaining Chennai's highest quality standards.
                            </p>

                            <div className="flex flex-wrap gap-3 justify-end text-xs font-mono">
                                {['SITE MANAGEMENT', 'QUALITY CONTROL', 'SAFETY', 'LOGISTICS'].map((tag, i) => (
                                    <span
                                        key={i}
                                        className="px-4 py-2 bg-[#B87333]/10 border border-[#B87333]/30 text-[#B87333] hover:bg-[#B87333]/20 transition-colors cursor-default"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SERVICE 3: INTERIORS */}
                <section className="min-h-screen flex items-center px-6 md:px-20 py-20 relative pointer-events-auto">
                    <div className="md:w-1/2 max-w-2xl relative group">
                        <div className="backdrop-blur-md bg-gradient-to-tr from-black/50 to-black/20 p-10 md:p-14 border-t-4 border-[#C9A050] hover:border-t-8 transition-all duration-700 hover:shadow-2xl hover:shadow-[#C9A050]/30">
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-7xl font-bold text-[#C9A050]/20 font-mono">03</span>
                                <span className="text-[#C9A050] tracking-[0.3em] text-xs uppercase font-bold">Refinement</span>
                            </div>

                            <h2 className="text-5xl md:text-6xl font-serif mb-6 leading-tight">
                                Interior Finishes
                            </h2>

                            <div className="w-20 h-[2px] bg-gradient-to-r from-[#C9A050] to-transparent mb-8" />

                            <p className="text-lg leading-relaxed text-white/70">
                                Our attention to detail shines in the finishing touches. We source premium materials for flooring, cabinetry, and fixtures to elevate your space, incorporating both traditional Chennai aesthetics and modern design excellence.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ADDITIONAL SERVICES GRID */}
                <section className="min-h-screen py-32 px-6 md:px-20 relative pointer-events-auto">
                    <div className="max-w-7xl mx-auto">
                        <h2 className="text-6xl md:text-8xl font-serif text-center mb-4 bg-gradient-to-r from-white via-[#C9A050] to-white bg-clip-text text-transparent">
                            More Services
                        </h2>
                        <p className="text-center text-white/50 mb-20 tracking-widest text-sm">COMPREHENSIVE SOLUTIONS</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                {
                                    title: 'Real Estate Development',
                                    desc: 'We identify prime locations across Chennai, develop residential and commercial properties, and manage end-to-end real estate projects with strategic vision.',
                                    color: '#C9A050'
                                },
                                {
                                    title: 'Expert Consultation',
                                    desc: 'Standalone consultation services for feasibility studies, budget estimation, design reviews, and regulatory compliance across all project scales.',
                                    color: '#B87333'
                                },
                                {
                                    title: 'Renovation & Restoration',
                                    desc: 'Breathe new life into existing structures. Modernizing heritage properties or upgrading contemporary spaces with minimal disruption and maximum impact.',
                                    color: '#4682B4'
                                },
                                {
                                    title: 'Project Management',
                                    desc: 'Full-spectrum project oversight from conception to completion. Timeline management, budget control, and stakeholder coordination.',
                                    color: '#C9A050'
                                }
                            ].map((service, i) => (
                                <div
                                    key={i}
                                    className="group relative overflow-hidden"
                                    style={{
                                        transform: `translateY(${scrollProgress * (i % 2 === 0 ? 20 : -20)}px)`,
                                    }}
                                >
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                                        style={{
                                            background: `radial-gradient(circle at ${cursorPos.x}px ${cursorPos.y}px, ${service.color}20, transparent 60%)`
                                        }}
                                    />

                                    <div className="relative p-10 border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all duration-500 hover:border-white/30 h-full">
                                        <div className="flex items-start justify-between mb-6">
                                            <h3 className="text-3xl font-serif group-hover:translate-x-2 transition-transform duration-300"
                                                style={{ color: service.color }}
                                            >
                                                {service.title}
                                            </h3>
                                            <div className="text-4xl opacity-20 group-hover:opacity-60 transition-opacity">
                                                0{i + 1}
                                            </div>
                                        </div>

                                        <p className="text-white/60 leading-relaxed mb-6">
                                            {service.desc}
                                        </p>

                                        <div className="h-[2px] w-12 bg-white/20 group-hover:w-full transition-all duration-700"
                                            style={{ backgroundColor: service.color }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA SECTION */}
                <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative pointer-events-auto overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-radial from-[#C9A050]/10 via-transparent to-transparent opacity-50" />

                    <div className="relative z-10">
                        <div className="text-sm tracking-[0.5em] text-[#C9A050] mb-8 uppercase">Let's Build Together</div>

                        <h2 className="text-6xl md:text-9xl font-serif mb-12 leading-none">
                            <span className="block mb-4">Ready to</span>
                            <span className="bg-gradient-to-r from-[#C9A050] via-[#FFD700] to-[#B87333] bg-clip-text text-transparent">
                                Build?
                            </span>
                        </h2>

                        <p className="text-xl text-white/60 mb-16 max-w-2xl mx-auto">
                            Transform your vision into reality with Chennai's most trusted construction partner
                        </p>

                        <button
                            onClick={() => window.location.href = '/contact'}
                            className="group relative inline-flex items-center gap-4 px-16 py-8 bg-[#C9A050] text-black text-lg font-bold tracking-widest uppercase overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-[#C9A050]/50 hover:scale-105 cursor-pointer"
                        >
                            <span className="relative z-10 group-hover:text-white transition-colors duration-300">Start Your Project</span>
                            <svg className="w-6 h-6 relative z-10 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                            <div className="absolute inset-0 bg-gradient-to-r from-[#B87333] to-[#C9A050] translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                        </button>

                        <footer className="mt-32 text-white/20 text-xs tracking-[0.3em] uppercase">
                            <div className="flex items-center justify-center gap-8 mb-4">
                                <span>Chennai</span>
                                <span>•</span>
                                <span>Est. 2011</span>
                                <span>•</span>
                                <span>ISO Certified</span>
                            </div>
                            <div>The Real Deal © 2026</div>
                        </footer>
                    </div>
                </section>

                <style>{`
          @keyframes gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-gradient {
            animation: gradient 3s ease infinite;
          }
        `}</style>
            </div>
        </Services3DBackground>
    );
};

export default Services;