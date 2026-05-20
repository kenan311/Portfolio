import { AnimatePresence, motion } from "framer-motion";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { useMemo, useState } from "react";
import { profile } from "../data/profile.js";
import useScrollSpy from "../hooks/useScrollSpy.js";
import { BehanceMark } from "./BrandIcon.jsx";

const socials = [
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "Behance", href: profile.behance, icon: BehanceMark },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
];

export default function Navbar({ sections }) {
  const [open, setOpen] = useState(false);
  const sectionIds = useMemo(() => sections.map((section) => section.id), [sections]);
  const activeId = useScrollSpy(sectionIds);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/60 backdrop-blur-2xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="group flex items-center gap-3" aria-label="Kenan Kadriu home">
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/10 font-display text-sm font-black text-white shadow-glow transition group-hover:border-mint/60">
            KK
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-sm font-semibold text-white">Kenan Kadriu</span>
            <span className="block text-xs text-white/50">Design + Code</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.045] p-1 lg:flex">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`rounded-full px-4 py-2 text-sm transition ${
                activeId === section.id
                  ? "bg-white text-ink"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              {section.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.045] text-white/60 transition hover:border-mint/50 hover:text-white"
              aria-label={label}
              title={label}
            >
              <Icon className="h-4 w-4 transition group-hover:scale-110" />
            </a>
          ))}
        </div>

        <button
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="border-t border-white/10 bg-ink/95 px-5 py-5 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-2">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={() => setOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm transition ${
                    activeId === section.id ? "bg-white text-ink" : "bg-white/[0.04] text-white/70"
                  }`}
                >
                  {section.label}
                </a>
              ))}
              <div className="mt-3 flex items-center gap-2">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white/70"
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
