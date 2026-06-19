import { ThemeProvider } from "./context/ThemeContext";
import Home from "./components/pages/Home";

function App() {
  return (   
    <ThemeProvider>
      <div className="min-h-screen bg-white text-black dark:bg-[#050B1A] dark:text-white
        transition-colors duration-300">
        <Home />
      </div>
    </ThemeProvider>
  );
}

export default App;