import React, { useState } from "react";
import RatePlanCRUD from "../components/RatePlanCRUD";
import CustomerList from "../components/CustomerList";

export default function AdminPanel() {
  const [customers] = useState([
    { id: "c1", name: "Alice", email: "alice@example.com" },
    { id: "c2", name: "Bob", email: "bob@example.com" },
  ]);

  function onViewCalls(customer) {
    alert(`Open calls for ${customer.name} (in real app, navigate to a customer detail)`);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl">Admin Panel</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RatePlanCRUD initial={[{ id: "rp1", name: "Standard", price: 0.05 }]} />
        <CustomerList customers={customers} onViewCalls={onViewCalls} />
      </div>
    </div>
  );
}
