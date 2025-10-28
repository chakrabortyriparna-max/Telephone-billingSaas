import React from "react";

export default function BillList({ bills = [], onPay, onDownload, className = "" }) {
  return (
    <div className={`p-4 rounded-lg shadow-lg ${className} bg-white/60 backdrop-blur-sm`}>
      <h3 className="text-lg mb-3 text-gray-800">Recent Bills</h3>
      <ul className="space-y-3">
        {bills.map((b) => (
          <li key={b.id} className="flex justify-between items-center p-3 rounded-md hover:bg-white/40">
            <div>
              <div className="font-medium text-violet-700">{b.month}</div>
              <div className="text-sm text-gray-600">${b.amount.toFixed(2)} • {b.status}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => onDownload(b)} className="px-3 py-1 bg-white/80 text-violet-700 rounded">Download</button>
              {b.status !== "Paid" && (
                <button onClick={() => onPay(b)} className="px-3 py-1 bg-violet-600 text-white rounded">Pay</button>
              )}
            </div>
          </li>
        ))}
        {!bills.length && <li className="text-gray-500">No bills</li>}
      </ul>
    </div>
  );
}
