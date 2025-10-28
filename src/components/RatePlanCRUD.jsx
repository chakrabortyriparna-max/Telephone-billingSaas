import React, { useState } from "react";

export default function RatePlanCRUD({ initial = [] }) {
  const [plans, setPlans] = useState(initial);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  function addPlan(e) {
    e.preventDefault();
    if (!name || !price) return;
    const id = Date.now().toString();
    setPlans((p) => [...p, { id, name, price: parseFloat(price) }]);
    setName("");
    setPrice("");
  }

  function removePlan(id) {
    setPlans((p) => p.filter((x) => x.id !== id));
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="text-lg mb-2">Rate Plans</h3>
      <form onSubmit={addPlan} className="flex gap-2 mb-3">
        <input placeholder="Plan name" className="border px-2 py-1" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Price/min" type="number" step="0.01" className="border px-2 py-1" value={price} onChange={(e) => setPrice(e.target.value)} />
        <button className="px-3 py-1 bg-blue-600 text-white rounded">Add</button>
      </form>

      <ul className="space-y-2">
        {plans.map((p) => (
          <li key={p.id} className="flex justify-between items-center">
            <div>{p.name} • ${p.price.toFixed(2)}/min</div>
            <button onClick={() => removePlan(p.id)} className="px-2 py-1 bg-red-100 rounded">Delete</button>
          </li>
        ))}
        {!plans.length && <li className="text-gray-500">No rate plans</li>}
      </ul>
    </div>
  );
}
