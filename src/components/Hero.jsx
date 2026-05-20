import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MousePointer2,
  PenTool,
} from "lucide-react";
import { profile } from "../data/profile.js";
import { BehanceMark } from "./BrandIcon.jsx";

const socialLinks = [
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "Behance", href: profile.behance, icon: BehanceMark },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
];

const heroTiles = [
  { label: "Branding", icon: PenTool, tone: "from-coral/40 to-gold/20" },
  { label: "React UI", icon: Code2, tone: "from-mint/30 to-electric/25" },
  { label: "UI/UX", icon: MousePointer2, tone: "from-electric/30 to-coral/20" },
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-32 sm:px-8">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,.08),transparent_55%)]" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="absolute left-1/2 top-1/2 h-[74vh] w-[88vw] -translate-x-1/2 -translate-y-1/2 rounded-[48px] border border-white/10 bg-white/[0.03] shadow-[0_0_120px_rgba(69,240,194,.08)] backdrop-blur-[2px]"
        />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="max-w-4xl"
        >
          <p className="mb-5 inline-flex rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/60 backdrop-blur-xl">
            {profile.role}
          </p>
          <h1 className="font-display text-6xl font-black leading-[0.95] tracking-normal text-white sm:text-7xl lg:text-8xl">
            Kenan Kadriu
          </h1>
          <p className="mt-6 text-2xl font-semibold text-white/90 sm:text-3xl">{profile.title}</p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">{profile.intro}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a href={profile.developerCv} download className="btn-secondary">
              Download CV
              <Download className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn-ghost">
              Contact Me
              <Mail className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white/60 transition hover:-translate-y-1 hover:border-mint/50 hover:text-white"
                aria-label={label}
                title={label}
              >
                <Icon className="h-5 w-5 transition group-hover:scale-110" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 42 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, ease: "easeOut", delay: 0.35 }}
          className="relative min-h-[420px] lg:min-h-[560px]"
          aria-hidden="true"
        >
          <div className="absolute inset-0 rounded-[42px] border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.035] to-white/[0.02] backdrop-blur-xl" />
          <div className="absolute left-6 right-6 top-8 h-24 rounded-3xl border border-white/10 bg-ink/50 p-5 shadow-glow">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-coral" />
              <span className="h-3 w-3 rounded-full bg-gold" />
              <span className="h-3 w-3 rounded-full bg-mint" />
            </div>
            <div className="mt-4 h-3 w-2/3 rounded-full bg-white/20" />
          </div>

          {heroTiles.map(({ label, icon: Icon, tone }, index) => (
            <motion.div
              key={label}
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut", delay: index * 0.35 }}
              className={`absolute rounded-[28px] border border-white/10 bg-gradient-to-br ${tone} p-5 shadow-2xl backdrop-blur-xl ${
                index === 0
                  ? "left-3 top-40 w-[52%]"
                  : index === 1
                    ? "right-2 top-56 w-[48%]"
                    : "bottom-12 left-16 right-10"
              }`}
            >
              <Icon className="mb-8 h-7 w-7 text-white" />
              <p className="text-sm uppercase tracking-[0.24em] text-white/50">{label}</p>
              <div className="mt-4 h-2 rounded-full bg-white/30" />
              <div className="mt-3 h-2 w-2/3 rounded-full bg-white/20" />
            </motion.div>
          ))}

          <div className="absolute bottom-8 right-8 rounded-full border border-white/10 bg-white/[0.08] px-5 py-3 text-sm font-semibold text-white/75 backdrop-blur-xl">
            Design logic. Code finish.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
