import Navbar from "../Navbar";
import Hero from "../Hero";
import About from "../About/About";
import TechStack from "../TechStack/TechStack";
import Projects from "../Projects/Projects";
import Experience from "../Experience/Experience";
import Footer from "../Footer";
export default function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <Experience />           
            <Footer />
        </>
    );
}