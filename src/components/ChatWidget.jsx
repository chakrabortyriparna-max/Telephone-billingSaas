import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X } from 'lucide-react';

// ChatWidget.jsx
// Floating chat button that opens a simulated chat modal. Front-end only, mock responses.

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, from: 'bot', text: 'Hi! Need help with billing or a demo?' }
  ]);
  const [input, setInput] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function send(msg) {
    if (!msg.trim()) return;
    const id = Date.now();
    setMessages(m => [...m, { id, from: 'user', text: msg }]);
    setInput('');
    // fake bot response
    setTimeout(() => {
      setMessages(m => [...m, { id: id + 1, from: 'bot', text: 'Thanks — our team will follow up. Meanwhile try the Bill Estimator on the hero!' }]);
    }, 900);
  }

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <button
          className="w-14 h-14 rounded-full btn-warm btn-ripple lift-hover flex items-center justify-center shadow-md"
          aria-label="Chat"
          onClick={() => setOpen(true)}
        >
          <MessageSquare size={20} color="#fff" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 flex items-end justify-end p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/30 rounded-xl" onClick={() => setOpen(false)} />

            <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 25 }} className="relative w-full max-w-sm bg-white rounded-2xl glass soft-shadow p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-gold-1 to-rose-gold-2 flex items-center justify-center text-white">CS</div>
                  <div>
                    <div className="font-semibold">Chat support</div>
                    <div className="text-xs text-muted">Usually replies in a few minutes</div>
                  </div>
                </div>
                <button onClick={() => setOpen(false)} className="p-2 rounded-md hover:bg-gray-100">
                  <X size={16} />
                </button>
              </div>

              <div className="mt-4 max-h-56 overflow-y-auto space-y-3 pr-2">
                {messages.map(m => (
                  <div key={m.id} className={`flex ${m.from === 'bot' ? 'justify-start' : 'justify-end'}`}>
                    <div className={`${m.from === 'bot' ? 'bg-white/80' : 'bg-gradient-to-r from-golden-coral-1 to-golden-coral-2 text-white'} p-2 rounded-lg max-w-[80%]`}>{m.text}</div>
                  </div>
                ))}
              </div>

              <form onSubmit={e => { e.preventDefault(); send(input); }} className="mt-4 flex items-center gap-2">
                <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)} placeholder="Type a message..." className="flex-1 p-2 rounded-md border border-gray-200" />
                <button type="submit" className="px-3 py-2 rounded-md btn-warm btn-ripple">Send</button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
