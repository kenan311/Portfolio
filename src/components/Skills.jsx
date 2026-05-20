import { motion } from "framer-motion";
import { Camera, Code2, Palette } from "lucide-react";
import SectionHeader from "./SectionHeader.jsx";

const skillGroups = [
  {
    title: "Design",
    icon: Palette,
    color: "text-coral",
    skills: ["Adobe Photoshop", "Adobe Illustrator", "Figma", "UI/UX", "Social Media Design", "Branding", "Visual Composition"],
  },
  {
    title: "Development",
    icon: Code2,
    color: "text-mint",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Git", "GitHub", "Responsive Web Design", "UI Implementation"],
  },
  {
    title: "Creative",
    icon: Camera,
    color: "text-gold",
    skills: ["Photography", "Video Production", "Editing", "Creative Direction"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-shell">
      <SectionHeader eyebrow="Skills" title="The toolkit behind the work.">
        A practical mix of design software, front-end technologies, and production skills for creative digital roles.
      </SectionHeader>

      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
        {skillGroups.map(({ title, icon: Icon, color, skills }, index) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: index * 0.1 }}
            className="rounded-[30px] border border-white/10 bg-white/[0.055] p-7 backdrop-blur-2xl transition hover:-translate-y-1 hover:border-white/20"
          >
            <div className={`mb-7 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] ${color}`}>
              <Icon className="h-7 w-7" />
            </div>
            <h3 className="font-display text-2xl font-bold text-white">{title}</h3>
            <div className="mt-6 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="rounded-full border border-white/10 bg-ink/40 px-4 py-2 text-sm text-white/60">
                  {skill}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
