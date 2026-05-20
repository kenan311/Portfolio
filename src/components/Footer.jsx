import { profile } from "../data/profile.js";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-5 py-8 text-sm text-white/40 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}. Portfolio built with React, Tailwind, and Framer Motion.</p>
        <a href={`mailto:${profile.email}`} className="text-white/60 transition hover:text-mint">
          {profile.email}
        </a>
      </div>
    </footer>
  );
}
