import React from "react";

// SummaryCard supports a 'variant' prop. Use variant="premium" for gradient/glass style.
export default function SummaryCard({ title, value, children, variant }) {
  if (variant === "premium") {
    return (
      <div
        className="p-4 rounded-lg shadow-lg summary-premium"
        style={{
          background: 'linear-gradient(90deg, var(--dash-accent-1, #0d9488), var(--dash-accent-2, #7c3aed))',
          color: '#fff',
        }}
      >
        <div className="text-sm font-medium" style={{ opacity: 0.95 }}>{title}</div>
        <div className="text-2xl font-semibold mt-2 tracking-wide">{value}</div>
        {children}
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-2xl font-semibold mt-2">{value}</div>
      {children}
    </div>
  );
}
