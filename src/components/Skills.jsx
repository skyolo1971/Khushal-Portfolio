import { useEffect, useRef, useState } from 'react';

const skillsData = {
    Frontend: ["HTML5", "CSS3", "Bootstrap", "React", "JavaScript", "Tailwind CSS"],
    Backend: ["Node.js", "JDBC", "MySQL", "PostgreSQL"],
    Tools: ["Figma", "GitHub", "VS Code", "Android Studio"]
};

const Skills = () => {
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
        <section id="skills" className="section relative overflow-hidden" ref={sectionRef}>
            {/* Background Decoration */}
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10 transform -translate-y-1/2"></div>

            <div className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                {/* Changed text-center/md:text-right to text-left as requested */}
                <div className="mb-16 text-left">
                    <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Skills</h2>
                    <div className="h-1 w-24 bg-accent"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {Object.entries(skillsData).map(([category, skills], index) => (
                        <div key={category} className="group" style={{ transitionDelay: `${index * 200}ms` }}>
                            <div className="bg-beige-card p-8 rounded-xl shadow-sm border border-primary/5 hover:border-accent/30 transition-all duration-300 h-full hover:-translate-y-1">
                                <h3 className="text-xl font-serif font-bold text-primary mb-6 border-b-2 border-accent/20 pb-2 inline-block">
                                    {category}
                                </h3>

                                <div className="flex flex-wrap gap-3">
                                    {skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="px-3 py-1 bg-white dark:bg-white/5 border border-stone-200 dark:border-white/10 rounded text-sm font-mono font-medium text-stone-800 dark:text-stone-200 group-hover:border-accent/30 transition-colors"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
