const particles = [
  { left: "8%", top: "18%", size: "3px", delay: "0s", duration: "8s" },
  { left: "18%", top: "72%", size: "2px", delay: "1.4s", duration: "7s" },
  { left: "32%", top: "28%", size: "4px", delay: "2.1s", duration: "9s" },
  { left: "47%", top: "82%", size: "2px", delay: "0.7s", duration: "6.5s" },
  { left: "61%", top: "16%", size: "3px", delay: "1.9s", duration: "8.5s" },
  { left: "74%", top: "64%", size: "2px", delay: "2.8s", duration: "7.5s" },
  { left: "89%", top: "34%", size: "3px", delay: "1.1s", duration: "9.5s" },
  { left: "94%", top: "78%", size: "2px", delay: "3.2s", duration: "6.8s" }
] as const;

/**
 * Renders a deterministic field of tiny neon motes over the scene art.
 */
export function NeonParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((particle, index) => (
        <span
          key={`${particle.left}-${particle.top}`}
          className="neon-particle"
          style={{
            "--particle-left": particle.left,
            "--particle-top": particle.top,
            "--particle-size": particle.size,
            "--particle-delay": particle.delay,
            "--particle-duration": particle.duration
          } as React.CSSProperties}
          data-index={index}
        />
      ))}
    </div>
  );
}
