import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { profile } from "../data/profile.js";
import { BehanceMark } from "./BrandIcon.jsx";
import SectionHeader from "./SectionHeader.jsx";

const contactLinks = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replaceAll(" ", "")}`, icon: Phone },
  { label: "Location", value: profile.location, href: "https://maps.google.com/?q=Podujeve,Kosovo", icon: MapPin },
  { label: "GitHub", value: "kenan311", href: profile.github, icon: Github },
  { label: "Behance", value: "kenankadriu", href: profile.behance, icon: BehanceMark },
  { label: "LinkedIn", value: "Kenan Kadriu", href: profile.linkedin, icon: Linkedin },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className="section-shell pb-20">
      <SectionHeader eyebrow="Contact" title="Ready for design, front-end, or creative digital roles.">
        Reach out for job opportunities, freelance design, UI builds, or collaborations that need both visual and technical thinking.
      </SectionHeader>

      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid gap-3"
        >
          {contactLinks.map(({ label, value, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="group flex items-center gap-4 rounded-[24px] border border-white/10 bg-white/[0.05] p-4 backdrop-blur-xl transition hover:-translate-y-1 hover:border-white/20"
            >
              <span className="grid h-12 w-12 flex-none place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-mint">
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-white/40">{label}</span>
                <span className="block truncate font-semibold text-white/80">{value}</span>
              </span>
            </a>
          ))}
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="rounded-[32px] border border-white/10 bg-white/[0.055] p-5 backdrop-blur-2xl sm:p-7"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="field-label">
              Name
              <input className="field-input" type="text" name="name" placeholder="Your name" required />
            </label>
            <label className="field-label">
              Email
              <input className="field-input" type="email" name="email" placeholder="you@example.com" required />
            </label>
          </div>
          <label className="field-label mt-4">
            Subject
            <input className="field-input" type="text" name="subject" placeholder="Project, role, or collaboration" required />
          </label>
          <label className="field-label mt-4">
            Message
            <textarea className="field-input min-h-40 resize-y" name="message" placeholder="Tell me what you have in mind" required />
          </label>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button type="submit" className="btn-primary">
              Send Message
              <Send className="h-4 w-4" />
            </button>
            {sent && <p className="text-sm text-mint">Message preview submitted. Connect a backend when ready.</p>}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
