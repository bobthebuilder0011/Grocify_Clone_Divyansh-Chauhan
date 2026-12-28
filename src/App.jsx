import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
        <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode((d) => !d)} />
        <main>
          <Hero />
        </main>
      </div>
    </div>
  );
}

export default App;
