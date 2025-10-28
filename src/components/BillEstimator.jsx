import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

// BillEstimator.jsx
// Small live estimator that calculates cost from minutes & calls with animated flip/count.

export default function BillEstimator({ ratePerMinute = 0.12, setupCost = 0.0 }) {
  const [minutes, setMinutes] = useState(5);
  const [calls, setCalls] = useState(1);
  const [total, setTotal] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    const newTotal = +(minutes * ratePerMinute + calls * setupCost).toFixed(2);
    // animate number change
    controls.start({ scale: [1, 1.06, 1], transition: { duration: 0.45 } });
    setTotal(newTotal);
  }, [minutes, calls, ratePerMinute, setupCost]);

  return (
    <div className="w-full max-w-sm p-4 rounded-xl glass soft-shadow" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.6), rgba(255,250,245,0.6))' }}>
      <div className="flex items-baseline justify-between">
        <div>
          <div className="text-sm font-medium">Bill Estimator</div>
          <div className="text-xs text-muted">Instant preview</div>
        </div>
        <motion.div animate={controls} className="text-2xl font-bold">${total.toFixed(2)}</motion.div>
      </div>

      <div className="mt-3 space-y-3">
        <label className="block text-xs text-muted">Minutes</label>
        <input type="range" min="0" max="300" value={minutes} onChange={e => setMinutes(Number(e.target.value))} className="w-full" />
        <div className="flex items-center justify-between text-sm">
          <div>{minutes} min</div>
          <div className="text-muted">Rate ${ratePerMinute}/min</div>
        </div>

        <label className="block text-xs text-muted">Calls</label>
        <input type="range" min="0" max="50" value={calls} onChange={e => setCalls(Number(e.target.value))} className="w-full" />
        <div className="flex items-center justify-between text-sm">
          <div>{calls} calls</div>
          <div className="text-muted">Setup ${setupCost}</div>
        </div>

        <div className="mt-3 flex gap-2">
          <button className="btn-warm btn-ripple lift-hover px-3 py-1 rounded-lg soft-transition">Estimate</button>
          <button className="px-3 py-1 rounded-lg border border-gray-200 soft-transition btn-ripple lift-hover">Save</button>
        </div>
      </div>
    </div>
  );
}
