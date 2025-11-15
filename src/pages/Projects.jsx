import PageContainer from "../components/PageContainer";
import GlowingBg from "../components/GlowingBg";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import {
  glassPortfolio,
  RestaurantPage,
  neonLogin,
  animatedLoader,
  weatherApp,
  ExpenseTracker,
  quizGame,
  TypingSpeed,
  neonShop,
  studioPortfolio,
  todoManager,
  movieExplorer,
} from "../assets";

export default function Projects() {
  // 🧠 All project data in one place
  const projects = {
    React: [
      {
        id: 1,
        title: "Glass Portfolio",
        description:
          "A sleek portfolio site built with React and Framer Motion using a glassmorphism design.",
        image: glassPortfolio,
        tech: ["React", "Tailwind", "Framer Motion"],
        link: "https://example.com/glass-portfolio",
      },
      {
        id: 2,
        title: "Neon Login Page",
        description:
          "Animated neon-style login interface with smooth transitions and theme switching.",
        image: neonLogin,
        tech: ["React", "CSS", "Motion"],
        link: "https://example.com/neon-login",
      },
      {
        id: 3,
        title: "Weather App",
        description:
          "Simple weather forecast app fetching live data from OpenWeather API with dynamic backgrounds.",
        image: weatherApp,
        tech: ["React", "API", "CSS"],
        link: "https://example.com/weather-app",
      },
    ],

    JavaScript: [
      {
        id: 4,
        title: "Typing Speed Test",
        description:
          "Interactive typing speed test app that tracks WPM, accuracy, and progress.",
        image: TypingSpeed,
        tech: ["JavaScript", "HTML", "CSS"],
        link: "https://example.com/typing-speed",
      },
      {
        id: 5,
        title: "Quiz Game",
        description:
          "Dynamic quiz app with timer, scoring system, and local storage leaderboard.",
        image: quizGame,
        tech: ["JavaScript", "Bootstrap"],
        link: "https://example.com/quiz-game",
      },
      {
        id: 6,
        title: "Animated Loader Showcase",
        description:
          "Collection of creative animated loaders built purely with HTML, CSS, and keyframes.",
        image: animatedLoader,
        tech: ["HTML", "CSS"],
        link: "https://example.com/animated-loader",
      },
    ],

    Fullstack: [
      {
        id: 7,
        title: "Restaurant Landing Page",
        description:
          "Modern restaurant landing page with menu highlights, gallery, and reservation form.",
        image: RestaurantPage,
        tech: ["React", "Node", "Tailwind"],
        link: "https://example.com/restaurant-page",
      },
      {
        id: 8,
        title: "E-Commerce Neon Shop",
        description:
          "A modern e-commerce UI concept with neon highlights, cart preview, and product filters.",
        image: neonShop,
        tech: ["React", "Tailwind", "Context API"],
        link: "https://example.com/neon-shop",
      },
      {
        id: 9,
        title: "Expense Tracker",
        description:
          "Track daily expenses, visualize statistics with charts, and manage budgets easily.",
        image: ExpenseTracker,
        tech: ["React", "Node.js", "MongoDB"],
        link: "https://example.com/expense-tracker",
      },
      {
        id: 10,
        title: "To-Do Manager",
        description:
          "Minimal productivity app for managing tasks with cloud sync and drag-and-drop UI.",
        image: todoManager,
        tech: ["React", "Firebase", "Tailwind"],
        link: "https://example.com/todo-manager",
      },
      {
        id: 11,
        title: "Movie Explorer",
        description:
          "Browse, search, and explore movies using TMDB API with dark mode and card animations.",
        image: movieExplorer,
        tech: ["React", "API", "Styled Components"],
        link: "https://example.com/movie-explorer",
      },
      {
        id: 12,
        title: "Studio Portfolio",
        description:
          "Full-stack creative agency site showcasing projects, testimonials, and contact forms.",
        image: studioPortfolio,
        tech: ["React", "Express", "MongoDB"],
        link: "https://example.com/studio-portfolio",
      },
    ],
  };

  const categories = Object.keys(projects);

  return (
    <PageContainer>
      <GlowingBg />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-[90vh]"
      >
        <div
          className="fixed z-0 right-1 bottom-1 -translate-x-1/2  
           text-[8vw] md:text-[4vw] font-extrabold text-neutral-800 dark:text-white opacity-40 
           pointer-events-none select-none tracking-tighter"
        >
          My Projects
        </div>

        <p className="text-center text-xl text-gray-500 dark:text-gray-400 mb-12">
          Browse through my favorite works, organized by technology.
        </p>

        {categories.map((cat) => (
          <section key={cat} className="mb-28">
            {/* Section Header */}
            <motion.h2
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-semibold mb-8 dark:  text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400"
            >
              {cat.toUpperCase()} Projects
            </motion.h2>

            {/* Project Cards */}
            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {projects[cat].map((p, i) => (
                <motion.article
                  key={p.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="flex flex-col rounded-3xl border-2 border-gray-100 dark:border-white/10 bg-white/10 backdrop-blur-md shadow-sm  transition overflow-hidden"
                >
                  {/* Project Image */}
                  <div className="overflow-hidden relative h-76">
                    <motion.img
                      src={p.image}
                      alt={p.title}
                      className="object-cover w-full h-80 transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
                      {p.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-md mb-4 flex-1">
                      {p.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="bg-indigo-500/90 dark:bg-indigo-500/20 text-white dark:text-indigo-300 text-xs px-2 py-1 rounded-md"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <a
                      href={p.link}
                      className="mt-auto inline-flex items-center gap-2 text-sm text-indigo-700 dark:text-indigo-400 hover:underline"
                    >
                      View Project <ExternalLink size={14} />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        ))}
      </motion.div>
    </PageContainer>
  );
}
