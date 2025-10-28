import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Testimonials.jsx
// Simple auto-scrolling testimonial carousel with fade/slide transitions.

const MOCK = [
  { id: 1, name: 'Aisha R.', title: 'CTO, BrightTel', text: 'TelBilling transformed our invoicing flow — so simple and warm.', stars: 5 },
  { id: 2, name: 'Marco P.', title: 'Head of Ops, WireCom', text: 'Real-time billing insights saved us hours each week.', stars: 5 },
  { id: 3, name: 'Lina S.', title: 'Support Lead, VoxCloud', text: 'Our customers love the clarity in invoices — and the UI is delightful!', stars: 5 }
];

export default function Testimonials({ interval = 3500 }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex(i => (i + 1) % MOCK.length), interval);
    return () => clearInterval(t);
  }, [interval]);

  const item = MOCK[index];

  return (
    <div className="max-w-3xl mx-auto p-4">
      <AnimatePresence mode="wait">
        <motion.blockquote
          key={item.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45 }}
          className="testimonial-card p-6 soft-shadow"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-gold-1 to-rose-gold-2 flex items-center justify-center text-white">{item.name.split(' ')[0][0]}</div>
            <div>
              <div className="font-semibold">{item.name}</div>
              <div className="text-sm text-muted">{item.title}</div>
            </div>
          </div>
          <p className="mt-4 text-lg">“{item.text}”</p>
          <div className="mt-3 text-sm text-muted">{Array.from({ length: item.stars }).map((_, i) => '★').join(' ')}</div>
        </motion.blockquote>
      </AnimatePresence>
    </div>
  );
}
