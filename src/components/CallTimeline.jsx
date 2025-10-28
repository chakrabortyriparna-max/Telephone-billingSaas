import React, { useState } from 'react';
import { motion } from 'framer-motion';

// CallTimeline.jsx - shows timeline events and scrub bar to animate progress
const SAMPLE = [
  { t: 0, label: 'Ringing' },
  { t: 12, label: 'Connected' },
  { t: 65, label: 'Hold' },
  { t: 180, label: 'Ended' }
];

export default function CallTimeline({ events = SAMPLE }) {
  const total = events[events.length - 1].t;
  const [pos, setPos] = useState(0);

  return (
    <div className="p-4 rounded-lg glass soft-shadow">
      <div className="text-sm font-semibold">Call Replay Timeline</div>
      <div className="mt-3">
        <div className="relative h-10 bg-white/20 rounded-full overflow-hidden">
          <div style={{ width: `${(pos/total)*100}%` }} className="absolute inset-y-0 left-0 bg-gradient-to-r from-rose-gold-1 to-golden-coral-2" />
          {events.map(e => (
            <motion.div key={e.t} className="absolute -top-2" style={{ left: `${(e.t/total)*100}%` }} initial={{ scale: 0.8 }} animate={{ scale: pos >= e.t ? 1.15 : 0.8 }} transition={{ type: 'spring', stiffness: 260 }}>
              <div className="w-3 h-3 rounded-full bg-white border" />
              <div className="text-xs text-muted mt-1 -ml-6 w-32">{e.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-3">
          <input type="range" min={0} max={total} value={pos} onChange={e => setPos(Number(e.target.value))} className="flex-1" />
          <div className="text-sm text-muted">{Math.round(pos)}s</div>
        </div>
      </div>
    </div>
  );
}
