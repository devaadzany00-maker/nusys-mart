import { prefersReducedMotion } from "./webgl";
import { MOTION_TOKENS } from "./motion";

const MAX_PARTICLES = 20;

export function emitParticleBurst(origin: { x: number; y: number }): number {
  if (typeof document === "undefined" || prefersReducedMotion()) return 0;

  const count = 12;
  const particles: HTMLElement[] = [];

  for (let index = 0; index < count && index < MAX_PARTICLES; index += 1) {
    const angle = (Math.PI * 2 * index) / count;
    const distance = 18 + (index % 4) * 5;
    const particle = document.createElement("span");
    particle.className = "particle-burst";
    particle.style.left = `${origin.x}px`;
    particle.style.top = `${origin.y}px`;
    particle.setAttribute("aria-hidden", "true");
    document.body.appendChild(particle);
    particles.push(particle);

    if (typeof particle.animate === "function") {
      const animation = particle.animate(
        [
          { opacity: 0.9, transform: "translate(-50%, -50%) scale(1)" },
          {
            opacity: 0,
            transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${Math.sin(angle) * distance}px)) scale(0.35)`,
          },
        ],
        {
          duration: MOTION_TOKENS.base + 140,
          easing: MOTION_TOKENS.revealEasing,
          fill: "forwards",
        },
      );
      animation.onfinish = () => particle.remove();
      animation.oncancel = () => particle.remove();
    } else {
      particle.remove();
    }
  }

  return particles.length;
}
