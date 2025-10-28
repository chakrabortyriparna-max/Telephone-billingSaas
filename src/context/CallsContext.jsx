import React, { createContext, useState, useEffect } from "react";

export const CallsContext = createContext();

// Simple local-only CallsProvider. Stores call records in localStorage and
// provides helpers to add and page calls. No backend interaction.
export function CallsProvider({ children }) {
  const storageKey = "tb_calls";
  const [calls, setCalls] = useState(() => {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : [];
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(calls));
  }, [calls]);

  // Add a call to local state and persist. Returns a promise-like result for compatibility.
  async function addCall(call) {
    setCalls((prev) => [call, ...prev]);
    return { ok: true };
  }

  function getPaged(page = 1, pageSize = 10) {
    const start = (page - 1) * pageSize;
    return { items: calls.slice(start, start + pageSize), total: calls.length };
  }

  return (
    <CallsContext.Provider value={{ calls, addCall, getPaged, setCalls }}>
      {children}
    </CallsContext.Provider>
  );
}
