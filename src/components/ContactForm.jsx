import React, { useState } from 'react';
import { motion } from 'framer-motion';

// ContactForm.jsx
// Front-end only contact form with fake success animation.

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | success

  function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setName(''); setEmail(''); setMsg('');
      setTimeout(() => setStatus('idle'), 2500);
    }, 900);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto p-4 bg-white rounded-lg glass soft-shadow">
      <div className="text-lg font-semibold mb-2">Contact & Support</div>
      <label className="block text-sm">Name</label>
      <input value={name} onChange={e => setName(e.target.value)} className="w-full p-2 rounded-md border border-gray-200 mb-3" />
      <label className="block text-sm">Email</label>
      <input value={email} onChange={e => setEmail(e.target.value)} className="w-full p-2 rounded-md border border-gray-200 mb-3" />
      <label className="block text-sm">Message</label>
      <textarea value={msg} onChange={e => setMsg(e.target.value)} className="w-full p-2 rounded-md border border-gray-200 mb-3" rows={5} />

      <div className="flex items-center gap-3">
        <button type="submit" className="btn-warm btn-ripple lift-hover px-4 py-2 rounded-md">{status === 'sending' ? 'Sending...' : 'Send Message'}</button>
        {status === 'success' && (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-green-600">Message sent ✓</motion.div>
        )}
      </div>
    </form>
  );
}
