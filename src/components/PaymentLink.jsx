import React, { useState } from 'react';
import { motion } from 'framer-motion';

// PaymentLink.jsx - Generates a fake payment link and shows a simple QR-like SVG preview
export default function PaymentLink() {
  const [input, setInput] = useState('50.00');
  const [link, setLink] = useState('');

  function generate() {
    const id = Math.random().toString(36).slice(2,9);
    const l = `https://pay.example.com/inv/${id}?amt=${encodeURIComponent(input)}`;
    setLink(l);
  }

  return (
    <div className="p-4 rounded-lg glass soft-shadow">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted">Payment Link</div>
          <div className="text-lg font-semibold">Quick link & QR</div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm">Amount (USD)</label>
          <input value={input} onChange={e => setInput(e.target.value)} className="w-full p-2 rounded-md border mt-1" />
          <div className="mt-3 flex gap-2">
            <button onClick={generate} className="btn-warm btn-ripple px-3 py-1 rounded-md">Generate</button>
            <button onClick={() => navigator.clipboard?.writeText(link)} className="px-3 py-1 rounded-md border" disabled={!link}>Copy</button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center">
          {link ? (
            <div className="text-center">
              <div className="text-sm text-muted">Link</div>
              <div className="mt-1 text-sm break-all">{link}</div>
              <div className="mt-3">
                {/* simple QR-like placeholder: for demo we draw a grid pattern influenced by link hash */}
                <svg width="120" height="120" viewBox="0 0 12 12" className="rounded-md" style={{ background: '#fff' }}>
                  {Array.from({ length: 12 * 12 }).map((_, i) => {
                    const x = i % 12; const y = Math.floor(i / 12);
                    const h = (link.charCodeAt((i % link.length)) || 0) % 3;
                    const on = ((x + y + h) % 4) === 0;
                    return <rect key={i} x={x} y={y} width="1" height="1" fill={on ? '#B85A60' : '#FFF8F6'} />;
                  })}
                </svg>
              </div>
            </div>
          ) : (
            <div className="text-sm text-muted">No link yet — generate one.</div>
          )}
        </div>
      </div>
    </div>
  );
}
