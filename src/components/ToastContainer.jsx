import React from 'react';
import { useToast } from '../context/ToastContext';

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-50">
      {toasts.map((t) => (
        <div key={t.id} className={`max-w-sm px-4 py-2 rounded shadow-lg flex items-center justify-between ${t.type === 'error' ? 'bg-red-600 text-white' : 'bg-gray-800 text-white'}`}>
          <div className="text-sm">{t.message}</div>
          <button onClick={() => removeToast(t.id)} className="ml-3 opacity-90">✕</button>
        </div>
      ))}
    </div>
  );
}
