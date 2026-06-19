import experience from "../../data/experience";

function TimelineItem({ duration, role, company, desc }) {
    return (
        <div className="flex-1 text-center md:text-left">
            <p className="text-blue-600 dark:text-blue-400 font-medium text-sm">
                {duration}
            </p>
            <h3 className="text-lg md:text-xl font-bold mt-2">{role}</h3>
            <p className="text-blue-500 dark:text-blue-400 text-sm font-medium mt-1">
                {company}
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-3 leading-6">
                {desc}
            </p>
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

                {/* Desktop la horizontal timeline line, mobile la stacked */}
                <div className="relative">
                    <div className="hidden md:block absolute top-2 left-0 right-0 h-[2px] bg-blue-200 dark:bg-blue-900" />

                    <div className="flex flex-col md:flex-row gap-10 md:gap-8 relative">
                        {experience.map((job) => (
                            <div key={job.company} className="relative">
                                <span className="hidden md:flex w-4 h-4 rounded-full bg-blue-600
                  border-4 border-white dark:border-[#050B1A] mb-6" />
                                <TimelineItem
                                    duration={job.duration}
                                    role={job.role}
                                    company={job.company}
                                    desc={job.desc}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}