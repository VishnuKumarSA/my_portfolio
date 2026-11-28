import projects from "../../data/projects";

function ProjectCard({ title, category, desc, tech }) {
    return (
        <article className="bg-white dark:bg-[#111827] rounded-3xl overflow-hidden shadow-sm
      hover:-translate-y-1 transition-transform flex flex-col">
            <div className="h-[140px] md:h-[160px] bg-gradient-to-br from-blue-600 to-indigo-800
        flex items-end p-6">
                <span className="text-xs md:text-sm font-medium uppercase tracking-wider text-blue-100">
                    {category}
                </span>
            </div>

            <div className="p-6 flex flex-col flex-1">
                <h3 className="font-bold text-lg md:text-xl">{title}</h3>
                <p className="mt-3 text-gray-500 dark:text-gray-400 text-sm leading-6 flex-1">
                    {desc}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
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
            </div>
        </article>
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
                    {projects.map((project) => (
                        <ProjectCard key={project.title} {...project} />
                    ))}
                </div>
            </div>
        </section>
    );
}
