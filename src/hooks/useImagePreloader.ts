import { useEffect, useState } from 'react';

export const useImagePreloader = (images: string[]) => {
    const [imagesLoaded, setImagesLoaded] = useState(false);

    useEffect(() => {
        let loadedCount = 0;
        const total = images.length;

        if (total === 0) {
            setImagesLoaded(true);
            return;
        }

        const checkLoaded = () => {
            loadedCount++;
            if (loadedCount === total) {
                setImagesLoaded(true);
            }
        };

        images.forEach(src => {
            const img = new Image();
            img.src = src;
            img.onload = checkLoaded;
            img.onerror = checkLoaded;
        });
    }, [images]);

    return imagesLoaded;
};
