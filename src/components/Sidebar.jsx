import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { contactMethods } from "../data/data";

export default function Sidebar({ open, onClose }) {
  // Automatically close sidebar when screen size is ≥ md (768px)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && open) {
        onClose();
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            key="overlay"
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose} // closes when clicking outside
          />

          {/* Sidebar */}
          <motion.aside
            key="sidebar"
               initial={{ x: -300 }}
              animate={{ x: -1 }}
              exit={{ x: -300 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed -0 top-0 w-100 h-full bg-white dark:bg-neutral-900 shadow-2xl z-100 border-l border-white/10"
          >
            <div className="flex justify-between items-center px-6 py-3 border-b border-gray-300 dark:border-white/10">
              <h3 className="text-xl font-semibold">Menu</h3>
              <button
                onClick={onClose}
                className="p-2 cursor-pointer hover:text-red-500 rounded-md hover:bg-white/10 transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="mt-6 flex flex-col gap-4 px-6 text-lg">
              <Link to="/" onClick={onClose} className="hover:text-indigo-400">
                Home
              </Link>
              <Link
                to="/projects"
                onClick={onClose}
                className="hover:text-indigo-400"
              >
                Projects
              </Link>
              <Link
                to="/contact"
                onClick={onClose}
                className="hover:text-indigo-400"
              >
                Contact
              </Link>
            </nav>

            {/* Social Links */}
            <div className="mt-10 flex gap-3 px-6">
              {contactMethods.map(({ id, href, icon: Icon }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 border border-white/10 rounded-lg hover:bg-white/10 transition"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
