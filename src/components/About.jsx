import { motion } from "framer-motion";
import { Camera, Code2, GraduationCap, Layers3, Palette, Video } from "lucide-react";
import { education } from "../data/profile.js";
import SectionHeader from "./SectionHeader.jsx";

const strengths = [
  { label: "Graphic Design", icon: Palette, text: "Brand systems, social media assets, visual composition, and campaign graphics." },
  { label: "Front-End", icon: Code2, text: "Responsive interfaces with React, HTML, CSS, JavaScript, and clean UI implementation." },
  { label: "UI/UX", icon: Layers3, text: "Interface structure, user flows, hierarchy, and polished digital product presentation." },
  { label: "Photo / Video", icon: Camera, text: "Photography, editing, video production, and project-based creative direction." },
];

export default function About() {
  return (
    <section id="about" className="section-shell">
      <SectionHeader eyebrow="About Me" title="A designer who codes, and a developer who sees the frame.">
        I bring together design craft, UI/UX structure, front-end development, and visual storytelling to create work that feels complete from idea to execution.
      </SectionHeader>

      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="rounded-[32px] border border-white/10 bg-white/[0.055] p-7 backdrop-blur-2xl sm:p-9"
        >
          <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-mint/10 text-mint">
            <GraduationCap className="h-7 w-7" />
          </div>
          <h3 className="font-display text-2xl font-bold text-white">{education.program}</h3>
          <p className="mt-2 text-white/50">{education.school}</p>
          <p className="mt-6 text-base leading-8 text-white/60">{education.summary}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["React", "JavaScript", "Figma", "Photoshop", "Illustrator", "HTML", "CSS"].map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-white/70">
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {strengths.map(({ label, icon: Icon, text }, index) => (
            <motion.article
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="group rounded-[28px] border border-white/10 bg-ink-soft/70 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]"
            >
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-gold transition group-hover:text-mint">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">{label}</h3>
              <p className="mt-4 leading-7 text-white/60">{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
