import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import { useState } from "react";

function App() {
  const [theme, setTheme] = useState(false);

  return (
    <div className={theme ? "dark" : ""}>
      <div className="min-h-screen bg-white text-black dark:bg-[#050B1A] dark:text-white transition">

        <Navbar
          theme={theme}
          handleTheme={() => setTheme(!theme)}
        />

        <Hero theme={theme} />

      </div>

    </div>
  );
}

export default App;