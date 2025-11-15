import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Landing from "./pages/Landing";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import { contactMethods } from "./data/data";
// import App from "./App";

export default function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <Router>
      <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100">
        <Navbar
          onOpenSidebar={() => setSidebarOpen(true)}
          theme={theme}
          setTheme={setTheme}
        />
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <footer className="mt-12 border-t dark:border-white/10 border-gray-100 py-6 backdrop-blur bg-white/60 dark:bg-black/40">
          <div className="max-w-[1300px] mx-auto px-5 md:px-10 xl:px-20 px-4 flex justify-between">
          {/* <div className="max-w-6xl mx-auto px-4 flex justify-between"> */}
            <p className="text-sm">
              © {new Date().getFullYear()} John Doe 
            </p>
            <div className="flex gap-3">
              {contactMethods.map(({ id, href, icon: Icon }) => (
                <a key={id} href={href} className="p-2 rounded-md">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
