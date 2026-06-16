

const Navbar = ({ theme, handleTheme }) => {

    return (
        <nav className="px-10 py-4 bg-white text-black dark:bg-[#050B1A] dark:text-white transition">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="text-blue-500 text-3xl font-bold">
                        VK
                    </div>
                    <h1 className="text-lg font-semibold">
                        Vishnu Kumar
                    </h1>
                </div>
                <ul className="flex items-center gap-10 text-sm font-medium">
                    <li>
                        <a href="#home" className="relative text-blue-500 pb-5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[3px] after:bg-blue-500"
                        >
                            Home
                        </a>
                    </li>
                    <li>
                        <a href="#about" className="hover:text-blue-500 transition">
                            About
                        </a>
                    </li>
                    <li>
                        <a href="#skills" className="hover:text-blue-500 transition">
                            Skills
                        </a>
                    </li>
                    <li>
                        <a href="#projects" className="hover:text-blue-500 transition">
                            Projects
                        </a>
                    </li>
                    <li>
                        <a href="#experience" className="hover:text-blue-500 transition">
                            Experience
                        </a>
                    </li>
                    <li>
                        <a href="#contact" className="hover:text-blue-500 transition">
                            Contact
                        </a>
                    </li>
                </ul>
                <a href="/vishnu_resume_new.pdf" download className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg text-sm font-medium transition"
                > Download Resume  </a>
                <button
                    onClick={handleTheme}
                    className="w-11 h-11 rounded-xl bg-gray-200 dark:bg-[#111827]"
                >
                    {theme ? "☀️" : "🌙"}
                </button>
            </div>
        </nav >
    )
}

export default Navbar;