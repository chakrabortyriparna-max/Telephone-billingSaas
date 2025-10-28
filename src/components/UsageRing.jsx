import React, { useEffect, useState, useId } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';

// UsageRing.jsx
// Circular progress ring with animated count-up using framer-motion.

export default function UsageRing({ value = 45, max = 100, size = 120, stroke = 12, tooltipData = null }) {
  const [display, setDisplay] = useState(0);
  const [hover, setHover] = useState(false);
  const id = useId();
  const tooltipId = `usage-tooltip-${id.replace(/[:.]/g, '-')}`;
  const mv = useMotionValue(0);

  useEffect(() => {
    const controls = animate(mv, value, { duration: 1.1, ease: [0.2,0.8,0.2,1] });
    const unsub = mv.on('change', v => setDisplay(Math.round(v)));
    return () => { controls.stop(); unsub(); };
  }, [value]);

  const radius = (size - stroke) / 2;
  const pct = Math.max(0, Math.min(1, value / max));

  function onKey(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setHover(h => !h);
    }
  }

  return (
    <div
      className="relative flex flex-col items-center"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      tabIndex={0}
      role="button"
      aria-pressed={hover}
      aria-describedby={hover && tooltipData ? tooltipId : undefined}
      aria-label={tooltipData ? `${tooltipData.label}: ${tooltipData.value} (${Math.round(value)}% of quota)` : `Usage progress ${Math.round(value)} percent`}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onKeyDown={onKey}
    >
      {/* Screen-reader friendly text */}
      <span className="sr-only">{tooltipData ? `${tooltipData.label}: ${tooltipData.value}. ${Math.round(value)} percent of quota.` : `Usage progress: ${Math.round(value)} percent.`}</span>
      <svg width={size} height={size} className="transform -rotate-90">
        <defs>
          <linearGradient id="ugrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD7A8" />
            <stop offset="100%" stopColor="#FFB07C" />
          </linearGradient>
        </defs>
        <circle cx={size/2} cy={size/2} r={radius} stroke="#f3ebe6" strokeWidth={stroke} fill="none" />
        <motion.circle
          cx={size/2}
          cy={size/2}
          r={radius}
          stroke="url(#ugrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          style={{ pathLength: pct }}
        />
      </svg>

      <div className="mt-2 text-center">
        <div className="text-2xl font-bold">{display}%</div>
        <div className="text-sm text-muted">Usage</div>
      </div>

      {/* Tooltip: shows underlying numbers when hovering the ring */}
      {hover && tooltipData && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-white/95 p-3 rounded-lg shadow-md text-sm w-48 text-center">
          <div className="font-medium">Details</div>
          <div className="text-muted mt-1">{tooltipData.label}: {tooltipData.value}</div>
          {tooltipData.extra && <div className="text-xs text-muted mt-1">{tooltipData.extra}</div>}
        </motion.div>
      )}
    </div>
  );
}
