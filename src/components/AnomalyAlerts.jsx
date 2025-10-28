import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// AnomalyAlerts.jsx - shows dismissible animated alerts
const MOCK = [
  { id: 1, title: 'Unusual high outgoing calls', time: '5m ago' },
  { id: 2, title: 'New device logged in', time: '10m ago' },
];

export default function AnomalyAlerts() {
  const [alerts, setAlerts] = useState(MOCK);

  function dismiss(id) {
    setAlerts(a => a.filter(x => x.id !== id));
  }

  return (
    <div className="p-4 rounded-lg glass soft-shadow">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold">Anomaly Alerts</div>
        <div className="text-sm text-muted">Auto-detect</div>
      </div>
      <div className="mt-3 space-y-3">
        <AnimatePresence>
          {alerts.map(a => (
            <motion.div key={a.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }} className="p-3 rounded-lg bg-white/60 backdrop-blur-sm flex items-center justify-between">
              <div>
                <div className="font-medium">{a.title}</div>
                <div className="text-sm text-muted">{a.time}</div>
              </div>
              <button onClick={() => dismiss(a.id)} className="px-3 py-1 rounded-md border">Dismiss</button>
            </motion.div>
          ))}
        </AnimatePresence>
        {alerts.length === 0 && <div className="text-sm text-muted">No current alerts</div>}
      </div>
    </div>
  );
}
