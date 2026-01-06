import React from "react";

const skills = [
  {
    group: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    group: "Frameworks",
    items: ["Next.js", "React", "Node.js", "Express"],
  },
  {
    group: "Tools",
    items: ["Git", "Docker", "Linux", "Postman"],
  },
  {
    group: "Other",
    items: ["REST APIs", "Automation", "CI/CD"],
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 max-w-5xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left: Story */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
          <p className="text-zinc-400 mb-4">
            I’m an IT student with a strong curiosity for how things work under the hood. My journey began with tinkering on old computers and quickly evolved into a passion for building and optimizing digital solutions.
          </p>
          <p className="text-zinc-400">
            I love automating repetitive tasks and exploring backend development, always striving to write clean, efficient, and maintainable code. My goal is to create technology that empowers people and makes everyday life easier.
          </p>
        </div>
        {/* Right: Skills */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-zinc-200">Skills</h3>
          <div className="flex flex-wrap gap-3">
            {skills.map((group) => (
              <React.Fragment key={group.group}>
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-sm bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-md text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
