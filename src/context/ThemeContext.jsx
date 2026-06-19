import { createContext, useContext, useState, useEffect } from "react";


const ThemeContext = createContext();


export function ThemeProvider({ children }) {
    
    const [theme, setTheme] = useState(false); 

    useEffect(() => {
        if (theme) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [theme]); 
    
    const toggleTheme = () => setTheme((prev) => !prev);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}


export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        
        throw new Error("useTheme must be used inside a ThemeProvider");
    }

    return context;
}