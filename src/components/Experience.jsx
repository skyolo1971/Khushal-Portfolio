import { useEffect, useRef, useState } from 'react';

const Experience = () => {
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
        <section id="experience" className="section relative" ref={sectionRef}>
            <div className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <div className="mb-20 text-center md:text-left">
                    <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Path So Far</h2>
                    <div className="h-1 w-24 bg-accent mx-auto md:mx-0"></div>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Center Line */}
                    <div className={`absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-accent opacity-50 md:-translate-x-1/2 transition-all duration-1000 delay-500 ${isVisible ? 'h-full' : 'h-0'}`}></div>

                    {/* Item 1: BCA */}
                    <div className={`relative flex flex-col md:flex-row items-center justify-between mb-16 group transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                        <div className="md:w-5/12 order-2 md:order-1 pl-12 md:pl-0 md:text-right">
                            <div className="bg-beige-card p-6 rounded-lg shadow-sm border border-border hover:shadow-md transition-all">
                                <span className="font-mono text-accent text-xs font-bold tracking-widest uppercase mb-2 block">
                                    2024 – Present
                                </span>
                                <h3 className="text-xl font-serif font-bold text-primary mb-2">
                                    BCA – Christ University
                                </h3>
                                <h4 className="text-xs font-bold text-primary-muted mb-2 uppercase tracking-wide">Central Campus, Bangalore</h4>
                                <p className="text-sm text-primary-muted leading-relaxed">
                                    Specializing in full-stack development and system architecture.
                                </p>
                            </div>
                        </div>
                        <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-accent rounded-full border-4 border-beige z-10 md:-translate-x-1/2 mt-6 md:mt-0 order-1 md:order-2 scale-0 animate-pop-in" style={{ animationDelay: '800ms', animationFillMode: 'forwards' }}></div>
                        <div className="md:w-5/12 order-3"></div>
                    </div>

                    {/* Item 2: Sunbird Straws */}
                    <div className={`relative flex flex-col md:flex-row items-center justify-between mb-16 group transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                        <div className="md:w-5/12 order-3 md:order-1"></div>
                        <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-accent rounded-full border-4 border-beige z-10 md:-translate-x-1/2 mt-6 md:mt-0 order-1 md:order-2 scale-0 animate-pop-in" style={{ animationDelay: '1000ms', animationFillMode: 'forwards' }}></div>
                        <div className="md:w-5/12 order-2 md:order-3 pl-12 md:pl-0 text-left">
                            <div className="bg-beige-card p-6 rounded-lg shadow-sm border border-border hover:shadow-md transition-all">
                                <span className="font-mono text-accent text-xs font-bold tracking-widest uppercase mb-2 block">
                                    Feb 2025 – Dec 2025
                                </span>
                                <h3 className="text-xl font-serif font-bold text-primary mb-2">
                                    Sunbird Straws
                                </h3>
                                <h4 className="text-xs font-bold text-primary-muted mb-2 uppercase tracking-wide">Web Dev & UI/UX Developer</h4>
                                <p className="text-sm text-primary-muted leading-relaxed">
                                    Lead development of sustainable e-commerce platforms and crafted user-centric interface designs.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Item 3: Centre for Research Project */}
                    <div className={`relative flex flex-col md:flex-row items-center justify-between mb-16 group transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                        <div className="md:w-5/12 order-2 md:order-1 pl-12 md:pl-0 md:text-right">
                            <div className="bg-beige-card p-6 rounded-lg shadow-sm border border-border hover:shadow-md transition-all">
                                <span className="font-mono text-accent text-xs font-bold tracking-widest uppercase mb-2 block">
                                    Sep 2025 – Nov 2025
                                </span>
                                <h3 className="text-xl font-serif font-bold text-primary mb-2">
                                    Centre for Research Project
                                </h3>
                                <h4 className="text-xs font-bold text-primary-muted mb-2 uppercase tracking-wide">Technical Intern</h4>
                                <p className="text-sm text-primary-muted leading-relaxed">
                                    Christ University. Contributed to technical research implementation and data analysis systems.
                                </p>
                            </div>
                        </div>
                        <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-accent rounded-full border-4 border-beige z-10 md:-translate-x-1/2 mt-6 md:mt-0 order-1 md:order-2 scale-0 animate-pop-in" style={{ animationDelay: '1200ms', animationFillMode: 'forwards' }}></div>
                        <div className="md:w-5/12 order-3"></div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes popIn {
                    from { transform: scale(0) translateX(-50%); }
                    to { transform: scale(1) translateX(-50%); }
                }
                .animate-pop-in {
                    animation-name: popIn;
                    animation-duration: 0.5s;
                }
                @media (max-width: 768px) {
                    @keyframes popInMobile {
                        from { transform: scale(0); }
                        to { transform: scale(1); }
                    }
                    .animate-pop-in {
                        animation-name: popInMobile;
                        transform: none !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Experience;
