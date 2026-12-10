import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const updateMousePosition = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', updateMousePosition);

        const handleMouseOver = (e) => {
            if (
                e.target.tagName === 'A' ||
                e.target.tagName === 'BUTTON' ||
                e.target.closest('a') ||
                e.target.closest('button') ||
                e.target.closest('.hover-trigger') // Class specifically for cursor reaction
            ) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    return (
        <>
            {/* Main Dot - Follows instantly */}
            <motion.div
                className="fixed top-0 left-0 w-2 h-2 bg-[var(--color-accent)] rounded-full pointer-events-none z-[60] hidden md:block mix-blend-difference"
                animate={{
                    x: mousePosition.x - 4,
                    y: mousePosition.y - 4,
                }}
                transition={{
                    type: "tween",
                    ease: "linear",
                    duration: 0
                }}
            />

            {/* Trailing Ring - Follows with delay */}
            <motion.div
                className="fixed top-0 left-0 border border-[var(--color-text)] rounded-full pointer-events-none z-[50] hidden md:block mix-blend-difference"
                animate={{
                    x: mousePosition.x - (isHovering ? 24 : 12),
                    y: mousePosition.y - (isHovering ? 24 : 12),
                    width: isHovering ? 48 : 24,
                    height: isHovering ? 48 : 24,
                    borderColor: isHovering ? 'var(--color-text)' : 'var(--color-accent)',
                    opacity: isHovering ? 0.8 : 0.5,
                }}
                transition={{
                    type: "spring",
                    stiffness: 250,
                    damping: 20,
                    mass: 0.5
                }}
            />
        </>
    );
};

export default CustomCursor;
