import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectCard from './ProjectCard';
import type { Project } from '../../data/projectsData';

gsap.registerPlugin(ScrollTrigger);

interface ProjectGridProps {
    projects: Project[];
    isFiltering: boolean;
    onProjectClick: (project: Project) => void;
}

const ProjectGrid = ({ projects, isFiltering, onProjectClick }: ProjectGridProps) => {
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isFiltering || !gridRef.current) return;

        const ctx = gsap.context(() => {
            const cards = gridRef.current!.querySelectorAll('.project-card');

            // Use Batch for efficient grid revealing
            ScrollTrigger.batch(cards, {
                onEnter: batch => gsap.fromTo(batch,
                    { opacity: 0, y: 100, scale: 0.9 },
                    { opacity: 1, y: 0, scale: 1, stagger: 0.15, duration: 0.8, ease: "power3.out", overwrite: true }
                ),
                start: "top 90%",
                once: true // Only animate once
            });
        }, gridRef);

        return () => ctx.revert();
    }, [isFiltering, projects]);

    return (
        <div className="max-w-[1600px] mx-auto px-6 md:px-20 py-16">
            <div
                ref={gridRef}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-32"
            >
                {projects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                        onClick={() => onProjectClick(project)}
                    />
                ))}
            </div>
        </div>
    );
};

export default ProjectGrid;
