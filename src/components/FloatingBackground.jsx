export default function FloatingBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-mesh-dark">
      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.45)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="absolute inset-0 opacity-40 [background:radial-gradient(ellipse_at_top_left,rgba(69,240,194,.12),transparent_42%),radial-gradient(ellipse_at_bottom_right,rgba(255,111,97,.12),transparent_44%)]" />
      <div className="absolute -left-1/4 top-0 h-full w-[150%] animate-floatGrid bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,.08)_28%,transparent_48%,rgba(69,240,194,.08)_68%,transparent_100%)] blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-px animate-pulseLine bg-gradient-to-r from-transparent via-mint to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-coral to-transparent opacity-30" />
    </div>
  );
}
