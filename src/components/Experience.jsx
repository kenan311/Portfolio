import { motion } from "framer-motion";
import { BriefcaseBusiness, Camera, Code2, PenTool } from "lucide-react";
import SectionHeader from "./SectionHeader.jsx";

const timeline = [
  {
    title: "Graphic Designer at Driloni Sportswear",
    period: "6 months",
    description: "Created sportswear-focused graphics, visual assets, and brand-aligned design materials.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Freelance Graphic Designer",
    period: "2+ years",
    description: "Delivered social media visuals, brand assets, and design support for different client needs.",
    icon: PenTool,
  },
  {
    title: "Photographer / Video Production",
    period: "Ongoing, project-based",
    description: "Produced photography and video content with attention to editing, framing, and storytelling.",
    icon: Camera,
  },
  {
    title: "Academic & Personal Front-End Projects",
    period: "GitHub projects",
    description: "Built responsive front-end projects and web interfaces as part of academic and personal practice.",
    icon: Code2,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-shell">
      <SectionHeader eyebrow="Experience" title="A timeline shaped by creative execution.">
        Design work, freelance practice, media production, and front-end development all contribute to the same professional profile.
      </SectionHeader>

      <div className="mx-auto max-w-5xl">
        <div className="relative">
          <div className="absolute bottom-0 left-6 top-0 w-px bg-gradient-to-b from-coral via-mint to-gold md:left-1/2" />
          <div className="space-y-6">
            {timeline.map(({ title, period, description, icon: Icon }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className={`relative grid gap-5 md:grid-cols-2 ${index % 2 === 0 ? "" : "md:[&>*:first-child]:col-start-2"}`}
              >
                <div className="ml-16 rounded-[28px] border border-white/10 bg-white/[0.055] p-6 backdrop-blur-2xl md:ml-0">
                  <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-white/60">
                    <Icon className="h-4 w-4 text-mint" />
                    {period}
                  </div>
                  <h3 className="text-xl font-bold text-white">{title}</h3>
                  <p className="mt-3 leading-7 text-white/60">{description}</p>
                </div>
                <span className="absolute left-3 top-8 grid h-7 w-7 place-items-center rounded-full border border-white/20 bg-ink shadow-glow md:left-1/2 md:-translate-x-1/2">
                  <span className="h-2.5 w-2.5 rounded-full bg-mint" />
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
