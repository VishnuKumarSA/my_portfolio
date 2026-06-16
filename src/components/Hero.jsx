const Hero = () => {
    return (
        <section className="min-h-screen bg-white dark:bg-[#050B1A] text-black dark:text-white overflow-hidden">

            <div className="max-w-7xl mx-auto px-8 py-20">

                <div className="grid lg:grid-cols-2 items-center gap-10">

                    {/* LEFT */}

                    <div>

                        <div className="inline-flex items-center gap-4 px-7 py-4 rounded-2xl border border-blue-500/20 text-blue-400 mb-10">
                            PHP Laravel Developer
                            <span className="text-2xl">{"</>"}</span>
                        </div>

                        <h1 className="text-7xl font-bold leading-tight">
                            Hi, I'm
                            <br />
                            <span className="text-blue-500">Vishnu</span>
                            <span> Kumar</span>
                        </h1>

                        <p className="mt-10 text-gray-500 dark:text-gray-400 text-2xl leading-relaxed max-w-xl">
                            PHP Developer with experience building scalable applications,
                            APIs and modern solutions.
                        </p>

                        {/* Buttons */}

                        <div className="flex gap-6 mt-14">

                            <button className="px-10 py-5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white transition">
                                View My Work →
                            </button>

                            <button className="px-10 py-5 rounded-2xl border border-gray-300 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5">
                                Contact Me ✉
                            </button>

                        </div>


                        {/* Social */}

                        <div className="flex gap-6 mt-16">

                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noreferrer"
                                className="w-20 h-20 rounded-3xl bg-[#111827] hover:bg-blue-600 border border-white/10 flex justify-center items-center transition"
                            >
                                <img src="/icons/github.svg" alt="Github" className="w-8 invert" />
                            </a>


                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noreferrer"
                                className="w-20 h-20 rounded-3xl bg-[#111827] hover:bg-blue-600 border border-white/10 flex justify-center items-center transition"
                            >
                                <img src="/icons/linkedin.svg" alt="LinkedIn" className="w-8 invert" />
                            </a>


                            <a
                                href="mailto:you@gmail.com"
                                className="w-20 h-20 rounded-3xl bg-[#111827] hover:bg-blue-600 border border-white/10 flex justify-center items-center transition"
                            >
                                <svg className="w-8 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path d="M4 6h16v12H4z" />
                                    <path d="M4 8l8 6 8-6" />
                                </svg>
                            </a>

                        </div>

                    </div>



                    {/* RIGHT */}

                    <div className="relative flex justify-center">

                        <div className="absolute w-[650px] h-[650px] rounded-full bg-blue-600/20 blur-[180px]" />

                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:18px_18px]" />


                        <div className="relative z-10">

                            <img
                                src="/vishnu_hero.png"
                                alt="Vishnu Kumar"
                                className="w-[520px] object-contain rounded-[30px]"
                            />


                            {/* Laravel */}

                            <div className="absolute top-10 -left-14">
                                <div className="w-28 h-28 rounded-3xl bg-[#0F172A]/80 backdrop-blur-xl border border-white/10 flex flex-col justify-center items-center">
                                    <img src="/icons/laravel.png" alt="Laravel" className="w-10" />
                                    <span className="mt-2 text-white">Laravel</span>
                                </div>
                            </div>


                            {/* PHP */}

                            <div className="absolute top-16 right-0">
                                <div className="w-28 h-28 rounded-3xl bg-[#0F172A]/80 backdrop-blur-xl border border-white/10 flex justify-center items-center">
                                    <img src="/icons/php.png" alt="PHP" className="w-14" />
                                </div>
                            </div>


                            {/* Redis */}

                            <div className="absolute bottom-44 -left-10">
                                <div className="w-28 h-28 rounded-3xl bg-[#0F172A]/80 backdrop-blur-xl border border-white/10 flex flex-col justify-center items-center">
                                    <img src="/icons/redis.png" alt="Redis" className="w-10" />
                                    <span className="mt-2 text-white">Redis</span>
                                </div>
                            </div>


                            {/* MySQL */}

                            <div className="absolute bottom-28 right-4">
                                <div className="w-28 h-28 rounded-3xl bg-[#0F172A]/80 backdrop-blur-xl border border-white/10 flex justify-center items-center">
                                    <img src="/icons/mysql.png" alt="MySQL" className="w-14" />
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Hero;