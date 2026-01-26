import { useRef, useState, useLayoutEffect, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { View, PerspectiveCamera } from '@react-three/drei';
import { HeroSceneContent } from '../components/3d/HeroScene';
import { HeroOverlay } from '../components/ui/HeroOverlay';
import ProjectsPage from '../components/Projects/ProjectsPage';
import Contact from './Contact';
import { useSEO } from '../hooks/useSEO';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AdvancedBackground, ServicesContent } from '../components/Services/Services3DBackground'
import { useLocation } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

// Helper to calculate progress of an element in view (0 when entering bottom, 1 when leaving top)
// actually for our scene we might want: 0 when top touches bottom of screen, 1 when bottom touches top.
const useElementScrollProgress = (ref: React.RefObject<HTMLElement>) => {
    const [progress, setProgress] = useState(0);

    useLayoutEffect(() => {
        if (!ref.current) return;

        const el = ref.current;

        const update = () => {
            // Calculate how much of the element has been scrolled past
            // We want 0 at start, 1 at finish.
            // Rect relative to viewport
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const elHeight = rect.height;

            // Distance traveled: (windowHeight - rect.top)
            // Total distance to travel to be fully done: (windowHeight + elHeight)
            // But usually we want 0 when it starts becoming visible?

            let p = (windowHeight - rect.top) / (windowHeight + elHeight);

            // Clamp
            p = Math.max(0, Math.min(1, p));
            setProgress(p);
        };

        window.addEventListener('scroll', update);
        update();

        return () => window.removeEventListener('scroll', update);
    }, [ref]);

    return progress;
}

const Home = () => {
    useSEO({
        title: 'Modern Home Construction in India | The Real Deal',
        description: 'End-to-end home construction services in India. Design, build, plumbing, electrical, and turnkey solutions.'
    });

    const containerRef = useRef<HTMLDivElement>(null);
    const heroViewRef = useRef<HTMLDivElement>(null);
    const servicesViewRef = useRef<HTMLElement>(null);
    const location = useLocation();

    useEffect(() => {
        if (location.state && (location.state as any).scrollTo) {
            const id = (location.state as any).scrollTo;
            const element = document.getElementById(id);
            if (element) {
                // Determine offset if needed, but smooth scroll usually works well directly
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100); // Small delay to ensure layout
            }
        }
    }, [location]);

    // We will use a GSAP ScrollTrigger to simplify getting progress for the construction scene
    const [serviceProgress, setServiceProgress] = useState(0);

    useLayoutEffect(() => {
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

        // Connect GSAP to Lenis? Usually not strictly needed if we just read DOM rects unless using specific ScrollTrigger scrubbers.
        // We'll use simple scroll listener or GSAP update loop.

        const ctx = gsap.context(() => {
            if (servicesViewRef.current) {
                ScrollTrigger.create({
                    trigger: servicesViewRef.current,
                    start: "top bottom", // when top of services hits bottom of viewport
                    end: "bottom top", // when bottom of services hits top of viewport
                    onUpdate: (self) => {
                        setServiceProgress(self.progress);
                    }
                });
            }
        }, containerRef);

        return () => {
            lenis.destroy();
            ctx.revert();
        };
    }, []);

    return (
        <div ref={containerRef} className="w-full bg-[#0a0a0a]">
            {/* 3D CANVAS LAYER - Fixed Background */}
            <Canvas
                shadows
                className="pointer-events-none"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none',
                    zIndex: 0
                }}
                eventSource={containerRef as unknown as React.RefObject<HTMLElement>}
            >
                <View track={heroViewRef as unknown as React.RefObject<HTMLElement>}>
                    <HeroSceneContent />
                    <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={30} onUpdate={c => c.layers.set(0)} />
                </View>

                <View track={servicesViewRef as unknown as React.RefObject<HTMLElement>}>
                    <AdvancedBackground />
                    {/* FIXED: Better camera position and FOV for proper framing */}
                    <PerspectiveCamera
                        makeDefault
                        position={[0, 8, 70]}  // Changed from [0, 5, 45]
                        fov={50}                // Changed from 80
                        onUpdate={c => {
                            c.lookAt(0, -5, 0);
                            c.layers.set(1);
                        }}
                    />
                </View>
            </Canvas>

            {/* SCROLL CONTENT LAYER */}

            {/* 1. HERO SECTION */}
            <div ref={heroViewRef} className="h-screen w-full relative z-10">
                {/* The 3D scene appears here because of View track */}
                <div className="absolute inset-0 pointer-events-auto">
                    <HeroOverlay />
                </div>
            </div>

            {/* 2. PROJECTS SECTION */}
            <section id="projects" className="relative z-10 bg-[#0a0a0a] min-h-screen">
                <div className="py-20">
                    <ProjectsPage />
                </div>
            </section>

            {/* 3. SERVICES SECTION */}
            {/* 
                We use a dedicated track div for the Services 3k Scene.
                Since content scrolls, the scene should be visible BEHIND content?
                Actually, View renders WHERE the div is relative to viewport.
                If div is at viewport top, scene is at viewport top.
                This provides the "Parallax Window" effect naturally.
             */}
            {/* 3. SERVICES SECTION */}
            {/* 
                We use a dedicated track div for the Services 3k Scene.
                Since content scrolls, the scene should be visible BEHIND content?
                Actually, View renders WHERE the div is relative to viewport.
                If div is at viewport top, scene is at viewport top.
                This provides the "Parallax Window" effect naturally.
             */}
            {/* 3. SERVICES SECTION */}
            <section ref={servicesViewRef} id="services" className="relative z-10 min-h-screen">
                {/* 
                     ServicesContent needs to be visible ON TOP of the 3D canvas which is z-0. 
                     This section is z-10.
                     So text will appear over the 3D scene.
                  */}
                <ServicesContent scrollProgress={serviceProgress} />
            </section>

            {/* 4. CONTACT SECTION */}
            <section id="contact" className="relative z-10 bg-[#0a0a0a] min-h-screen">
                <Contact />
            </section>

        </div>
    );
};

export default Home;
