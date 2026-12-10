import { useEffect, useRef, useState } from 'react';

const projectsData = [
    {
        id: 1,
        title: "Indian Oak Leaf E-Commerce",
        description: "Front-end + UI focused sustainable product showcase platform. Designed for an eco-brand with detailed product pages.",
        tech: ["HTML", "CSS", "JS", "NODE JS"],
        link: "#"
    },
    {
        id: 2,
        title: "GRIP - Smart Finance for Gen-Z",
        description: "Kotlin-based Android money management app featuring interactive forms, profile handling, and user-focused financial tracking UI.",
        tech: ["Kotlin", "Android Studio", "XML"],
        link: "#"
    },
    {
        id: 3,
        title: "UBTea",
        description: "UI concept for a local tea vendor digital ordering platform.Interactive student profile and dataset-based mobile application. Features smooth UI transitions and local data handling.",
        tech: ["Figma"],
        link: "#"
    },
    {
        id: 4,
        title: "BOX7",
        description: "Food delivery app prototype modeled after BOX8, focusing on intuitive ordering flow and modern UI.",
        tech: ["HTML", "CSS", "JS", "MySql"],
        link: "#"
    },
    {
        id: 5,
        title: "DripAI (Ongoing)",
        description: "No trials. No Limits. Just AI...",
        tech: [""],
        link: "#"
    }
];

const Projects = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    return (
        <section id="projects" className="section" ref={sectionRef}>
            <div className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Things I've Built</h2>
                    <div className="h-1 w-24 bg-accent"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {projectsData.map((project, index) => (
                        <div
                            key={project.id}
                            className="bg-beige-card p-8 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-primary/5 group"
                            style={{ transitionDelay: `${index * 150}ms` }}
                        >
                            {/* Title */}
                            <h3 className="text-2xl font-serif font-bold text-primary mb-4 min-h-[64px] flex items-end">
                                {project.title.replace(/ /g, "\n")}
                            </h3>

                            {/* Description */}
                            <p className="text-primary/70 mb-8 leading-relaxed text-sm min-h-[80px]">
                                {project.description}
                            </p>

                            {/* Tech Stack */}
                            <div className="mt-auto">
                                <div className="flex flex-wrap gap-x-2 gap-y-1">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="font-mono text-xs font-bold text-accent uppercase tracking-wider">
                                            {tech} {i < project.tech.length - 1 && "•"}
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

export default Projects;
