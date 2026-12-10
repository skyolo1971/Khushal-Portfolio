import avatarVideo from '../assets/avatar.mp4'; // Ensure this path is correct based on your project structure

const Hero = () => {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center pt-24 md:pt-28 px-6 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-100/20 to-transparent -z-10"></div>

            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-0 items-center w-full">
                {/* Text Content */}
                <div className="text-left space-y-6 animate-fade-in-up">
                    <span className="font-serif italic text-xl text-primary/70">Hello, I'm</span>

                    {/* Reduced text size as requested */}
                    <h1 className="font-serif text-5xl md:text-7xl font-bold text-primary leading-tight">
                        S Khushal
                    </h1>

                    <p className="font-mono text-sm tracking-[0.2em] text-accent uppercase font-bold">
                        Coding. Designing. Exploring.
                    </p>

                    <p className="text-lg text-primary/80 max-w-lg leading-relaxed">
                        I build structured systems with a creative edge. Currently pursuing BCA at Christ University, Bangalore,
                        exploring full-stack development, Android applications, and design-driven technical problem solving.
                    </p>

                    <div className="flex gap-4 pt-4">
                        <a href="#projects" className="btn btn-primary shadow-lg shadow-orange-900/10">
                            View Work
                        </a>
                        <a href="https://docs.google.com/document/d/12P3AnHBOvOU15J0pf8WslCj_AAxGRB2dXro82NtXQpk/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                            View Resume
                        </a>
                    </div>
                </div>

                <div className="relative flex justify-center md:justify-end items-center">
                    {/* Retro Circle Background */}
                    <div className="absolute w-[380px] h-[350px] md:w-[420px] md:h-[420px] bg-[#E8E1D3] rounded-full -z-10 blur-sm"></div>

                    {/* User Provided Avatar Video - Circular */}
                    <div className="relative z-10 w-[380px] h-[380px] md:w-[420px] md:h-[420px] rounded-full overflow-hidden transition-transform duration-500 hover:scale-105">
                        <video
                            src={avatarVideo}
                            className="w-full h-full object-cover drop-shadow-2xl"
                            autoPlay
                            loop
                            muted
                            playsInline
                        />
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fadeInUp 0.8s ease-out forwards;
                }
            `}</style>
        </section>
    );
};

export default Hero;
