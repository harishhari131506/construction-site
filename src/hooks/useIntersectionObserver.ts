import { useEffect, useRef, useState } from 'react';

export const useIntersectionObserver = (options = {}) => {
    const elementRef = useRef<HTMLElement | null>(null);
    const [isIntersecting, setIsIntersecting] = useState(false);

    useEffect(() => {
        const element = elementRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(([entry]) => {
            setIsIntersecting(entry.isIntersecting);
        }, {
            threshold: 0.1,
            rootMargin: '0px',
            ...options
        });

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [options]);

    // Return const array for better type inference in tuple
    return [elementRef, isIntersecting] as const;
};
