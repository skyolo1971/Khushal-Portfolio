import { useState, useEffect } from 'react';

const Loader = ({ onFinish }) => {
    const [isFading, setIsFading] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsFading(true);
            setTimeout(onFinish, 800); // Wait for fade out transition
        }, 2000); // Show loader for 2 seconds

        return () => clearTimeout(timer);
    }, [onFinish]);

    return (
        <div className={`
            fixed inset-0 z-[100] bg-beige flex items-center justify-center
            transition-opacity duration-800 ease-in-out
            ${isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'}
        `}>
            {/* Pulsing Bubble */}
            <div className="relative">
                <div className="w-24 h-24 rounded-full bg-accent/20 animate-ping absolute top-0 left-0"></div>
                <div className="w-24 h-24 rounded-full bg-accent animate-pulse shadow-lg shadow-accent/50 flex items-center justify-center">
                    <div className="w-2 h-2 bg-beige rounded-full"></div>
                </div>
            </div>

            <p className="absolute bottom-10 font-mono text-xs tracking-[0.3em] text-primary/40 uppercase animate-pulse">
                Initializing...
            </p>
        </div>
    );
};

export default Loader;
