import React from "react";

export default function RecentCallsTable({ calls = [], className = "" }) {
  return (
    <div className={`p-4 rounded-lg shadow-lg overflow-auto ${className} bg-white/60 backdrop-blur-sm`}> 
      <h3 className="text-lg mb-3 text-gray-800">Recent Calls</h3>
      <table className="w-full text-left text-sm">
        <thead className="text-violet-700">
          <tr>
            <th className="py-2">Date/Time</th>
            <th>Number</th>
            <th>Duration</th>
            <th>Charge</th>
          </tr>
        </thead>
        <tbody>
          {calls.slice(0, 8).map((c) => (
            <tr key={c.id} className="border-t hover:bg-white/40">
              <td className="py-2">{new Date(c.startAt).toLocaleString()}</td>
              <td className="font-medium">{c.number}</td>
              <td>{Math.floor(c.durationSeconds/60)}m {c.durationSeconds%60}s</td>
              <td className="text-violet-700 font-semibold">${(c.charge || 0).toFixed(2)}</td>
            </tr>
          ))}
          {!calls.length && (
            <tr>
              <td colSpan="4" className="py-4 text-center text-gray-500">No calls yet</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
