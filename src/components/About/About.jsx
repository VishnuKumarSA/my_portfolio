const stats = [
    { icon: "💼", value: "5+", label: "Years Experience" },
    { icon: "</>", value: "10+", label: "Projects Delivered" },
    { icon: "🌐", value: "Multiple", label: "Domain Experience" },
    { icon: "📈", value: "Performance", label: "Optimization" },
];


function StatCard({ icon, value, label }) {
    return (
        <div className="bg-white dark:bg-[#111827] rounded-3xl p-6 md:p-8 shadow-sm
      flex flex-col gap-3">
            <span className="w-12 h-12 rounded-full bg-blue-600 text-white
        flex items-center justify-center text-xl">
                {icon}
            </span>
            <h3 className="text-2xl md:text-3xl font-bold">{value}</h3>
            <p className="text-gray-500 dark:text-gray-400">{label}</p>
        </div>
    );
}

export default function About() {
    return (
        <section
            id="about"
            className="bg-[#F8FAFC] dark:bg-[#0B1220] py-16 md:py-20 transition-colors duration-300"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-8">
                <div className="grid lg:grid-cols-2 gap-10 items-start">

                    {/* LEFT - photo + intro */}
                    <div className="flex flex-col sm:flex-row gap-6 md:gap-8">
                        <img
                            src="/profile.png"
                            alt="Vishnu Kumar"
                            className="w-[160px] h-[160px] md:w-[220px] md:h-[220px] rounded-3xl
                object-cover mx-auto sm:mx-0"
                        />

                        <div className="text-center sm:text-left">
                            <h2 className="text-blue-600 font-semibold">About Me</h2>
                            <div className="w-16 h-1 bg-blue-600 rounded mt-2 mb-6 mx-auto sm:mx-0" />

                            <p className="text-gray-600 dark:text-gray-400 leading-8">
                                I build scalable, high-performance web applications and APIs
                                that solve real-world business problems.
                            </p>
                            <p className="text-gray-600 dark:text-gray-400 leading-8 mt-3">
                                Experienced in POS systems, marketplace integrations, payment
                                gateways and performance optimization for high-traffic applications.
                            </p>

                            <a
                                href="#contact"
                                className="inline-block mt-8 border border-blue-500 px-6 py-3
                  rounded-xl text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950
                  transition-colors"
                            >
                                More About Me →
                            </a>
                        </div>
                    </div>

                    {/* RIGHT - stat cards grid, mapped using props */}
                    <div className="grid grid-cols-2 gap-5 md:gap-6">
                        {stats.map((stat) => (
                            <StatCard
                                key={stat.label}
                                icon={stat.icon}
                                value={stat.value}
                                label={stat.label}
                            />
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}