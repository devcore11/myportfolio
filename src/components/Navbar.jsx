import { Link, useLocation } from "react-router-dom";
import { Menu, Sun, Moon } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
export default function Navbar({ onOpenSidebar, theme, setTheme }) {
  const location = useLocation();
  return (
    <header className="sticky z-100 top-0 px-2 py-2 backdrop-blur bg-white/60 dark:bg-black/40 border-b dark:border-white/10 border-gray-100">
      <div className="max-w-[1300px] mx-auto px-5 md:px-10 xl:px-20 flex justify-between h-16 items-center">
        <Link to="/" className="font-bold text-2xl">
          John Doe
        </Link>

        <nav className="hidden lg:flex items-center  gap-6">
          {["/", "/projects", "/contact"].map((path) => (
            <Link
              key={path}
              to={path}
              className={`text-xl font-semibold ${
                location.pathname === path ? "text-indigo-500 text-xl font-semibold" : ""
              } hover:text-indigo-400 transition`}
            >
              {path === "/" ? "Home" : path.slice(1)}
            </Link>
          ))}
        
            <ThemeToggle />
        </nav>

        <div className="flex lg:hidden items-center gap-2">
          <button className="cursor-pointer" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="cursor-pointer" onClick={onOpenSidebar}>
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
