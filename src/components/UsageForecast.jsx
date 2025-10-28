import React from 'react';
import { ResponsiveContainer, LineChart, Line, Tooltip } from 'recharts';

// UsageForecast.jsx - tiny sparkline forecast
export default function UsageForecast({ data }) {
  const sample = data || [
    { name: '1', v: 120 }, { name: '2', v: 160 }, { name: '3', v: 150 }, { name: '4', v: 170 }, { name: '5', v: 190 }, { name: '6', v: 210 }
  ];

  return (
    <div className="p-4 rounded-lg glass soft-shadow">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted">Usage Forecast</div>
          <div className="text-lg font-semibold">Projected month-end</div>
        </div>
        <div className="w-40 h-20">
          <ResponsiveContainer>
            <LineChart data={sample}>
              <Line type="monotone" dataKey="v" stroke="#FFB07C" strokeWidth={2} dot={false} />
              <Tooltip />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
