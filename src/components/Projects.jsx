import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Loader2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { behanceProjects, githubFallbackProjects, mapGithubRepo, projectFilters } from "../data/projects.js";
import { BehanceMark } from "./BrandIcon.jsx";
import SectionHeader from "./SectionHeader.jsx";

function ProjectCard({ project, index }) {
  const isDevelopment = project.category === "Development";
  const link = isDevelopment ? project.githubUrl : project.behanceUrl;
  const LinkIcon = isDevelopment ? Github : BehanceMark;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      className="group overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.055] backdrop-blur-2xl transition hover:-translate-y-1 hover:border-white/25"
    >
      {!isDevelopment && (
        <a href={link} target="_blank" rel="noreferrer" className="block overflow-hidden bg-white/[0.03]">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </a>
      )}

      <div className="p-6 sm:p-7">
        <div className="mb-5 flex items-center justify-between gap-4">
          <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
            {project.category}
          </span>
          <span className="inline-flex items-center gap-2 text-xs text-white/50">
            <LinkIcon className="h-4 w-4" />
            {project.source}
          </span>
        </div>

        <h3 className="font-display text-2xl font-bold capitalize text-white">{project.title}</h3>
        <p className="mt-4 min-h-[84px] text-sm leading-7 text-white/60">{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span key={item} className="rounded-full bg-white/[0.07] px-3 py-1.5 text-xs text-white/60">
              {item}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          {link && (
            <a href={link} target="_blank" rel="noreferrer" className="project-link">
              {isDevelopment ? "GitHub" : "Behance"}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="project-link-muted">
              Live Demo
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [githubProjects, setGithubProjects] = useState(githubFallbackProjects);
  const [githubStatus, setGithubStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepos() {
      try {
        const response = await fetch("https://api.github.com/users/kenan311/repos?sort=updated&per_page=12", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("GitHub request failed");

        const repos = await response.json();
        const mapped = repos
          .filter((repo) => !repo.fork)
          .slice(0, 8)
          .map(mapGithubRepo);

        setGithubProjects(mapped.length ? mapped : githubFallbackProjects);
        setGithubStatus("live");
      } catch (error) {
        if (error.name !== "AbortError") {
          setGithubProjects(githubFallbackProjects);
          setGithubStatus("fallback");
        }
      }
    }

    loadRepos();
    return () => controller.abort();
  }, []);

  const allProjects = useMemo(() => [...githubProjects, ...behanceProjects], [githubProjects]);
  const visibleProjects = useMemo(() => {
    if (activeFilter === "All") return allProjects;
    return allProjects.filter((project) => project.category === activeFilter);
  }, [activeFilter, allProjects]);

  return (
    <section id="projects" className="section-shell">
      <SectionHeader eyebrow="Projects" title="Design work and development work in one place.">
        GitHub projects load dynamically from Kenan's public repositories. Behance cards use an editable data file so visual case studies can be added with real images and links.
      </SectionHeader>

      <div className="mx-auto mb-8 flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-2 overflow-x-auto rounded-full border border-white/10 bg-white/[0.045] p-1 scrollbar-hide">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm transition ${
                activeFilter === filter
                  ? "bg-white text-ink"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-2 text-sm text-white/50">
          {githubStatus === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>
            {githubStatus === "live"
              ? "GitHub repositories loaded"
              : githubStatus === "fallback"
                ? "Showing editable fallback projects"
                : "Connecting to GitHub"}
          </span>
        </div>
      </div>

      <motion.div layout className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
