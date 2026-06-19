import { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
];

const Navbar = () => {

    const { theme, toggleTheme } = useTheme();

    const [menuOpen, setMenuOpen] = useState(false);


    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);


        return () => window.removeEventListener("scroll", handleScroll);
    }, []);


    const handleLinkClick = () => setMenuOpen(false);

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
                ? "shadow-md bg-white/95 dark:bg-[#050B1A]/95 backdrop-blur-md"
                : "bg-white dark:bg-[#050B1A]"
                } text-black dark:text-white`}
        >
            <nav className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
                {/* Logo */}
                <a href="#home" className="flex items-center gap-3">
                    <span className="text-blue-500 text-2xl md:text-3xl font-bold">
                        VK
                    </span>
                    <span className="text-base md:text-lg font-semibold">
                        Vishnu Kumar
                    </span>
                </a>

                {/* Desktop links - mobile la hide aagum */}
                <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
                    {navLinks.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                className="relative pb-1 hover:text-blue-500 transition-colors
                  after:content-[''] after:absolute after:left-0 after:bottom-0
                  after:w-0 after:h-[2px] after:bg-blue-500
                  hover:after:w-full after:transition-all"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Right side - Resume button + Theme toggle + Hamburger */}
                <div className="flex items-center gap-3 md:gap-4">
                    <a
                        href="/vishnu_resume_new.pdf"
                        download
                        className="hidden sm:inline-block bg-blue-600 hover:bg-blue-700 text-white
              px-4 md:px-5 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                        Download Resume
                    </a>

                    {/* Theme toggle button - calls toggleTheme from context */}
                    <button
                        onClick={toggleTheme}
                        aria-label="Toggle dark mode"
                        className="w-10 h-10 md:w-11 md:h-11 flex items-center justify-center
              rounded-xl bg-gray-200 dark:bg-[#111827] text-lg transition-colors"
                    >
                        {theme ? "☀️" : "🌙"}
                    </button>

                    {/* Hamburger - mobile la mattum show aagum */}
                    <button
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label="Toggle menu"
                        className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                    >
                        <span
                            className={`block w-6 h-0.5 bg-current transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""
                                }`}
                        />
                        <span
                            className={`block w-6 h-0.5 bg-current transition-opacity ${menuOpen ? "opacity-0" : ""
                                }`}
                        />
                        <span
                            className={`block w-6 h-0.5 bg-current transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""
                                }`}
                        />
                    </button>
                </div>
            </nav>

            {/* Mobile menu - menuOpen state based ah show/hide aagum */}
            <div
                className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-96" : "max-h-0"
                    }`}
            >
                <ul className="flex flex-col gap-1 px-6 pb-6 bg-white dark:bg-[#050B1A]">
                    {navLinks.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                onClick={handleLinkClick}
                                className="block py-3 text-sm font-medium border-b border-gray-100
                  dark:border-white/5 hover:text-blue-500 transition-colors"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                    <li className="pt-4">
                        <a
                            href="/vishnu_resume_new.pdf"
                            download
                            className="block text-center bg-blue-600 hover:bg-blue-700 text-white
                px-5 py-3 rounded-lg text-sm font-medium transition-colors"
                        >
                            Download Resume
                        </a>
                    </li>
                </ul>
            </div>
        </header>
    );
};

export default Navbar;