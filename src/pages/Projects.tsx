import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Tooltip } from '../components/Tooltip';

const getBadgeColor = (badge: string) => {
  switch (badge) {
    case 'In Progress':
      return 'text-yellow-600 border-yellow-600/30 bg-yellow-600/10 dark:text-yellow-500 dark:border-yellow-500/30 dark:bg-yellow-500/10';
    case 'Open Source':
      return 'text-blue-600 border-blue-600/30 bg-blue-600/10 dark:text-blue-500 dark:border-blue-500/30 dark:bg-blue-500/10';
    case 'Live':
      return 'text-emerald-600 border-emerald-600/30 bg-emerald-600/10 dark:text-emerald-500 dark:border-emerald-500/30 dark:bg-emerald-500/10';
    default:
      return 'text-stone-600 border-stone-200 bg-stone-100 dark:text-stone-400 dark:border-stone-800 dark:bg-stone-900';
  }
};

const projects = [
  {
    title: "Personal Finance Tracker",
    badges: ["Live", "Open Source"],
    year: "2024",
    description: "A minimal web app to track income and expenses, with visual charts and monthly summaries. Built with a focus on simplicity and speed.",
    tags: ["React", "Chart.js", "Node.js", "MongoDB"],
    github: "#",
    live: "#"
  },
  {
    title: "Open Notes",
    badges: ["In Progress", "Open Source"],
    year: "2024",
    description: "A lightweight markdown note-taking app with offline support and a clean, distraction-free writing mode. No accounts needed.",
    tags: ["TypeScript", "IndexedDB", "CSS"],
    github: "#",
    live: "#"
  },
  {
    title: "Weather CLI",
    badges: ["Completed", "Open Source"],
    year: "2023",
    description: "Command-line tool that fetches real-time weather data and displays it with clean terminal formatting. Supports geolocation and unit conversion.",
    tags: ["Go", "Weather API", "CLI"],
    github: "#",
    live: null // CLI tool might not have a live link
  },
  {
    title: "Portfolio v1",
    badges: ["Archived"],
    year: "2022",
    description: "My first portfolio website built with vanilla HTML/CSS and JavaScript. A learning experience in responsive design.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "#",
    live: "#"
  }
];

export default function Projects() {
  return (
    <div className="space-y-8 md:space-y-10">
      <div className="space-y-2 md:space-y-3 border-b border-stone-100 dark:border-stone-800 pb-5 md:pb-6">
        <h2 className="text-[10px] font-bold tracking-[0.2em] text-stone-400 dark:text-stone-500 uppercase">
          Portfolio
        </h2>
        <h1 className="text-2xl md:text-4xl font-serif text-stone-900 dark:text-stone-50 tracking-tight">
          Projects
        </h1>
        <div className="w-12 h-0.5 bg-emerald-500"></div>
        <p className="text-sm md:text-base text-stone-600 dark:text-stone-400 max-w-2xl font-light">
          A selection of things I've built — side projects, tools, and experiments.
        </p>
      </div>

      <div className="grid gap-8 md:gap-10">
        {projects.map((project, index) => (
          <div key={index} className="group flex flex-col gap-2 md:gap-3">
            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-1">
              <h3 className="text-lg md:text-xl font-serif text-stone-900 dark:text-stone-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-500 transition-all duration-300 ease-in-out cursor-pointer">
                {project.title}
              </h3>
              <div className="flex items-center gap-2 text-xs">
                {project.badges?.map(badge => (
                  <span key={badge} className={`px-2 py-0.5 rounded border text-[10px] font-medium ${getBadgeColor(badge)}`}>
                    {badge}
                  </span>
                ))}
                <span className="text-stone-400 dark:text-stone-500 font-mono ml-1">
                  {project.year}
                </span>
              </div>
            </div>

            <p className="text-stone-600 dark:text-stone-400 leading-relaxed max-w-3xl font-light text-base">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="text-stone-500 dark:text-stone-500 text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 pt-1">
              {project.github && (
                <Tooltip content="View source code on GitHub" position="bottom">
                  <a href={project.github} className="flex items-center gap-1 text-[10px] md:text-xs font-medium text-stone-500 dark:text-stone-400 hover:text-emerald-700 dark:hover:text-emerald-500 transition-all duration-300 ease-in-out uppercase tracking-wide">
                    GitHub <ArrowUpRight size={10} />
                  </a>
                </Tooltip>
              )}
              {project.live && (
                <Tooltip content="Visit live website" position="bottom">
                  <a href={project.live} className="flex items-center gap-1 text-[10px] md:text-xs font-medium text-stone-500 dark:text-stone-400 hover:text-emerald-700 dark:hover:text-emerald-500 transition-all duration-300 ease-in-out uppercase tracking-wide">
                    Live <ArrowUpRight size={10} />
                  </a>
                </Tooltip>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
