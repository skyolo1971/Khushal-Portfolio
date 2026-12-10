import { useEffect, useRef, useState } from 'react';

const About = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    return (
        <section id="about" className="section" ref={sectionRef}>
            <div className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <div className="mb-12">
                    <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Approach</h2>
                    <div className="h-1 w-24 bg-accent"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-16 items-start">
                    {/* Main Narrative */}
                    <div className="space-y-6 text-primary/80 text-lg leading-relaxed font-sans">
                        <p>
                            I believe good software is built at the intersection of <strong className="text-primary font-bold decoration-accent/30 underline decoration-2 underline-offset-4">seamless user experience and scalable problem solving.</strong>.
                            For me, code isn’t just functionality — it’s a medium to create systems that feel intuitive, efficient, and purposeful. Every product should solve a real problem while remaining structured enough to grow with its users.
                        </p>
                        <p>
                            At <strong className="text-primary font-bold">Christ University</strong>, I've honed my skills in algorithmic problem solving
                            and system architecture. Whether it's optimization in Python or crafting pixel perfect User interfaces,
                            I focus on the intersection of <span className="italic text-primary">logic and aesthetics</span>.
                        </p>
                        <p>
                            My internship at <strong className="text-accent">Sunbird Straws</strong> taught me the importance of
                            sustainability in tech building solutions that are not just functional, but also ethical and resource efficient.
                        </p>
                    </div>

                    {/* Minimal Feature List */}
                    <div className="relative pl-8 border-l-2 border-primary/10 space-y-10 py-4">
                        <div className="group">
                            <h3 className="font-serif font-bold text-2xl text-primary mb-2 flex items-center gap-3">
                                <span className="text-accent text-xl transition-transform group-hover:scale-125 duration-300">✦</span>
                                Practical Innovation
                            </h3>
                            <p className="text-primary/70 text-sm leading-relaxed max-w-xs">
                                Innovation grounded in real world impact.
                            </p>
                        </div>

                        <div className="group">
                            <h3 className="font-serif font-bold text-2xl text-primary mb-2 flex items-center gap-3">
                                <span className="text-accent text-xl transition-transform group-hover:scale-125 duration-300">✦</span>
                                Clean and Scalable
                            </h3>
                            <p className="text-primary/70 text-sm leading-relaxed max-w-xs">
                                tructured for clarity, built to grow.
                            </p>
                        </div>

                        <div className="group">
                            <h3 className="font-serif font-bold text-2xl text-primary mb-2 flex items-center gap-3">
                                <span className="text-accent text-xl transition-transform group-hover:scale-125 duration-300">✦</span>
                                Efficiency Driven
                            </h3>
                            <p className="text-primary/70 text-sm leading-relaxed max-w-xs">
                                Optimizing for speed, clarity, and performance.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
