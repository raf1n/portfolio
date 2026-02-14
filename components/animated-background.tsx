"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

const DARK_COLORS = ["#00F0FF", "#FFD700", "#BC13FE"] as const;
const LIGHT_COLORS = ["#0891B2", "#D97706", "#64748B"] as const;
const CONNECTION_DISTANCE = 120;
const PARTICLE_DENSITY = 20000;

function createParticle(
  width: number,
  height: number,
  colors: readonly string[],
): Particle {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    size: Math.random() * 2 + 0.5,
    color: colors[Math.floor(Math.random() * colors.length)],
  };
}

function updateParticle(particle: Particle, width: number, height: number) {
  particle.x += particle.vx;
  particle.y += particle.vy;

  if (particle.x < 0 || particle.x > width) particle.vx *= -1;
  if (particle.y < 0 || particle.y > height) particle.vy *= -1;
}

function drawParticle(ctx: CanvasRenderingContext2D, particle: Particle) {
  ctx.beginPath();
  ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
  ctx.fillStyle = particle.color;
  ctx.fill();
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const isDark = resolvedTheme === "dark";
    const colors = isDark ? DARK_COLORS : LIGHT_COLORS;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const initParticles = (): Particle[] => {
      resize();
      const count = Math.floor(
        (canvas.width * canvas.height) / PARTICLE_DENSITY,
      );
      return Array.from({ length: count }, () =>
        createParticle(canvas.width, canvas.height, colors),
      );
    };

    let particles = initParticles();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < CONNECTION_DISTANCE) {
            ctx.beginPath();
            const strokeColor = isDark
              ? `rgba(0, 240, 255, ${0.15 * (1 - distance / CONNECTION_DISTANCE)})`
              : `rgba(8, 145, 178, ${0.15 * (1 - distance / CONNECTION_DISTANCE)})`;

            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = 0.3;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      particles.forEach((particle) => {
        updateParticle(particle, canvas.width, canvas.height);
        drawParticle(ctx, particle);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resize);
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [resolvedTheme]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-background transition-colors duration-500">
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-background/50 backdrop-blur-[1px]" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-40"
      />
    </div>
  );
}
