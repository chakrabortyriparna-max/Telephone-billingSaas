import React, { useEffect, useState } from 'react';
import ParticlesBG from './ParticlesBG';
import BillEstimator from './BillEstimator';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Hero.jsx
// Enhanced hero with animated gradient, hero-scoped particles, decorative blobs and light parallax

const PHRASES = [
  'Transparent billing, delightful experience.',
  'Real-time usage, zero surprises.',
  'Premium support and smart alerts.'
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex(i => (i + 1) % PHRASES.length), 3000);
    return () => clearInterval(t);
  }, []);

  // Parallax motion values (lightweight)
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  // useSpring smooths motion for pleasing parallax
  const sx = useSpring(mx, { damping: 20, stiffness: 120 });
  const sy = useSpring(my, { damping: 20, stiffness: 120 });

  function handleMove(e) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width; // 0..1
    const y = (e.clientY - rect.top) / rect.height;
    // center-origin -0.5..0.5
    mx.set((x - 0.5) * 18); // scale down motion
    my.set((y - 0.5) * 12);
  }

  return (
    <section
      className="relative overflow-hidden py-20 animated-gradient"
      onMouseMove={handleMove}
      style={{ backgroundBlendMode: 'soft-light' }}
    >
      {/* hero-scoped particles (lower density than global) */}
      <ParticlesBG density={0.18} color="rgba(184,90,96,0.06)" speed={0.45} />

      {/* decorative blurred blobs inside hero */}
      <div className="absolute -left-24 -top-16 w-72 h-72 rounded-full" style={{ background: 'rgba(255,215,168,0.9)', filter: 'blur(80px)', opacity: 0.16 }} aria-hidden />
      <div className="absolute -right-24 -bottom-16 w-60 h-60 rounded-full" style={{ background: 'rgba(248,234,227,0.9)', filter: 'blur(60px)', opacity: 0.12 }} aria-hidden />

      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-8 relative">
        <div className="w-full lg:w-1/2 z-10">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">Beautiful billing for modern teams</h1>
          <motion.p key={index} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} className="mt-4 text-lg text-muted max-w-xl">
            {PHRASES[index]}
          </motion.p>

          <div className="mt-6 flex items-center gap-3">
            <button className="btn-warm btn-ripple lift-hover px-4 py-2 rounded-lg shadow-md">Get started</button>
            <button className="px-4 py-2 rounded-lg border border-gray-200 btn-ripple lift-hover">Request demo</button>
          </div>

          <div className="mt-8">
            <BillEstimator ratePerMinute={0.12} setupCost={0.5} />
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center z-10">
          <motion.div
            className="w-full max-w-md rounded-2xl glass soft-shadow"
            style={{ transformStyle: 'preserve-3d' }}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 220 }}
          >
            <motion.div style={{ x: sx, y: sy, rotateX: sy, rotateY: sx }} className="rounded-2xl overflow-hidden flex items-center justify-center" initial={{ scale: 0.98 }}>
              <div style={{ height: 320, background: 'linear-gradient(180deg, rgba(255,250,245,0.9), rgba(255,240,235,0.8))' }} className="rounded-2xl w-full flex items-center justify-center">
                <div className="text-muted">[ Product video / hero image placeholder ]</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

