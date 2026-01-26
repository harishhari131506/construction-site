import { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectCardImage from './ProjectCardImage';
import ProjectCardInfo from './ProjectCardInfo';
import type { Project } from '../../data/projectsData';

gsap.registerPlugin(ScrollTrigger);

interface ProjectCardProps {
    project: Project;
    onClick: () => void;
}

const ProjectCard = ({ project, onClick }: ProjectCardProps) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    // Parallax Scroll Effect
    useEffect(() => {
        // Just a subtle parallax on the card itself or its image container could be nice.
        // For now, let's keep it simple as the Image component has scroll reveal.

        // Optional: Add parallax to the whole card relative to scroll speed?
        // Staying with the original request plan.
    }, []);

    // Magnetic hover effect
    const handleMouseMove = (e: React.MouseEvent) => {
        if (!cardRef.current) return;

        const card = cardRef.current;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(card, {
            x: x * 0.05,
            y: y * 0.05,
            duration: 0.6,
            ease: 'power2.out'
        });
    };

    const handleMouseLeave = () => {
        if (cardRef.current) {
            gsap.to(cardRef.current, {
                x: 0,
                y: 0,
                duration: 0.8,
                ease: 'elastic.out(1, 0.5)'
            });
        }
        setIsHovered(false);
    };

    return (
        <article
            ref={cardRef}
            className="project-card group cursor-pointer"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}

            // Accessibility
            role="article"
            aria-label={`Project: ${project.title}`}
            tabIndex={0}
        >
            {/* Image Container */}
            <ProjectCardImage
                project={project}
                isHovered={isHovered}
            />

            {/* Project Info */}
            <ProjectCardInfo
                project={project}
                isHovered={isHovered}
            />
        </article>
    );
};

export default ProjectCard;
