import React, { useContext, useEffect, useState } from "react";
import SummaryCard from "../components/SummaryCard";
import RecentCallsTable from "../components/RecentCallsTable";
import BillList from "../components/BillList";
import UsageRing from "../components/UsageRing";
import UsageForecast from "../components/UsageForecast";
import AnomalyAlerts from "../components/AnomalyAlerts";
import PaymentLink from "../components/PaymentLink";
import CallTimeline from "../components/CallTimeline";
import { AuthContext } from "../context/AuthContext";
import { CallsContext } from "../context/CallsContext";
import { motion } from 'framer-motion';
import { LineChart, Line, ResponsiveContainer, Tooltip, AreaChart, Area } from 'recharts';

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const { calls } = useContext(CallsContext);

  const unpaidBills = 2;
  const usage = `${calls.length} calls`;
  const balance = user?.balance ?? 0;
  const [displayBalance, setDisplayBalance] = useState(0);

  // derive a simple usage percent for the ring (assume 20 calls ~ 100%)
  const usagePercent = Math.min(100, Math.round((calls.length / Math.max(1, 20)) * 100));

  useEffect(() => {
    // animate balance counter
    let raf = null;
    const start = displayBalance;
    const end = balance;
    const duration = 800;
    const startTs = performance.now();
    function step(ts) {
      const t = Math.min(1, (ts - startTs) / duration);
      const val = start + (end - start) * t;
      setDisplayBalance(Number(val.toFixed(2)));
      if (t < 1) raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [balance]);

  const sampleBills = [
    { id: "b1", month: "2025-09", amount: 23.45, status: "Unpaid" },
    { id: "b2", month: "2025-08", amount: 19.0, status: "Paid" },
  ];

  const trendData = [
    { name: 'Jan', amount: 120 },
    { name: 'Feb', amount: 180 },
    { name: 'Mar', amount: 150 },
    { name: 'Apr', amount: 220 },
    { name: 'May', amount: 200 },
    { name: 'Jun', amount: 260 },
  ];

  function handlePay(b) { alert(`Simulating payment for ${b.id}`); }
  function handleDownload(b) { alert(`Would download PDF for ${b.id}`); }

  return (
    <div className="space-y-6">
      {/* Hero / Overview */}
  <div className="rounded-lg p-6 text-white shadow-xl" style={{ background: 'linear-gradient(90deg, #FFD7A8 0%, #FFB07C 35%, #F8EAE3 70%)' }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Welcome back{user?.name ? `, ${user.name}` : ''} ✨</h1>
            <p className="mt-1 text-indigo-100/90">Your telephone billing dashboard — premium view with quick insights.</p>
          </div>
          <div className="flex gap-3">
            <div className="text-sm text-indigo-100">Balance</div>
            <div className="text-2xl font-semibold">${displayBalance.toFixed(2)}</div>
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Combined Balance + Usage card (larger ring) */}
        <div className="p-4 rounded-lg shadow-lg" style={{ background: 'linear-gradient(90deg, #FFD7A8 0%, #FFB07C 35%, #F8EAE3 70%)', color: '#2b211d' }}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium">Current Balance</div>
              <div className="text-3xl font-bold mt-2">${displayBalance.toFixed(2)}</div>
              <div className="text-sm text-muted mt-1">Available balance for this cycle</div>
            </div>
            <div className="ml-4">
              <UsageRing value={usagePercent} size={140} stroke={14} tooltipData={{ label: 'Calls this cycle', value: `${calls.length}`, extra: `${usagePercent}% of quota` }} />
            </div>
          </div>
        </div>

        <SummaryCard variant="premium" title="Usage" value={usage} >
          <div className="text-sm mt-2">Live this month</div>
        </SummaryCard>
        <SummaryCard variant="premium" title="Unpaid Bills" value={unpaidBills} />
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-4 rounded-lg glass soft-shadow">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Call Trends</h3>
              <div className="text-sm text-muted">Recent billing usage</div>
            </div>
            <div className="text-sm font-medium">Monthly</div>
          </div>
          <div style={{ height: 200 }} className="mt-4">
            <ResponsiveContainer>
              <AreaChart data={trendData}>
                <defs>
            <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFD7A8" stopOpacity={0.8}/>
                <stop offset="60%" stopColor="#FFB07C" stopOpacity={0.35}/>
                <stop offset="100%" stopColor="#E9B7C6" stopOpacity={0.06}/>
              </linearGradient>
            </defs>
              <Area type="monotone" dataKey="amount" stroke="#FFB07C" fillOpacity={1} fill="url(#colorAmt)" />
                <Tooltip />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div>
          <RecentCallsTable calls={calls} />
          <div className="mt-4">
            <BillList bills={sampleBills} onPay={handlePay} onDownload={handleDownload} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <UsageForecast />
              <AnomalyAlerts />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <PaymentLink />
              <CallTimeline />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
