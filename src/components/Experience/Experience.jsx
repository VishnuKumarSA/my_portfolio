import experience from "../../data/experience";

function TimelineItem({ duration, role, company, location, desc, highlights }) {
    return (
        <div>
            <p className="text-blue-600 dark:text-blue-400 font-medium text-sm">
                {duration}
            </p>
            <h3 className="text-lg md:text-xl font-bold mt-2">{role}</h3>
            <p className="text-blue-500 dark:text-blue-400 text-sm font-medium mt-1">
                {company} · {location}
            </p>
            <p className="text-gray-700 dark:text-gray-300 text-sm italic mt-3">{desc}</p>

            <ul className="mt-4 space-y-2 text-left">
                {highlights.map((point) => (
                    <li
                        key={point}
                        className="flex gap-2 text-gray-500 dark:text-gray-400 text-sm leading-6"
                    >
                        <span className="text-blue-600 mt-0.5" aria-hidden="true">▹</span>
                        <span>{point}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Experience() {
    return (
        <section
            id="experience"
            className="py-16 md:py-20 bg-white dark:bg-[#050B1A] transition-colors duration-300"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-8">
                <h2 className="text-center text-3xl md:text-5xl font-bold">
                    Work Experience
                </h2>
                <div className="w-16 h-1 bg-blue-600 rounded mx-auto mt-4 mb-12 md:mb-16" />

                {/* Horizontal timeline on desktop, stacked on mobile */}
                <div className="relative">
                    <div className="hidden md:block absolute top-2 left-0 right-0 h-[2px] bg-blue-200 dark:bg-blue-900" />

                    <div className="flex flex-col md:flex-row gap-12 md:gap-10 relative">
                        {experience.map((job) => (
                            <div key={job.company} className="relative md:flex-1">
                                <span className="hidden md:flex w-4 h-4 rounded-full bg-blue-600
                  border-4 border-white dark:border-[#050B1A] mb-6" />
                                <TimelineItem {...job} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
