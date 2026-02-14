import React, { useState, useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from 'recharts';

// 50 product names for variety
const productNames = [
  'Wireless Headphones', 'Running Shoes', 'Coffee Maker', 'Bluetooth Speaker', 'Desk Lamp',
  'USB-C Hub', 'Mechanical Keyboard', 'Wireless Mouse', 'Monitor Stand', 'Laptop Sleeve',
  'Phone Holder', 'Screen Cleaner Kit', 'Cable Organizer', 'Power Bank', 'Earbuds',
  'Webcam Cover', 'Desk Mat', 'Sticky Notes Pack', 'Pen Set', 'Notebook A5',
  'Stapler', 'Scissors', 'Tape Dispenser', 'File Folders', 'Whiteboard Markers',
  'Highlighters', 'Paper Clips', 'Binder Clips', 'Envelopes', 'Shipping Box S',
  'Shipping Box M', 'Shipping Box L', 'Bubble Wrap', 'Packing Tape', 'Label Printer',
  'Hand Sanitizer', 'Tissue Box', 'Trash Bags', 'Cleaning Wipes', 'First Aid Kit',
  'Safety Gloves', 'Face Masks', 'Refill Cartridge', 'Ink Cartridge', 'Toner Cartridge',
  'A4 Paper Ream', 'Notebook Bulk', 'Envelope Box', 'Stamp Roll', 'Water Bottle',
];

// Deterministic 50 products with units and revenue (sorted by revenue desc for chart)
const topProductsFull = productNames
  .map((name, i) => {
    const units = 80 + (i * 17) % 450 + (i % 3) * 50;
    const price = 25 + (i % 9) * 12;
    return {
      id: `P-${String(i + 1).padStart(3, '0')}`,
      name: productNames[i],
      units,
      revenue: units * price,
      rank: i + 1,
    };
  })
  .sort((a, b) => b.revenue - a.revenue)
  .map((p, i) => ({ ...p, rank: i + 1 }));

const TOP_OPTIONS = [5, 10, 15] as const;

export default function TopProducts() {
  const [topN, setTopN] = useState<typeof TOP_OPTIONS[number]>(15);

  const chartData = useMemo(
    () =>
      topProductsFull.slice(0, topN).map((p) => ({
        ...p,
        shortName: p.name.length > 18 ? p.name.slice(0, 16) + '…' : p.name,
      })),
    [topN]
  );

  const chartHeight = Math.min(420, Math.max(220, chartData.length * 26 + 40));

  return (
    <div className="space-y-6">
      {/* Products by Revenue - Bar chart with filter */}
      <div className="p-6 bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <h2 className="text-white text-xl font-medium">Products by Revenue</h2>
          <div className="flex items-center gap-2">
            <span className="text-white/70 text-sm">Show:</span>
            {TOP_OPTIONS.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setTopN(n)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  topN === n
                    ? 'bg-purple-500/50 text-white border border-purple-500/60'
                    : 'bg-white/10 text-white/80 border border-white/20 hover:bg-white/15 hover:text-white'
                }`}
              >
                Top {n}
              </button>
            ))}
          </div>
        </div>
        <p className="text-white/70 text-sm mb-4">Bar chart of highest-revenue items</p>
        <div className="w-full" style={{ height: chartHeight }}>
          <ResponsiveContainer width="100%" height={chartHeight}>
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 8, right: 24, left: 100, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.12)" horizontal={true} vertical={false} />
              <XAxis type="number" stroke="#94a3b8" tick={{ fill: '#e2e8f0', fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <YAxis
                type="category"
                dataKey="shortName"
                stroke="#94a3b8"
                tick={{ fill: '#e2e8f0', fontSize: 11 }}
                width={96}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{ backgroundColor: 'rgba(15,15,20,0.95)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '8px' }}
                labelStyle={{ color: '#e2e8f0' }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                labelFormatter={(label, payload) => payload[0]?.payload?.name ?? label}
              />
              <Bar dataKey="revenue" radius={[0, 4, 4, 0]} barSize={chartData.length <= 5 ? 22 : 18} minPointSize={4}>
                {chartData.map((_, idx) => (
                  <Cell key={idx} fill={idx < 3 ? '#a855f7' : idx < 8 ? '#c084fc' : '#e9d5ff'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sales by Category - keep 6 categories, clean chart */}
      <div className="p-6 bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl">
        <h2 className="text-white text-xl font-medium mb-4">Sales by Category</h2>
        <div className="w-full h-[280px]">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart
              data={[
                { category: 'Electronics', value: 45000 },
                { category: 'Clothing', value: 32000 },
                { category: 'Food & Beverage', value: 28000 },
                { category: 'Home & Garden', value: 22000 },
                { category: 'Sports', value: 18000 },
                { category: 'Books', value: 14000 },
              ]}
              margin={{ top: 12, right: 12, left: 12, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.1)" />
              <XAxis dataKey="category" stroke="#94a3b8" tick={{ fill: '#e2e8f0', fontSize: 11 }} />
              <YAxis stroke="#94a3b8" tick={{ fill: '#e2e8f0', fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ backgroundColor: 'rgba(15,15,20,0.95)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '8px' }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, 'Sales']}
              />
              <Bar dataKey="value" fill="#a855f7" radius={[6, 6, 0, 0]} barSize={36} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* All 50 products - scrollable table */}
      <div className="p-6 bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl">
        <div className="mb-2">
          <h2 className="text-white text-xl font-semibold">All Products ({topProductsFull.length})</h2>
          <p className="text-white text-sm mt-0.5">Ranked by revenue</p>
        </div>
        <div className="overflow-x-auto overflow-y-auto max-h-[480px] border border-white/10 rounded-xl" style={{ scrollbarGutter: 'stable' }}>
          <table className="w-full text-sm border-collapse" style={{ tableLayout: 'fixed' }}>
            <colgroup>
              <col style={{ width: '10%' }} />
              <col style={{ width: '50%' }} />
              <col style={{ width: '15%' }} />
              <col style={{ width: '25%' }} />
            </colgroup>
            <thead className="sticky top-0 bg-black/90 backdrop-blur-sm z-10 border-b border-white/20">
              <tr>
                <th style={{ textAlign: 'left' }} className="text-white font-medium py-2.5 px-4 align-middle w-[10%]">Rank</th>
                <th style={{ textAlign: 'left' }} className="text-white font-medium py-2.5 px-4 align-middle w-[50%]">Product</th>
                <th style={{ textAlign: 'right' }} className="text-white font-medium py-2.5 px-4 align-middle w-[15%]">Units</th>
                <th style={{ textAlign: 'right' }} className="text-white font-medium py-2.5 px-4 align-middle w-[25%]">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topProductsFull.map((row) => (
                <tr key={row.id} className="border-b border-white/10 hover:bg-white/5">
                  <td style={{ textAlign: 'left' }} className="py-2.5 px-4 align-middle text-white font-medium">#{row.rank}</td>
                  <td style={{ textAlign: 'left' }} className="py-2.5 px-4 align-middle text-white">{row.name}</td>
                  <td style={{ textAlign: 'right' }} className="py-2.5 px-4 align-middle text-white">{row.units.toLocaleString()}</td>
                  <td style={{ textAlign: 'right' }} className="py-2.5 px-4 align-middle text-white">${row.revenue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
