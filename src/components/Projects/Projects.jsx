import projects from "../../data/projects";


function ProjectCard({ title, desc, tech }) {
    return (
        <div className="bg-white dark:bg-[#111827] rounded-3xl overflow-hidden shadow-sm
      hover:-translate-y-1 transition-transform">
            <div className="h-[180px] md:h-[220px] bg-gray-100 dark:bg-[#0B1220]" />

            <div className="p-6">
                <h3 className="font-bold text-lg md:text-xl">{title}</h3>
                <p className="mt-3 text-gray-500 dark:text-gray-400 text-sm leading-6">
                    {desc}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                    {/* tech ஒரு array - map panni ovvoru tag ah render pannurom */}
                    {tech.map((t) => (
                        <span
                            key={t}
                            className="bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400
                px-3 py-1 rounded text-xs md:text-sm"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                <button
                    type="button"
                    className="inline-flex items-center mt-5 text-blue-600 dark:text-blue-400
            hover:gap-2 transition-all"
                >
                    →
                </button>
            </div>
        </div>
    );
}

export default function Projects() {
    return (
        <section
            id="projects"
            className="bg-white dark:bg-[#050B1A] py-16 md:py-20 transition-colors duration-300"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-8">
                <h2 className="text-center text-3xl md:text-5xl font-bold">
                    Featured Projects
                </h2>
                <div className="w-16 h-1 bg-blue-600 rounded mx-auto mt-4 mb-12 md:mb-14" />

                <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                    {/* projects array map panni, ovvoru item ku props pass pannurom */}
                    {projects.map((item) => (
                        <ProjectCard
                            key={item.title}
                            title={item.title}
                            desc={item.desc}
                            tech={item.tech}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}