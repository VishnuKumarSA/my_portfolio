import skills from "../../data/skills";

export default function TechStack() {
    return (
        <section
            id="skills"
            className="py-16 md:py-20 bg-[#F8FAFC] dark:bg-[#0B1220] transition-colors duration-300"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-8">
                <h2 className="text-center text-3xl md:text-5xl font-bold">
                    Tech Stack
                </h2>
                <div className="w-16 h-1 bg-blue-600 rounded mx-auto mt-4 mb-12 md:mb-14" />

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
                    {skills.map(({ name, icon }) => (
                        <div
                            key={name}
                            className="bg-white dark:bg-[#111827] rounded-2xl p-6 md:p-8 text-center
                shadow-sm hover:-translate-y-1 transition-transform"
                        >
                            <span className="text-3xl" aria-hidden="true">{icon}</span>
                            <p className="mt-3 font-medium">{name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
