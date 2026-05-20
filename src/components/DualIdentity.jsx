import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Github, PenTool, Sparkles } from "lucide-react";
import { profile } from "../data/profile.js";
import { BehanceMark } from "./BrandIcon.jsx";
import SectionHeader from "./SectionHeader.jsx";

const sides = [
  {
    title: "Designer Side",
    label: "Behance work",
    description:
      "Branding, social media design, UI/UX concepts, and visual communication shaped for clarity and impact.",
    href: profile.behance,
    icon: PenTool,
    linkIcon: BehanceMark,
    gradient: "from-coral/30 via-gold/10 to-white/[0.04]",
    points: ["Brand identity", "Social content", "Visual systems", "Campaign graphics"],
  },
  {
    title: "Developer Side",
    label: "GitHub projects",
    description:
      "React interfaces, responsive websites, web apps, and UI implementation with clean component thinking.",
    href: profile.github,
    icon: Code2,
    linkIcon: Github,
    gradient: "from-mint/25 via-electric/10 to-white/[0.04]",
    points: ["React projects", "Responsive builds", "Web apps", "Front-end practice"],
  },
];

export default function DualIdentity() {
  return (
    <section className="section-shell pt-4">
      <SectionHeader eyebrow="Dual Identity" title="Two portfolios, one creative system.">
        The same attention to detail runs through both sides: visual taste, structured thinking, and execution that can move from concept to code.
      </SectionHeader>

      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
        {sides.map(({ title, label, description, href, icon: Icon, linkIcon: LinkIcon, gradient, points }, index) => (
          <motion.a
            key={title}
            href={href}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: index * 0.1 }}
            className={`group relative min-h-[420px] overflow-hidden rounded-[34px] border border-white/10 bg-gradient-to-br ${gradient} p-7 backdrop-blur-2xl transition hover:-translate-y-2 hover:border-white/25 sm:p-9`}
          >
            <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
              <div className="absolute -right-24 top-16 h-72 w-72 rotate-12 bg-white/10 blur-3xl" />
            </div>
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div className="grid h-16 w-16 place-items-center rounded-3xl border border-white/10 bg-white/[0.08] text-white">
                    <Icon className="h-8 w-8" />
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-sm text-white/70">
                    <LinkIcon className="h-4 w-4" />
                    {label}
                  </span>
                </div>
                <h3 className="font-display text-4xl font-black text-white">{title}</h3>
                <p className="mt-5 max-w-xl text-base leading-8 text-white/60">{description}</p>
              </div>

              <div>
                <div className="mb-8 mt-10 grid gap-3 sm:grid-cols-2">
                  {points.map((point) => (
                    <span key={point} className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-ink/30 px-4 py-3 text-sm text-white/70">
                      <Sparkles className="h-4 w-4 text-mint" />
                      {point}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-white">
                  Open profile
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
