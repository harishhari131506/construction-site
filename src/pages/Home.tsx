import { useSEO } from '../hooks/useSEO';
import { HeroScene } from '../components/3d/HeroScene';
import { HeroOverlay } from '../components/ui/HeroOverlay';
import Lenis from 'lenis';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
    useSEO({
        title: 'Modern Home Construction in India | The Real Deal',
        description: 'End-to-end home construction services in India. Design, build, plumbing, electrical, and turnkey solutions.'
    });

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <div className="relative w-full bg-[#0a0a0a] text-white">
            {/* 3D Background Layer - Fixed to stay behind */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <HeroScene />
            </div>

            {/* Hero Section Container - Takes up full viewport height */}
            <section className="relative h-screen w-full z-10">
                <HeroOverlay />
            </section>

            {/* Scrollable Content Container */}
            <section className="relative w-full min-h-screen bg-neutral-900 z-20">
                <div className="container mx-auto px-6 md:px-12 py-24">
                    <h2 className="text-4xl font-serif text-white/80 mb-12">Selected Works</h2>

                    {/* Gallery Grid (Copied from Projects.tsx structure for consistency) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="group relative overflow-hidden aspect-[4/5] bg-neutral-800 cursor-pointer">
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                            <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <h3 className="text-xl font-serif text-[#F5F1EC]">The Glass House</h3>
                                <p className="text-sm font-sans text-[#F5F1EC]/60 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 uppercase tracking-widest">
                                    Residential / 2024
                                </p>
                            </div>
                        </div>
                        <div className="group relative overflow-hidden aspect-[4/5] bg-neutral-800 cursor-pointer">
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                            <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <h3 className="text-xl font-serif text-[#F5F1EC]">Urban Loft</h3>
                                <p className="text-sm font-sans text-[#F5F1EC]/60 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 uppercase tracking-widest">
                                    Interior / 2023
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
