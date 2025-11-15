import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { skills } from "../data/data";
import PageContainer from "../components/PageContainer";
import GlowingBg from "../components/GlowingBg";
import { Github, ExternalLink } from "lucide-react";
import { portfolio, ecommerceUi, agencyPage, aboutMe } from "../assets";
const projects = [
  {
    title: "Portfolio Website",
    desc: "A clean personal portfolio built with React, Tailwind, and Framer Motion.",
    img: portfolio,
    link: "#",
  },
  {
    title: "E-Commerce UI",
    desc: "A modern store layout with cart, filters, and light/dark theme.",
    img: ecommerceUi,
    link: "#",
  },
  {
    title: "Agency Landing Page",
    desc: "Sleek agency homepage with animations and responsive hero sections.",
    img: agencyPage,
    link: "#",
  },
];

const reviews = [
  {
    name: "John Doe",
    text: "This developer’s tutorials are clear and beginner-friendly. I built my first project easily!",
    role: "Frontend Student",
  },
  {
    name: "Sarah Johnson",
    text: "The animations and UI polish taught here are next-level — feels like a real product.",
    role: "Designer & Dev Learner",
  },
  {
    name: "Daniel O.",
    text: "I love the optimistic tone of the projects. They’re fun to build and look professional!",
    role: "Freelance Developer",
  },
];

export default function Landing() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setIndex((i) => (i + 1) % reviews.length),
      4000
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <PageContainer>
      <GlowingBg />

      {/* Hero Section */}
      <section className="min-h-[40vh] grid xl:grid-cols-2 gap-12 items-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="fixed z-0 right-1 bottom-4 -translate-x-1/6  
           text-[8vw] md:text-[4vw] font-extrabold text-neutral-800 dark:text-white opacity-40 
           pointer-events-none select-none tracking-tighter"
            >
              Welcome
            </div>
          </motion.div>
          <p className="text-indigo-400 font-semibold text-xl tracking-wide">
            Hi, I’m John 👋
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold mt-3 leading-tight">
            Crafting{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
              modern
            </span>{" "}
            web experiences
          </h1>
          <p className="mt-5 text-gray-600 dark:text-gray-300 max-w-md">
            I’m a frontend developer and content creator who teaches people to
            build beautiful, optimistic UIs with React and Tailwind.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="/projects"
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition"
            >
              Explore Projects
            </a>
            <a
              href="/contact"
              className="border border-indigo-400 text-indigo-400 px-6 py-3 rounded-2xl hover:bg-indigo-400 hover:text-white transition"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white/5 dark:bg-white/10 rounded-3xl p-8 shadow-sm dark:shadow-2xl border border-white/10 backdrop-blur-md"
        >
          <h2 className="text-xl font-semibold mb-4 text-indigo-500 dark:text-indigo-300">
            What I do best
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {skills.map((skill) => (
              <motion.div
                whileHover={{ scale: 1.05 }}
                key={skill}
                className="bg-white/10 rounded-2xl p-4 text-sm text-gray-600 text-semibold dark:text-gray-200 shadow-sm hover:bg-white/20 transition"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Top Projects Section */}
      <section className="mt-32 abso">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-center mb-10"
        >
          Top{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
            Projects
          </span>
        </motion.h2>

        <div className="grid md:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              // initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 1.03 }}
              className="rounded-3xl overflow-hidden border-1 border-gray-100 dark:border-white/10 bg-white/10 dark:bg-white/[0.05] backdrop-blur-md shadow-sm dark:shadow-lg "
            >
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-78 object-cover"
              />
              <div className="p-5">
                <h3 className="text-lg font-semibold text-white/90">
                  {p.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-md mt-1">{p.desc}</p>
                <div className="mt-3 flex gap-3">
                  <a
                    href={p.link}
                    className="text-indigo-400 dark:hover:text-white transition"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href={p.link}
                    className="text-indigo-400 dark:hover:text-white transition"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Me Section */}
      <section className="mt-40 grid md:grid-cols-2 gap-10 items-center">
        <motion.img
          src={aboutMe}
          alt="About Me"
          className="rounded-3xl shadow-lg border h-150 w-full object-cover border-white/10"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        />

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
              Me
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-xl leading-relaxed mb-4">
            I’m a passionate frontend developer who loves crafting visually
            stunning, functional, and smooth experiences on the web. My focus is
            on modern technologies like React, Tailwind CSS, and Framer Motion.
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-xl leading-relaxed">
            When I’m not coding, I create tutorials and mentor aspiring
            developers, helping them turn creativity into code.
          </p>
        </motion.div>
      </section>

      {/* Reviews Section */}
      <section className="mt-40 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-10"
        >
          What{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
            People Say
          </span>
        </motion.h2>

        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto border-2 border-gray-100 dark:border-white/10 bg-white/10 dark:bg-white/[0.05] backdrop-blur-md rounded-3xl p-8 shadow-sm"
        >
          <p className="text-xl italic text-gray-700 dark:text-gray-300 mb-4">
            “{reviews[index].text}”
          </p>
          <h4 className="text-indigo-400 text-lg font-semibold">
            {reviews[index].name}
          </h4>
          <p className="text-gray-400 text-sm">{reviews[index].role}</p>
        </motion.div>
      </section>

      <div className="mt-40" />
    </PageContainer>
  );
}
