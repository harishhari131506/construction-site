import ServicesPage from '../components/Services/Services3DBackground';
import { useSEO } from '../hooks/useSEO';

const Services = () => {
    useSEO({
        title: 'Our Services | The Real Deal',
        description: 'Comprehensive construction services in Chennai including design, planning, construction management, and interior finishes.',
    });

    return <ServicesPage />;
};

export default Services;
