import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact Us", href: "#contact" },
];

function Navbar({ darkMode, onToggleTheme }) {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  function handleSearch(e) {
    e.preventDefault();
    console.log("Grocify Search:", search);
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-orange-100 dark:border-slate-800 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#home" className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Grocify <span className="text-[#F97316]">Website</span>
        </a>

        <ul className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-700 dark:text-slate-200">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="hover:text-[#F97316] transition-colors duration-200"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <form onSubmit={handleSearch} className="flex items-center border border-orange-300 dark:border-slate-700 rounded-full overflow-hidden bg-orange-50/40 dark:bg-slate-800">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                console.log("Grocify Search:", e.target.value);
              }}
              className="px-3 py-1.5 text-sm bg-transparent outline-none text-slate-800 dark:text-slate-100 w-36 lg:w-44"
            />
            <button
              type="submit"
              aria-label="Search"
              className="px-3 py-1.5 bg-[#F97316] text-white hover:bg-orange-600 transition-colors"
            >
              &#128269;
            </button>
          </form>

          <button
            type="button"
            aria-label="Wishlist"
            className="p-2 rounded-full hover:bg-orange-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition"
          >
            &#9825;
          </button>

          <button
            type="button"
            aria-label="Cart"
            className="p-2 rounded-full hover:bg-orange-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition"
          >
            &#128722;
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="px-3 py-1.5 rounded-full text-xs font-semibold border border-orange-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-slate-800 transition"
          >
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-lg border border-orange-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-slate-900 border-t border-orange-100 dark:border-slate-800 px-4 py-4 space-y-3"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-[#F97316]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onToggleTheme}
              className="px-3 py-1.5 rounded-full text-xs font-semibold border border-orange-300 dark:border-slate-700"
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
