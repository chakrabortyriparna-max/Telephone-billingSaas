import React from "react";
import { motion } from 'framer-motion';

export default function NumberPad({ onPress, onBackspace, onClear }) {
  const keys = ["1","2","3","4","5","6","7","8","9","*","0","#"];

  return (
    <div className="grid grid-cols-3 gap-3 max-w-xs">
      {keys.map((k) => (
        <motion.button
          key={k}
          onClick={() => onPress(k)}
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.03 }}
          className="py-4 rounded-lg bg-white soft-shadow text-2xl flex items-center justify-center"
        >
          {k}
        </motion.button>
      ))}

      <motion.button onClick={onBackspace} whileTap={{ scale: 0.95 }} className="py-4 rounded-lg bg-white soft-shadow">⌫</motion.button>
      <motion.button onClick={() => onPress("0")} whileTap={{ scale: 0.95 }} className="py-4 rounded-lg bg-white soft-shadow">0</motion.button>
      <motion.button onClick={onClear} whileTap={{ scale: 0.95 }} className="py-4 rounded-lg bg-white soft-shadow">Clear</motion.button>
    </div>
  );
}
