import React from "react";
import { motion } from 'framer-motion';

export default function CallDisplay({ number, isCalling, durationSeconds }) {
  function fmt(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  return (
    <motion.div className="p-4 rounded-lg max-w-md glass soft-shadow" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="text-sm text-muted">Number</div>
      <div className="text-2xl font-mono my-2">{number || <span className="text-muted">—</span>}</div>

      <div className="mt-3">
        <div className="text-sm text-muted">Call status</div>
        <div className="flex items-center gap-3 mt-2">
          <div className={`px-3 py-1 rounded-full ${isCalling ? 'bg-gradient-to-r from-var(--accent-coral) to-var(--accent-gold) text-white' : 'bg-white/70 text-muted'}`}>
            {isCalling ? "In Call" : "Idle"}
          </div>

          <div className="font-mono">{fmt(durationSeconds)}</div>

          {isCalling && (
            <motion.div className="ml-2 w-3 h-3 rounded-full" animate={{ scale: [1, 1.4, 1] }} transition={{ repeat: Infinity, duration: 1.2 }} style={{ background: 'radial-gradient(circle at 30% 30%, rgba(255,122,89,0.9), rgba(255,122,89,0.5))' }} />
          )}
        </div>
      </div>
    </motion.div>
  );
}
