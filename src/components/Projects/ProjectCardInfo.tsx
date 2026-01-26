import type { Project } from '../../data/projectsData';

interface ProjectCardInfoProps {
    project: Project;
    isHovered: boolean;
}

const ProjectCardInfo = ({ project, isHovered }: ProjectCardInfoProps) => {
    return (
        <div className="space-y-4">
            {/* Title */}
            <h3 className={`text-3xl font-serif tracking-tight text-[#F5F1EC] transition-colors duration-300 ${isHovered ? 'text-[#B8966F]' : ''}`}>
                {project.title}
            </h3>

            {/* Description */}
            <p className="text-base leading-relaxed text-[#F5F1EC]/60 font-sans font-light">
                {project.description}
            </p>

            {/* Meta Information */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#F5F1EC]/50 font-light">
                <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{project.location}</span>
                </div>

                <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{project.year}</span>
                </div>

                <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                    <span>{project.area}</span>
                </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag, index) => (
                    <span
                        key={index}
                        className="px-3 py-1 text-xs tracking-wider text-[#F5F1EC]/60 border border-[#F5F1EC]/10 rounded-full hover:bg-[#F5F1EC]/5 transition-colors duration-300"
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default ProjectCardInfo;
