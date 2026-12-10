import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const BackgroundEffect = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const updateMousePosition = (e) => {
            // Smooth out the updates slightly if possible, but raw works for standard monitors
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', updateMousePosition);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
        };
    }, []);

    return (
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none transition-colors duration-300">
            <motion.div
                className="absolute inset-0"
                style={{
                    background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, var(--color-accent-transparent, rgba(217, 119, 6, 0.08)), transparent 80%)`,
                }}
            />
            {/* Optional: Add a second, larger static gradient for depth if needed, but keeping it clean for now */}
        </div>
    );
};

export default BackgroundEffect;
