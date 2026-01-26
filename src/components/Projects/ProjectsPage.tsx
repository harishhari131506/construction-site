import { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectsHeader from './ProjectsHeader';
import ProjectGrid from './ProjectGrid';
import ProjectImageViewer from './ProjectImageViewer';
import { projectsData, categories } from '../../data/projectsData';
import type { Project } from '../../data/projectsData';

gsap.registerPlugin(ScrollTrigger);

const ProjectsPage = () => {
    const [activeFilter, setActiveFilter] = useState('All Projects');
    const [filteredProjects, setFilteredProjects] = useState(projectsData);
    const [isFiltering, setIsFiltering] = useState(false);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    // Page entrance animation
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.fromTo('.page-title',
                {
                    y: 100,
                    opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.2,
                    ease: 'power4.out'
                }
            )
                .fromTo('.page-description',
                    {
                        y: 60,
                        opacity: 0
                    },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        ease: 'power3.out'
                    }, '-=0.8')
                .fromTo('.filter-button',
                    {
                        y: 40,
                        opacity: 0
                    },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        stagger: 0.08,
                        ease: 'power3.out'
                    }, '-=0.6');
        });

        return () => {
            ctx.revert();
        };
    }, []);

    // Filter animation
    const handleFilterChange = (category: string) => {
        if (category === activeFilter) return;

        setIsFiltering(true);

        // Fade out cards
        gsap.to('.project-card', {
            opacity: 0,
            y: 40,
            scale: 0.95,
            duration: 0.4,
            stagger: 0.03,
            ease: 'power2.in',
            onComplete: () => {
                // Update filter
                setActiveFilter(category);

                // Filter projects
                const filtered = category === 'All Projects'
                    ? projectsData
                    : projectsData.filter(project => project.category === category);

                setFilteredProjects(filtered);

                // Scroll to top of grid smoothly (adjusted position for header height)
                // window.scrollTo({ top: 400, behavior: 'smooth' }); // This can be jarring, maybe just let them stay?
                // Let's keep it but make it conditional or smoother? 
                // Using a slightly smarter scroll:
                const gridTop = document.querySelector('.page-description')?.getBoundingClientRect().bottom;
                if (gridTop && gridTop < 0) {
                    window.scrollTo({ top: 300, behavior: 'smooth' });
                }

                // Fade in filtered cards
                // We use setTimeout to allow React to render the new list first
                setTimeout(() => {
                    // We need to re-select the cards because the DOM nodes might have changed (though React keeps keys)
                    // GSAP targets needs to be refreshed.

                    gsap.fromTo('.project-card',
                        {
                            opacity: 0,
                            y: 60,
                            scale: 0.95
                        },
                        {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            duration: 0.6,
                            stagger: 0.08,
                            ease: 'power3.out',
                            onComplete: () => setIsFiltering(false)
                        }
                    );
                }, 50); // Small delay for render
            }
        });
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-[#F5F1EC]">

            {/* Lightbox / Image Viewer */}
            {selectedProject && (
                <ProjectImageViewer
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}

            <ProjectsHeader
                activeFilter={activeFilter}
                onFilterChange={handleFilterChange}
                projectCount={filteredProjects.length}
                categories={categories}
            />

            <ProjectGrid
                projects={filteredProjects}
                isFiltering={isFiltering}
                onProjectClick={setSelectedProject}
            />
        </div>
    );
};

export default ProjectsPage;
