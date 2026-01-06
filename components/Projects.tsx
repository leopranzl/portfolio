import React from "react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  image: string; // Placeholder for now
}

const projects: Project[] = [
  {
    title: "Portfolio Website",
    description: "A minimalist, accessible portfolio built with Next.js, Tailwind CSS, and Framer Motion.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    link: "#",
    image: "", // Placeholder
  },
  {
    title: "Task Manager App",
    description: "A simple and intuitive task manager for students, featuring drag-and-drop and dark mode.",
    tags: ["React", "TypeScript", "Dnd Kit"],
    link: "#",
    image: "",
  },
  {
    title: "API Uptime Monitor",
    description: "A dashboard to monitor API health and uptime, with real-time notifications.",
    tags: ["Node.js", "Express", "Socket.io"],
    link: "#",
    image: "",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 max-w-5xl mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">Projects</h2>
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,1fr)]"
      >
        {projects.map((project, i) => (
          <a
            key={project.title}
            href={project.link}
            className={`group relative flex flex-col bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden shadow transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950
              ${i === 0 ? "md:col-span-2 row-span-1" : ""}`}
            tabIndex={0}
            aria-label={`View project: ${project.title}`}
          >
            {/* Image Placeholder */}
            <div className="relative h-40 md:h-56 w-full bg-zinc-800 flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
              <div className="w-20 h-20 bg-zinc-700 rounded-lg" />
            </div>
            {/* Content */}
            <div className="flex-1 flex flex-col p-6 gap-3">
              <h3 className="text-xl font-bold text-zinc-50 mb-1">{project.title}</h3>
              <p className="text-zinc-400 text-sm mb-2 line-clamp-3">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-zinc-800 text-zinc-400 text-xs px-2 py-1 rounded font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            {/* Hover Border Effect */}
            <span className="pointer-events-none absolute inset-0 rounded-xl border border-transparent group-hover:border-zinc-600 transition-colors duration-200" />
          </a>
        ))}
      </div>
    </section>
  );
}
