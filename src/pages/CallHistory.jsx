import React, { useContext, useState } from "react";
import { CallsContext } from "../context/CallsContext";

export default function CallHistory() {
  const { calls, getPaged } = useContext(CallsContext);
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const { items, total } = getPaged(page, pageSize);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl mb-3">Call History</h2>
      <table className="w-full text-left text-sm">
        <thead className="text-gray-600">
          <tr>
            <th className="py-2">Date/Time</th>
            <th>Number</th>
            <th>Duration</th>
            <th>Charge</th>
          </tr>
        </thead>
        <tbody>
          {items.map((c) => (
            <tr key={c.id} className="border-t">
              <td className="py-2">{new Date(c.startAt).toLocaleString()}</td>
              <td>{c.number}</td>
              <td>{Math.floor(c.durationSeconds/60)}m {c.durationSeconds%60}s</td>
              <td>${(c.charge || 0).toFixed(2)}</td>
            </tr>
          ))}
          {!items.length && (
            <tr>
              <td colSpan="4" className="py-4 text-center text-gray-500">No calls</td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="flex justify-between items-center mt-4">
        <div className="text-sm text-gray-600">Page {page} of {totalPages} • Total calls: {total}</div>
        <div className="flex gap-2">
          <button onClick={() => setPage((p) => Math.max(1, p-1))} className="px-3 py-1 bg-gray-100 rounded">Prev</button>
          <button onClick={() => setPage((p) => Math.min(totalPages, p+1))} className="px-3 py-1 bg-gray-100 rounded">Next</button>
        </div>
      </div>
    </div>
  );
}
