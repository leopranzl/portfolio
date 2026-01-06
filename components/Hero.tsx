"use client";

import { motion } from "framer-motion";

const textVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.7,
      ease: "easeOut",
    },
  }),
};

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen py-32 text-center">
      <motion.h1
        className="text-5xl md:text-7xl font-bold mb-6 max-w-4xl mx-auto leading-tight"
        initial="hidden"
        animate="visible"
        custom={0}
        variants={textVariants}
      >
        Hi, I'm Leo, an <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">IT Intern</span>
        <br /> passionate about <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">solving problems</span> with code.
      </motion.h1>
      <motion.p
        className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10"
        initial="hidden"
        animate="visible"
        custom={1}
        variants={textVariants}
      >
        I build clean, accessible, and efficient digital solutions that help people and businesses thrive in a connected world.
      </motion.p>
      <motion.div
        className="flex flex-col sm:flex-row gap-4 justify-center"
        initial="hidden"
        animate="visible"
        custom={2}
        variants={textVariants}
      >
        <a
          href="#projects"
          className="px-8 py-3 rounded-lg bg-indigo-600 text-white font-semibold shadow hover:bg-indigo-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
        >
          View Work
        </a>
        <a
          href="#contact"
          className="px-8 py-3 rounded-lg border border-indigo-600 text-indigo-500 font-semibold bg-transparent hover:bg-indigo-950/30 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
        >
          Contact Me
        </a>
      </motion.div>
    </section>
  );
}
