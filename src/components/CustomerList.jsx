import React from "react";

export default function CustomerList({ customers = [], onViewCalls }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="text-lg mb-2">Customers</h3>
      <ul className="space-y-2">
        {customers.map((c) => (
          <li key={c.id} className="flex justify-between items-center">
            <div>
              <div className="font-medium">{c.name}</div>
              <div className="text-sm text-gray-500">{c.email}</div>
            </div>
            <button onClick={() => onViewCalls(c)} className="px-3 py-1 bg-gray-100 rounded">View Calls</button>
          </li>
        ))}
        {!customers.length && <li className="text-gray-500">No customers</li>}
      </ul>
    </div>
  );
}
