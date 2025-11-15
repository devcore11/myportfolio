import { useState } from "react";
import PageContainer from "../components/PageContainer";
// import ContactForm from "../components/ContactForm";
import GlowingBg from "../components/GlowingBg";
// Framer motion for animations
import { motion } from "framer-motion";

// Icons
import {
  Phone,
  MessageCircle,
  Twitter,
  Facebook,
  Instagram,
} from "lucide-react";

// ----------------------
// 🔵 Animation Variants
// ----------------------
// Variants let you define animations in groups.
// You attach them to motion components using initial, animate, and variants.

const containerVariants = {
  hidden: { opacity: 0 }, // Entire section starts invisible
  visible: {
    opacity: 1, // Fade in
    transition: {
      staggerChildren: 0.2, // Each child animates one after another
    },
  },
};

// Each item (text, form, social link) uses this animation.
const itemVariants = {
  hidden: { opacity: 0, y: 20 }, // Start faded + moved down (y=20)
  visible: {
    opacity: 1,
    y: 0, // Move back to natural position
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Contact() {
  // status: controls button state + success message
  const [status, setStatus] = useState("idle");

  return (
    <PageContainer>
      <GlowingBg />

      {/* Large faint "Let’s Talk" watermark in background */}
      <div
        className="fixed z-0 right-1 bottom-1 -translate-x-1/2  
           text-[8vw] md:text-[4vw] font-extrabold text-neutral-800 dark:text-white opacity-40 
           pointer-events-none select-none tracking-tighter"
      >
        Let’s Talk
      </div>

      {/* -----------------------
          🔵 Main Section Wrapper
          Using motion.section so whole section fades in with variants
         ----------------------- */}
      <motion.section
        className="relative py-20 md:py-28 overflow-hidden"
        initial="hidden" // animation state before appearing
        animate="visible" // final animation state
        variants={containerVariants} // uses the group animations above
      >
        {/* Content Wrapper */}
        <div className="relative z-10 max-w-screen-xl mx-auto px-4">
          {/* HEADER */}
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
              do you have a project idea? Let’s connect and make something
              awesome together.
            </p>
          </motion.div>

          {/* -----------------------
              🟣 Form Section
              This uses group so hover effects work on children
             ----------------------- */}
          <div className="flex items-center justify-center w-full">
            <motion.div
              className="w-full max-w-4xl border border-white/10 p-8 rounded-3xl shadow-sm "
              variants={itemVariants}
            >
              <div className="relative z-10">
                <h2 className="text-2xl font-semibold mb-6 text-indigo-500 dark:text-indeigo-300">
                  Send me a quick message
                </h2>

                {/* -----------------------
                    FORM FIELDS
                   ----------------------- */}
                <form className="grid gap-3 mt-4">
                  <input
                    placeholder="Name"
                    className="p-3 border border-gray-600 rounded-md"
                  />
                  <input
                    placeholder="Email"
                    className="p-3 border border-gray-600 rounded-md"
                  />
                  <textarea
                    placeholder="Message"
                    rows={4}
                    className="p-3 border border-gray-600 rounded-md"
                  />

                  {/* Submit Button */}
                  <button className="bg-indigo-600 text-white py-2 rounded-md cursor-pointer">
                    Send Message
                  </button>
                </form>
              </div>
            </motion.div>
          </div>

          {/* Divider Line */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-16"></div>

          {/* -----------------------
              🔵 Social Media Row
              Also animated with itemVariants
             ----------------------- */}
          <motion.div
            className="flex flex-wrap justify-center gap-6 text-gray-400 text-sm md:text-base"
            variants={itemVariants}
          >
            <a
              className="flex items-center gap-2 hover:text-indigo-400 transition"
            >
              <Phone size={18} /> +44 123 123 123
            </a>

            <a
              href="https://wa.me/2348081234567"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-indigo-400 transition"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>

            <a
              href="https://twitter.com/john_dev"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-indigo-400 transition"
            >
              <Twitter size={18} /> @john_dev
            </a>

            <a
              href="https://facebook.com/johndoe"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-indigo-400 transition"
            >
              <Facebook size={18} /> johndoe
            </a>

            <a
              href="https://instagram.com/john.codes"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-indigo-400 transition"
            >
              <Instagram size={18} /> @john.codes
            </a>
          </motion.div>
        </div>
      </motion.section>
    </PageContainer>
  );
}
