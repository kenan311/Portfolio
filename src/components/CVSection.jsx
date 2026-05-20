import { motion } from "framer-motion";
import { Code2, Download, FileText, PenTool } from "lucide-react";
import { profile } from "../data/profile.js";

const cvs = [
  {
    title: "Developer CV",
    description: "Front-end, software development, academic projects, and technical skills.",
    href: profile.developerCv,
    icon: Code2,
  },
  {
    title: "Designer CV",
    description: "Graphic design, branding, visual communication, photography, and production work.",
    href: profile.designerCv,
    icon: PenTool,
  },
];

export default function CVSection() {
  return (
    <section className="px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.06] backdrop-blur-2xl">
        <div className="grid gap-0 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="border-b border-white/10 p-7 sm:p-9 lg:border-b-0 lg:border-r">
            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.08] text-gold">
              <FileText className="h-7 w-7" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-mint/80">CV Downloads</p>
            <h2 className="mt-4 font-display text-3xl font-black text-white sm:text-4xl">Choose the version that fits the role.</h2>
            <p className="mt-5 leading-8 text-white/60">
              Two focused PDF paths are already wired into the site for design and development applications.
            </p>
          </div>

          <div className="grid gap-4 p-5 sm:p-7 md:grid-cols-2">
            {cvs.map(({ title, description, href, icon: Icon }, index) => (
              <motion.a
                key={title}
                href={href}
                download
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group flex min-h-[230px] flex-col justify-between rounded-[28px] border border-white/10 bg-ink/40 p-6 transition hover:-translate-y-1 hover:border-mint/40 hover:bg-white/[0.065]"
              >
                <div>
                  <Icon className="h-8 w-8 text-mint" />
                  <h3 className="mt-6 text-2xl font-bold text-white">{title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/60">{description}</p>
                </div>
                <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-white">
                  Download
                  <Download className="h-4 w-4 transition group-hover:translate-y-0.5" />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
