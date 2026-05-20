export const projectFilters = [
  "All",
  "Development",
  "Design",
  "UI/UX",
  "Photography / Video",
];

export const githubFallbackProjects = [
  {
    id: "fallback-portfolio",
    title: "Personal Portfolio",
    description:
      "A responsive portfolio concept focused on polished UI, smooth motion, and clean React component structure.",
    tech: ["React", "Vite", "Tailwind CSS"],
    category: "Development",
    source: "GitHub",
    githubUrl: "https://github.com/kenan311",
    liveUrl: "",
  },
  {
    id: "fallback-ui-app",
    title: "Front-End UI Project",
    description:
      "Academic and personal front-end work with responsive layouts, interaction states, and interface implementation.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Development",
    source: "GitHub",
    githubUrl: "https://github.com/kenan311",
    liveUrl: "",
  },
];

export const behanceProjects = [
  // Add your real Behance projects here: replace image, title, category, and link.
  {
    id: "behance-branding",
    title: "Brand Identity System",
    description: "Branding, visual composition, and social media-ready identity direction.",
    category: "Design",
    source: "Behance",
    image: "/project-placeholders/brand-system.svg",
    tech: ["Branding", "Photoshop", "Illustrator"],
    behanceUrl: "https://www.behance.net/kenankadriu",
  },
  {
    id: "behance-uiux",
    title: "Digital Product UI Concept",
    description: "Interface direction with clean information hierarchy and modern UI patterns.",
    category: "UI/UX",
    source: "Behance",
    image: "/project-placeholders/ui-dashboard.svg",
    tech: ["Figma", "UI/UX", "Visual Systems"],
    behanceUrl: "https://www.behance.net/kenankadriu",
  },
  {
    id: "behance-photo-video",
    title: "Photography & Video Direction",
    description: "Project-based visual storytelling for social, product, and campaign content.",
    category: "Photography / Video",
    source: "Behance",
    image: "/project-placeholders/photo-video.svg",
    tech: ["Photography", "Editing", "Creative Direction"],
    behanceUrl: "https://www.behance.net/kenankadriu",
  },
];

export function mapGithubRepo(repo) {
  const tech = [repo.language, ...(repo.topics || [])]
    .filter(Boolean)
    .slice(0, 4)
    .map((item) => item.replaceAll("-", " "));

  return {
    id: repo.id,
    title: repo.name.replaceAll("-", " "),
    description:
      repo.description ||
      "GitHub project by Kenan Kadriu focused on development, UI implementation, or academic software practice.",
    tech: tech.length ? tech : ["GitHub", "Code"],
    category: "Development",
    source: "GitHub",
    githubUrl: repo.html_url,
    liveUrl: repo.homepage || "",
    updatedAt: repo.updated_at,
  };
}
