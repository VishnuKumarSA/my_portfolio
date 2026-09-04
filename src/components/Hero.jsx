const techBadges = [
    {
        icon: "/icons/laravel.png",
        label: "Laravel",
        position: "top-6 left-0 md:top-10 md:-left-14",
    },
    {
        icon: "/icons/php.png",
        label: null,
        position: "top-10 right-0 md:top-16 md:right-0",
    },
    {
        icon: "/icons/redis.png",
        label: "Redis",
        position: "bottom-32 left-0 md:bottom-44 md:-left-10",
    },
    {
        icon: "/icons/mysql.png",
        label: null,
        position: "bottom-20 right-0 md:bottom-28 md:right-4",
    },
];


function TechBadge({ icon, label, position }) {
    return (
        <div className={`absolute ${position} hidden sm:block`}>
            <div className="w-20 h-20 md:w-28 md:h-28 rounded-2xl md:rounded-3xl bg-[#0F172A]/80
        backdrop-blur-xl border border-white/10 flex flex-col justify-center items-center gap-1">
                <img src={icon} alt={label || "tech"} className="w-8 md:w-10" />
                {label && <span className="text-xs md:text-sm text-white">{label}</span>}
            </div>
        </div>
    );
}

const Hero = () => {
    return (
        <section
            id="home"
            className="min-h-screen pt-24 bg-white dark:bg-[#050B1A] text-black dark:text-white
        overflow-hidden transition-colors duration-300"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-20">
                <div className="grid lg:grid-cols-2 items-center gap-12 lg:gap-10">

                    {/* LEFT - Text content */}
                    <div className="order-2 lg:order-1 text-center lg:text-left">
                        <div className="inline-flex items-center gap-3 px-5 py-3 md:px-7 md:py-4
              rounded-2xl border border-blue-500/20 text-blue-500 dark:text-blue-400 mb-8 md:mb-10">
                            Software Developer
                            <span className="text-xl md:text-2xl">{"</>"}</span>
                        </div>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                            Hi, I'm
                            <br />
                            <span className="text-blue-500">Vishnu</span>
                            <span> Kumar</span>
                        </h1>

                        <p className="mt-6 md:mt-10 text-gray-500 dark:text-gray-400 text-lg md:text-2xl
              leading-relaxed max-w-xl mx-auto lg:mx-0">
                            Software Developer with experience building scalable applications,
                            APIs and modern solutions.
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row justify-center lg:justify-start
              gap-4 md:gap-6 mt-10 md:mt-14">
                            <a
                                href="#projects"
                                className="px-8 md:px-10 py-4 md:py-5 rounded-2xl bg-blue-600
                  hover:bg-blue-700 text-white text-center transition-colors"
                            >
                                View My Work →
                            </a>

                            <a
                                href="#contact"
                                className="px-8 md:px-10 py-4 md:py-5 rounded-2xl border border-gray-300
                  dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5
                  text-center transition-colors"
                            >
                                Contact Me ✉
                            </a>
                        </div>

                        {/* Social links */}
                        <div className="flex justify-center lg:justify-start gap-4 md:gap-6 mt-12 md:mt-16">
                            <a
                                href="https://github.com/VishnuKumarSA"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="GitHub"
                                className="w-14 h-14 md:w-20 md:h-20 rounded-2xl md:rounded-3xl bg-[#111827]
                  hover:bg-blue-600 border border-white/10 flex justify-center
                  items-center transition-colors"
                            >
                                <img src="/icons/github.svg" alt="" className="w-6 md:w-8 invert" />
                            </a>

                            <a
                                href="https://linkedin.com/in/savishnukumar"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                                className="w-14 h-14 md:w-20 md:h-20 rounded-2xl md:rounded-3xl bg-[#111827]
                  hover:bg-blue-600 border border-white/10 flex justify-center
                  items-center transition-colors"
                            >
                                <img src="/icons/linkedin.svg" alt="" className="w-6 md:w-8 invert" />
                            </a>

                            <a
                                href="mailto:savishnukumar@gmail.com"
                                aria-label="Email"
                                className="w-14 h-14 md:w-20 md:h-20 rounded-2xl md:rounded-3xl bg-[#111827]
                  hover:bg-blue-600 border border-white/10 flex justify-center
                  items-center transition-colors"
                            >
                                <svg className="w-6 md:w-8 text-white" fill="none" stroke="currentColor"
                                    strokeWidth="2" viewBox="0 0 24 24">
                                    <path d="M4 6h16v12H4z" />
                                    <path d="M4 8l8 6 8-6" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* RIGHT - Image + floating tech badges */}
                    <div className="order-1 lg:order-2 relative flex justify-center">
                        <div className="absolute w-[300px] h-[300px] md:w-[650px] md:h-[650px]
              rounded-full bg-blue-600/20 blur-[120px] md:blur-[180px]" />

                        <div className="absolute inset-0 opacity-20
              bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:18px_18px]" />

                        <div className="relative z-10 w-full max-w-[400px] md:max-w-[520px]">
                            <img
                                src="/vishnu_hero_new.png"
                                alt="Vishnu Kumar"
                                className="w-full object-contain rounded-[24px] md:rounded-[30px]"
                            />

                            {/* Tech badges - props vechi map pannurom, ore code 4 maari render aagum */}
                            {techBadges.map((badge) => (
                                <TechBadge
                                    key={badge.label || badge.icon}
                                    icon={badge.icon}
                                    label={badge.label}
                                    position={badge.position}
                                />
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
