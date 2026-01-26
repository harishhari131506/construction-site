import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const HeroOverlay = () => {
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subRef = useRef<HTMLParagraphElement>(null);
    const navRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(navRef.current, { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 0.5 })
            .fromTo(titleRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.5, stagger: 0.1 }, "-=0.5")
            .fromTo(subRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, "-=1");

    }, []);

    return (
        <section className="absolute inset-0 z-10 flex flex-col justify-between p-8 md:p-12 pointer-events-none text-[#F5F1EC] select-none">
            {/* Navigation Layer - Removed in favor of global Navbar */}
            <div className="w-full h-20" /> {/* Spacer to keep layout if needed, or just remove */}

            {/* Main Content */}
            <div className="flex-1 flex flex-col justify-center items-start mt-20 md:mt-0">
                <div className="relative w-full">
                    {/* Asymmetric placement at 1/3 top, 2/3 left approx */}
                    <div className="md:ml-[15%] md:mt-[-5%] mix-blend-difference">
                        <h1 ref={titleRef} className="font-serif text-[clamp(3.5rem,7vw,9rem)] leading-[0.9] tracking-tight text-[#FAFAFA]">
                            Where Vision <br />
                            <span className="italic font-light">Meets Architecture</span>
                        </h1>
                    </div>
                </div>
                <div className="overflow-hidden mt-12 md:ml-[15%] max-w-sm mix-blend-difference">
                    <p ref={subRef} className="font-sans text-sm md:text-base opacity-80 leading-relaxed tracking-wide">
                        Bespoke design and construction for discerning clients.
                    </p>
                </div>
            </div>

            {/* Footer / Progress */}
            <div className="flex justify-between items-end w-full mix-blend-difference">
                <div className="flex gap-4 text-xs font-mono opacity-60 items-center">
                    <span>01</span>
                    <div className="w-16 h-[1px] bg-current" />
                    <span>04</span>
                </div>

                {/* Vertical Dots Navigation Placeholder */}
                <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 pointer-events-auto">
                    {[0, 1, 2].map(i => (
                        <div key={i} className={`w-1 h-1 rounded-full ${i === 0 ? 'bg-white scale-150' : 'bg-white/30'}`} />
                    ))}
                </div>

                <div className="text-xs font-sans tracking-widest hover:text-[#B8966F] transition-colors duration-300 pointer-events-auto cursor-pointer border-b border-white/20 pb-1">
                    EXPLORE PROJECTS
                </div>
            </div>
        </section>
    );
};
