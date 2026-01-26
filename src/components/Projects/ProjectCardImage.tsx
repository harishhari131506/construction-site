import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Project } from '../../data/projectsData';

gsap.registerPlugin(ScrollTrigger);

interface ProjectCardImageProps {
    project: Project;
    isHovered: boolean;
}

const ProjectCardImage = ({ project, isHovered }: ProjectCardImageProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const primaryImageRef = useRef<HTMLImageElement>(null);
    const secondaryImageRef = useRef<HTMLImageElement>(null);

    // Image swap animation on hover
    useEffect(() => {
        if (!primaryImageRef.current || !secondaryImageRef.current) return;

        if (isHovered) {
            // Fade out primary image
            gsap.to(primaryImageRef.current, {
                opacity: 0,
                scale: 1.05,
                duration: 0.6,
                ease: 'power2.inOut'
            });

            // Fade in secondary image
            gsap.to(secondaryImageRef.current, {
                opacity: 1,
                scale: 1,
                duration: 0.6,
                ease: 'power2.inOut'
            });
        } else {
            // Reset to primary image
            gsap.to(primaryImageRef.current, {
                opacity: 1,
                scale: 1,
                duration: 0.6,
                ease: 'power2.inOut'
            });

            gsap.to(secondaryImageRef.current, {
                opacity: 0,
                scale: 1.1,
                duration: 0.6,
                ease: 'power2.inOut'
            });
        }
    }, [isHovered]);

    // Image Reveal on Scroll
    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            const reveal = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            });

            reveal
                .from(containerRef.current, {
                    clipPath: 'inset(100% 0% 0% 0%)',
                    duration: 1.2,
                    ease: 'power4.out'
                })
                .from(primaryImageRef.current, {
                    scale: 1.3,
                    duration: 1.2,
                    ease: 'power4.out'
                }, '-=1.2');
        }, containerRef);

        return () => {
            ctx.revert();
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="relative w-full aspect-[4/5] overflow-hidden rounded-sm mb-8 bg-[#1A1A1A]/5"
        >
            {/* Primary Image */}
            <img
                ref={primaryImageRef}
                src={project.images.primary}
                alt={project.title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out"
            />

            {/* Secondary Image (Hidden by default) */}
            <img
                ref={secondaryImageRef}
                src={project.images.secondary}
                alt={`${project.title} - Alternative View`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-0 scale-110"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* View Project Badge */}
            <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <div className="flex items-center gap-2 bg-[#F5F1EC]/95 backdrop-blur-md px-5 py-3 rounded-full shadow-2xl">
                    <span className="text-sm font-medium tracking-wide text-[#0a0a0a]">View Project</span>
                    <svg
                        className="w-4 h-4 text-[#0a0a0a] transform group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </div>
            </div>

            {/* Category Tag */}
            <div className="absolute top-6 left-6">
                <span className="px-4 py-2 bg-[#F5F1EC]/90 backdrop-blur-md text-xs font-medium tracking-widest uppercase text-[#0a0a0a] rounded-full shadow-lg">
                    {project.category}
                </span>
            </div>
        </div>
    );
};

export default ProjectCardImage;
