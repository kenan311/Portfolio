import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
      className="fixed inset-0 z-50 grid place-items-center bg-ink"
    >
      <div className="relative flex flex-col items-center gap-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
          className="relative h-20 w-20 rounded-full border border-white/10"
        >
          <span className="absolute inset-2 rounded-full border border-mint/20" />
          <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-mint shadow-glow" />
        </motion.div>
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-white/50">Loading portfolio</p>
          <motion.div
            initial={{ width: 24 }}
            animate={{ width: 168 }}
            transition={{ duration: 1, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            className="mx-auto mt-4 h-px bg-gradient-to-r from-coral via-gold to-mint"
          />
        </div>
      </div>
    </motion.div>
  );
}
