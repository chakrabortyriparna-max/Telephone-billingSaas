import React, { useEffect, useRef } from 'react';

// ParticlesBG.jsx
// Lightweight canvas particle system with depth parallax and prefers-reduced-motion support.
// Props: density (0-1), color (CSS string), speed (multiplier)

export default function ParticlesBG({ density = 0.45, color = 'rgba(184,90,96,0.12)', speed = 1 }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return; // disable heavy motion

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let w = canvas.width = canvas.clientWidth;
    let h = canvas.height = canvas.clientHeight;

    function rand(min, max) { return Math.random() * (max - min) + min; }

    function makeParticles() {
      const area = w * h;
      const count = Math.max(6, Math.floor(area / 7000 * density));
      particlesRef.current = [];
      for (let i = 0; i < count; i++) {
        particlesRef.current.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: rand(0.6, 3.2),
          vx: rand(-0.2, 0.2) * speed,
          vy: rand(-0.05, 0.2) * speed,
          depth: Math.random(),
          alpha: rand(0.06, 0.22)
        });
      }
    }

    function onResize() {
      w = canvas.width = canvas.clientWidth;
      h = canvas.height = canvas.clientHeight;
      makeParticles();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      particlesRef.current.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        // wrap
        if (p.x > w + 10) p.x = -10;
        if (p.x < -10) p.x = w + 10;
        if (p.y > h + 10) p.y = -10;

        const size = p.r * (0.6 + p.depth * 1.2);
        ctx.beginPath();
        ctx.fillStyle = `rgba(184,90,96,${p.alpha})`;
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fill();
      });
      rafRef.current = requestAnimationFrame(draw);
    }

    makeParticles();
    rafRef.current = requestAnimationFrame(draw);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [density, speed]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none -z-10"
      aria-hidden
    />
  );
}
