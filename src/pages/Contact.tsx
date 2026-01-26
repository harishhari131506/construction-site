import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Contact = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const contactItemsRef = useRef<(HTMLDivElement | null)[]>([]);
    const formFieldsRef = useRef<(HTMLDivElement | null)[]>([]);
    const cursorRef = useRef<HTMLDivElement>(null);
    const cursorDotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate title with split text effect
            gsap.from(titleRef.current, {
                y: 100,
                opacity: 0,
                duration: 1.2,
                ease: "power4.out"
            });

            // Stagger contact items from left
            gsap.from(contactItemsRef.current, {
                x: -60,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out",
                delay: 0.3
            });

            // Stagger form fields from right
            gsap.from(formFieldsRef.current, {
                x: 60,
                opacity: 0,
                duration: 0.8,
                stagger: 0.12,
                ease: "power3.out",
                delay: 0.5
            });

            // Parallax effect on scroll
            gsap.to(contactItemsRef.current, {
                y: -30,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    // Custom cursor effect
    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            gsap.to(cursorRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.5,
                ease: "power2.out"
            });
            gsap.to(cursorDotRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1
            });
        };

        window.addEventListener('mousemove', moveCursor);
        return () => window.removeEventListener('mousemove', moveCursor);
    }, []);

    const handleInputFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        gsap.to(e.target, {
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out"
        });
        gsap.to(cursorRef.current, {
            scale: 2,
            duration: 0.3
        });
    };

    const handleInputBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        gsap.to(e.target, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
        });
        gsap.to(cursorRef.current, {
            scale: 1,
            duration: 0.3
        });
    };

    const handleButtonHover = (isHover: boolean) => {
        gsap.to(cursorRef.current, {
            scale: isHover ? 3 : 1,
            duration: 0.3
        });
    };

    return (
        <div ref={containerRef} className="pt-32 px-6 md:px-12 container mx-auto relative overflow-hidden">
            {/* Custom Cursor */}
            <div
                ref={cursorRef}
                className="fixed w-8 h-8 border-2 border-[#B8966F] rounded-full pointer-events-none z-50 hidden md:block mix-blend-difference"
                style={{ left: '-16px', top: '-16px' }}
            />
            <div
                ref={cursorDotRef}
                className="fixed w-2 h-2 bg-[#B8966F] rounded-full pointer-events-none z-50 hidden md:block"
                style={{ left: '-4px', top: '-4px' }}
            />

            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#B8966F]/5 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#B8966F]/5 rounded-full blur-3xl -z-10" />

            <h1 ref={titleRef} className="text-5xl md:text-7xl lg:text-8xl font-serif text-[#F5F1EC] mb-20 overflow-hidden">
                Get in Touch
            </h1>

            <div className="flex flex-col md:flex-row gap-20">
                <div className="flex-1 space-y-12 text-[#F5F1EC]/80 font-sans">
                    <div
                        ref={el => { contactItemsRef.current[0] = el }}
                        className="group cursor-pointer"
                        onMouseEnter={() => gsap.to(cursorRef.current, { scale: 2, duration: 0.3 })}
                        onMouseLeave={() => gsap.to(cursorRef.current, { scale: 1, duration: 0.3 })}
                    >
                        <h3 className="text-xs uppercase tracking-[0.3em] opacity-40 mb-3 group-hover:opacity-80 transition-opacity">Email</h3>
                        <p className="text-2xl md:text-3xl hover:text-[#B8966F] transition-colors duration-500 font-light">
                            hello@therealdeal.com
                        </p>
                    </div>
                    <div
                        ref={el => { contactItemsRef.current[1] = el }}
                        className="group cursor-pointer"
                        onMouseEnter={() => gsap.to(cursorRef.current, { scale: 2, duration: 0.3 })}
                        onMouseLeave={() => gsap.to(cursorRef.current, { scale: 1, duration: 0.3 })}
                    >
                        <h3 className="text-xs uppercase tracking-[0.3em] opacity-40 mb-3 group-hover:opacity-80 transition-opacity">Phone</h3>
                        <p className="text-2xl md:text-3xl font-light group-hover:text-[#B8966F] transition-colors duration-500">
                            +91 123 456 7890
                        </p>
                    </div>
                    {/* <div
                        ref={el => { contactItemsRef.current[2] = el }}
                        className="group cursor-pointer"
                        onMouseEnter={() => gsap.to(cursorRef.current, { scale: 2, duration: 0.3 })}
                        onMouseLeave={() => gsap.to(cursorRef.current, { scale: 1, duration: 0.3 })}
                    >
                        <h3 className="text-xs uppercase tracking-[0.3em] opacity-40 mb-3 group-hover:opacity-80 transition-opacity">Office</h3>
                        <p className="text-2xl md:text-3xl max-w-xs font-light leading-relaxed group-hover:text-[#B8966F] transition-colors duration-500">
                            123 Construction Ave, <br />
                            Design District, <br />
                            Mumbai, India
                        </p> 
                </div>*/}
                </div>

                <div className="flex-1">
                    <div className="space-y-10">
                        <div ref={el => { formFieldsRef.current[0] = el }} className="relative">
                            <label className="text-xs uppercase tracking-[0.3em] text-[#F5F1EC]/40 block mb-3">Name</label>
                            <input
                                type="text"
                                className="w-full bg-transparent border-b-2 border-[#F5F1EC]/10 py-4 text-[#F5F1EC] text-lg focus:border-[#B8966F] outline-none transition-all duration-500"
                                placeholder="Enter your name"
                                onFocus={handleInputFocus}
                                onBlur={handleInputBlur}
                            />
                        </div>
                        <div ref={el => { formFieldsRef.current[1] = el }} className="relative">
                            <label className="text-xs uppercase tracking-[0.3em] text-[#F5F1EC]/40 block mb-3">Email</label>
                            <input
                                type="email"
                                className="w-full bg-transparent border-b-2 border-[#F5F1EC]/10 py-4 text-[#F5F1EC] text-lg focus:border-[#B8966F] outline-none transition-all duration-500"
                                placeholder="Enter your email"
                                onFocus={handleInputFocus}
                                onBlur={handleInputBlur}
                            />
                        </div>
                        <div ref={el => { formFieldsRef.current[2] = el }} className="relative">
                            <label className="text-xs uppercase tracking-[0.3em] text-[#F5F1EC]/40 block mb-3">Message</label>
                            <textarea
                                rows={5}
                                className="w-full bg-transparent border-b-2 border-[#F5F1EC]/10 py-4 text-[#F5F1EC] text-lg focus:border-[#B8966F] outline-none transition-all duration-500 resize-none"
                                placeholder="Tell us about your project"
                                onFocus={handleInputFocus}
                                onBlur={handleInputBlur}
                            />
                        </div>
                        <div ref={el => { formFieldsRef.current[3] = el }}>
                            <button
                                className="group relative px-12 py-5 bg-[#F5F1EC] text-[#0a0a0a] font-sans font-bold tracking-[0.2em] text-sm overflow-hidden"
                                onMouseEnter={() => handleButtonHover(true)}
                                onMouseLeave={() => handleButtonHover(false)}
                            >
                                <span className="relative z-10 group-hover:text-white transition-colors duration-500">SEND MESSAGE</span>
                                <div className="absolute inset-0 bg-[#B8966F] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default Contact;