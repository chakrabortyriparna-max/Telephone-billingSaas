import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// LiveMetricsCarousel.jsx
// Cycles through a list of metric tiles with subtle animation.

const METRICS = [
  { id: 'm1', label: 'Active Calls', value: '12' },
  { id: 'm2', label: 'Avg Call (s)', value: '183' },
  { id: 'm3', label: 'Total Bills', value: '249' },
  { id: 'm4', label: 'Satisfied Users', value: '98%' },
];

export default function LiveMetricsCarousel({ interval = 3500 }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex(i => (i + 1) % METRICS.length), interval);
    return () => clearInterval(t);
  }, [interval]);

  return (
    <div className="max-w-4xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.div key={METRICS[index].id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45 }} className="p-4 rounded-lg testimonial-card flex items-center justify-between">
          <div>
            <div className="text-sm text-muted">{METRICS[index].label}</div>
            <div className="text-2xl font-bold mt-1">{METRICS[index].value}</div>
          </div>
          <div className="text-sm text-muted">Live</div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
