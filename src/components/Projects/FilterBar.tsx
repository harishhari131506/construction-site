
interface FilterBarProps {
    categories: string[];
    activeFilter: string;
    onFilterChange: (category: string) => void;
}

const FilterBar = ({ categories, activeFilter, onFilterChange }: FilterBarProps) => {
    return (
        <div className="flex gap-4 overflow-x-auto scrollbar-hide py-2">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onFilterChange(category)}
                    className={`
            filter-button opacity-0
            relative px-6 py-3 text-sm font-medium tracking-wider uppercase
            border rounded-full whitespace-nowrap
            transition-all duration-500 ease-out cursor-pointer
            ${activeFilter === category
                            ? 'bg-[#F5F1EC] text-[#0a0a0a] border-[#F5F1EC]'
                            : 'bg-transparent text-[#F5F1EC] border-[#F5F1EC]/20 hover:border-[#F5F1EC] hover:-translate-y-0.5'
                        }
          `}
                >
                    <span className="relative z-10">{category}</span>

                    {/* Active indicator logic (simplified without tailwind config plugin for now) */}
                    {activeFilter === category && (
                        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#0a0a0a] rounded-full opacity-50" />
                    )}
                </button>
            ))}
        </div>
    );
};

export default FilterBar;