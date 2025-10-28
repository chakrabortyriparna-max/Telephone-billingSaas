import React, { useState } from "react";
import BillList from "../components/BillList";

export default function Billing() {
  const [bills, setBills] = useState([
    { id: "b1", month: "2025-09", amount: 23.45, status: "Unpaid" },
    { id: "b2", month: "2025-08", amount: 19.0, status: "Paid" },
    { id: "b3", month: "2025-07", amount: 12.5, status: "Unpaid" },
  ]);

  function handlePay(bill) {
    setBills((prev) => prev.map((b) => (b.id === bill.id ? { ...b, status: "Paid" } : b)));
    alert(`Paid bill ${bill.id}`);
  }

  function handleDownload(bill) {
    const content = `Bill ${bill.id}\nMonth: ${bill.month}\nAmount: $${bill.amount.toFixed(2)}`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bill-${bill.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <h2 className="text-2xl mb-4">Billing</h2>
      <BillList bills={bills} onPay={handlePay} onDownload={handleDownload} />
    </div>
  );
}
