export interface ProjectImages {
    primary: string;
    secondary: string;
}

export interface Project {
    id: number;
    slug: string;
    title: string;
    category: string;
    location: string;
    year: string;
    area: string;
    images: ProjectImages;
    description: string;
    tags: string[];
}

export const projectsData: Project[] = [
    {
        id: 1,
        slug: 'anna-nagar-renovation',
        title: 'Anna Nagar Renovation',
        category: 'Residential',
        location: 'Chennai, India',
        year: '2024',
        area: '3200 sq.ft',
        images: {
            primary: '/projects/anna_nagar_renovation_1.jpg',
            secondary: '/projects/anna_nagar_renovation_2.jpg'
        },
        description: 'Modern transformation of a traditional Chennai bungalow',
        tags: ['Renovation', 'Traditional-Modern Fusion', 'Heritage']
    },
    {
        id: 2,
        slug: 'chettinadu-villa',
        title: 'Chettinadu Heritage Villa',
        category: 'Residential',
        location: 'Chennai, India',
        year: '2024',
        area: '4500 sq.ft',
        images: {
            primary: '/projects/chettinadu_1.jpg',
            secondary: '/projects/chettinadu_2.jpg'
        },
        description: 'Contemporary villa inspired by Chettinad architecture',
        tags: ['Villa', 'Heritage', 'Luxury']
    },
    {
        id: 3,
        slug: 'ecr-beach-house',
        title: 'ECR Beach House',
        category: 'Residential',
        location: 'ECR, Chennai',
        year: '2024',
        area: '5000 sq.ft',
        images: {
            primary: '/projects/ecr_beach_house_1.jpg',
            secondary: '/projects/ecr_beach_house_2.jpg'
        },
        description: 'Coastal living with panoramic Bay of Bengal views',
        tags: ['Beach House', 'Coastal', 'Luxury']
    },
    {
        id: 4,
        slug: 'farm-house-design',
        title: 'Modern Farmhouse',
        category: 'Residential',
        location: 'Chennai Outskirts',
        year: '2023',
        area: '3800 sq.ft',
        images: {
            primary: '/projects/farm_house_design_1.jpg',
            secondary: '/projects/farm_house_design_2.jpg'
        },
        description: 'Sustainable farmhouse with traditional elements',
        tags: ['Farmhouse', 'Sustainable', 'Rural']
    },
    {
        id: 5,
        slug: 'tnagar-house',
        title: 'T.Nagar Residence',
        category: 'Renovation',
        location: 'T.Nagar, Chennai',
        year: '2024',
        area: '2800 sq.ft',
        images: {
            primary: '/projects/tnagar_house_1.jpg',
            secondary: '/projects/tnagar_house_2.jpg'
        },
        description: 'Compact urban home with smart space utilization',
        tags: ['Urban', 'Compact', 'Contemporary']
    },
    {
        id: 6,
        slug: 'villa-1',
        title: 'Modern Villa',
        category: 'Villa',
        location: 'Chennai',
        year: '2024',
        area: '4200 sq.ft',
        images: {
            primary: '/projects/villa1.jpg',
            secondary: '/projects/villa2.jpg'
        },
        description: 'Contemporary villa with minimalist aesthetics',
        tags: ['Villa', 'Modern', 'Luxury']
    }
];

export const categories = [
    'All Projects',
    'Residential',
    'Villa',
    'Renovation',
];
