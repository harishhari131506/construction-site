import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import type { Project } from '../../data/projectsData';

interface ProjectImageViewerProps {
    project: Project;
    onClose: () => void;
}

const ProjectImageViewer = ({ project, onClose }: ProjectImageViewerProps) => {
    const overlayRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            // Overlay fade in
            tl.fromTo(overlayRef.current,
                { opacity: 0 },
                { opacity: 1, duration: 0.4, ease: 'power2.out' }
            );

            // Container scale/fade in
            tl.fromTo(containerRef.current,
                { opacity: 0, scale: 0.9, y: 20 },
                { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.2)' },
                '-=0.3'
            );
        });

        // Lock body scroll
        document.body.style.overflow = 'hidden';

        return () => {
            ctx.revert();
            document.body.style.overflow = '';
        };
    }, []);

    const handleClose = () => {
        // Animate out
        gsap.context(() => {
            gsap.to(containerRef.current, {
                opacity: 0,
                scale: 0.95,
                y: 20,
                duration: 0.3,
                ease: 'power2.in'
            });
            gsap.to(overlayRef.current, {
                opacity: 0,
                duration: 0.3,
                ease: 'power2.in',
                onComplete: onClose
            });
        });
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            {/* Backdrop click to close */}
            <div
                ref={overlayRef}
                onClick={handleClose}
                className="absolute inset-0 bg-black/95 backdrop-blur-sm cursor-pointer"
            />

            {/* Main Modal Container */}
            <div
                ref={containerRef}
                className="relative w-[90vw] h-[80vh] md:w-[80vw] md:h-[80vh] bg-[#0a0a0a] rounded-xl overflow-hidden shadow-2xl flex flex-col pointer-events-auto"
            >
                {/* Header / Controls */}
                <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-20 bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
                    <div className="pointer-events-auto">
                        <h2 className="text-2xl font-serif text-[#F5F1EC]">{project.title}</h2>
                        <p className="text-sm text-[#F5F1EC]/60 font-mono tracking-widest uppercase">{project.category} — {project.year}</p>
                    </div>

                    <button
                        onClick={handleClose}
                        className="pointer-events-auto p-2 rounded-full bg-[#F5F1EC]/10 hover:bg-[#F5F1EC]/20 text-[#F5F1EC] transition-colors duration-300 group"
                    >
                        <svg className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Images Container */}
                <div className="flex-1 w-full h-full flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-[#F5F1EC]/10 overflow-hidden">
                    {/* Primary Image */}
                    <div className="flex-1 relative overflow-hidden group">
                        <img
                            src={project.images.primary}
                            alt={`${project.title} - Primary View`}
                            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/50 backdrop-blur rounded text-xs text-white/70">
                            Primary View
                        </div>
                    </div>

                    {/* Secondary Image */}
                    <div className="flex-1 relative overflow-hidden group">
                        <img
                            src={project.images.secondary}
                            alt={`${project.title} - Secondary View`}
                            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/50 backdrop-blur rounded text-xs text-white/70">
                            Secondary View
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectImageViewer;
