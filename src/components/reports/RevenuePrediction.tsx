import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const predictionData = [
  { month: 'Jan', actual: 10 },
  { month: 'Feb', actual: 15 },
  { month: 'Mar', actual: 27 },
  { month: 'Apr', actual: 32 },
  { month: 'May', actual: 40 },
  { month: 'Jun', actual: 45 },
  { month: 'Jul', predicted: 52 },
  { month: 'Aug', predicted: 58 },
  { month: 'Sep', predicted: 63 },
  { month: 'Oct', predicted: 69 },
  { month: 'Nov', predicted: 75 },
  { month: 'Dec', predicted: 82 },
];

export default function RevenuePrediction() {
  return (
    <div className="p-6 bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl">
      <h2 className="text-white text-xl mb-4">Revenue Prediction (2025)</h2>
      <div style={{ width: '100%', height: 320 }}>
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={predictionData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.1)" />
            <XAxis dataKey="month" stroke="#fff" />
            <YAxis stroke="#fff" tickFormatter={(value) => `${value}M`} />
            <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '8px' }} />
            <Legend />
            <Area type="monotone" dataKey="actual" stroke="#a855f7" fill="#a855f7" />
            <Area type="monotone" dataKey="predicted" stroke="#c084fc" fill="#c084fc" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
