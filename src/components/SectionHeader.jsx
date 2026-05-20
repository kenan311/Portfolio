import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, children, align = "center" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`mx-auto mb-12 max-w-3xl ${align === "left" ? "text-left" : "text-center"}`}
    >
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-mint/80">{eyebrow}</p>
      <h2 className="font-display text-3xl font-black leading-tight text-white sm:text-5xl">{title}</h2>
      {children && <p className="mt-5 text-base leading-8 text-white/60 sm:text-lg">{children}</p>}
    </motion.div>
  );
}
