import React from 'react';
import { motion } from 'framer-motion';

// FloatingCTA.jsx
// Morphing floating CTA button that anchors to signup/login.

export default function FloatingCTA({ onClick }) {
  return (
    <div className="floating-cta">
      <motion.button
        whileTap={{ scale: 0.96 }}
        className="btn btn-ripple"
        onClick={onClick}
        aria-label="Get premium demo"
      >
        Try Premium Demo
      </motion.button>
    </div>
  );
}
