import FilterBar from './FilterBar';
import { Link } from 'react-router-dom';

interface ProjectsHeaderProps {
    activeFilter: string;
    onFilterChange: (category: string) => void;
    projectCount: number;
    categories: string[];
}

const ProjectsHeader = ({ activeFilter, onFilterChange, projectCount, categories }: ProjectsHeaderProps) => {
    return (
        <header className="max-w-[1600px] mx-auto px-6 md:px-20 pt-32 pb-16">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-3 text-sm text-[#F5F1EC]/40 mb-12 font-sans font-light tracking-wide">
                <Link to="/" className="hover:text-[#F5F1EC]/60 transition-colors cursor-pointer">Home</Link>
                <span>/</span>
                <span className="text-[#F5F1EC]">Projects</span>
            </nav>

            {/* Main Title */}
            <div className="page-title mb-8 opacity-0">
                <h1 className="text-5xl md:text-[96px] leading-[0.95] font-light tracking-tight text-[#F5F1EC] font-serif">
                    Selected Works
                </h1>
            </div>

            {/* Description */}
            <p className="page-description text-lg leading-relaxed text-[#F5F1EC]/60 max-w-2xl mb-16 font-sans font-light opacity-0">
                A curated collection of our architectural projects across Chennai,
                showcasing contemporary design excellence and traditional craftsmanship.
            </p>

            {/* Filter Bar */}
            <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between border-b border-[#F5F1EC]/10 pb-12">
                <FilterBar
                    categories={categories}
                    activeFilter={activeFilter}
                    onFilterChange={onFilterChange}
                />

                {/* Project Counter */}
                <div className="text-sm text-[#F5F1EC]/50 font-light tracking-wide">
                    Showing {projectCount} {projectCount === 1 ? 'project' : 'projects'}
                </div>
            </div>
        </header>
    );
};

export default ProjectsHeader;
