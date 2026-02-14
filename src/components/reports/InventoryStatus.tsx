import React from 'react';

// Generate 50 inventory items with varied stock levels
const productNames = [
  'Wireless Headphones', 'Running Shoes', 'Coffee Maker', 'Water Bottle', 'Bluetooth Speaker',
  'Desk Lamp', 'USB-C Hub', 'Mechanical Keyboard', 'Wireless Mouse', 'Monitor Stand',
  'Laptop Sleeve', 'Phone Holder', 'Screen Cleaner Kit', 'Cable Organizer', 'Power Bank',
  'Earbuds', 'Webcam Cover', 'Desk Mat', 'Sticky Notes Pack', 'Pen Set',
  'Notebook A5', 'Stapler', 'Scissors', 'Tape Dispenser', 'File Folders',
  'Whiteboard Markers', 'Highlighters', 'Paper Clips', 'Binder Clips', 'Envelopes',
  'Shipping Box S', 'Shipping Box M', 'Shipping Box L', 'Bubble Wrap', 'Packing Tape',
  'Label Printer', 'Hand Sanitizer', 'Tissue Box', 'Trash Bags', 'Cleaning Wipes',
  'First Aid Kit', 'Safety Gloves', 'Face Masks', 'Refill Cartridge', 'Ink Cartridge',
  'Toner Cartridge', 'A4 Paper Ream', 'Notebook Bulk', 'Envelope Box', 'Stamp Roll',
];

// Deterministic varied values (seed-like from index)
const inventoryData = productNames.map((name, i) => {
  const reorderPoint = 20 + (i % 7) * 10 + (i % 3) * 5;
  const aboveReorder = i % 5 !== 2 && i % 5 !== 3;
  const stock = aboveReorder ? reorderPoint + 30 + (i * 3) % 120 : Math.max(0, reorderPoint - 5 - (i % 4) * 2);
  return {
    sku: `P-${String(i + 1).padStart(3, '0')}`,
    name: productNames[i],
    stock: Math.max(0, stock),
    reorderPoint,
  };
});

export default function InventoryStatus() {
  return (
    <div className="p-6 bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl">
      <div className="mb-2">
        <h2 className="text-white text-xl font-semibold">Inventory Status</h2>
        <p className="text-white text-sm mt-0.5">{inventoryData.length} items</p>
      </div>
      <div className="overflow-x-auto overflow-y-auto max-h-[520px] border border-white/10 rounded-xl" style={{ scrollbarGutter: 'stable' }}>
        <table className="w-full text-sm border-collapse" style={{ tableLayout: 'fixed' }}>
          <colgroup>
            <col style={{ width: '12%' }} />
            <col style={{ width: '42%' }} />
            <col style={{ width: '12%' }} />
            <col style={{ width: '14%' }} />
            <col style={{ width: '20%' }} />
          </colgroup>
          <thead className="sticky top-0 bg-black/90 backdrop-blur-sm z-10 border-b border-white/20">
            <tr>
              <th style={{ textAlign: 'left' }} className="text-white font-medium py-2.5 px-4 align-middle w-[12%]">SKU</th>
              <th style={{ textAlign: 'left' }} className="text-white font-medium py-2.5 px-4 align-middle w-[42%]">Product</th>
              <th style={{ textAlign: 'right' }} className="text-white font-medium py-2.5 px-4 align-middle w-[12%]">Stock</th>
              <th style={{ textAlign: 'right' }} className="text-white font-medium py-2.5 px-4 align-middle w-[14%]">Reorder at</th>
              <th style={{ textAlign: 'center' }} className="text-white font-medium py-2.5 px-4 align-middle w-[20%]">Status</th>
            </tr>
          </thead>
          <tbody>
            {inventoryData.map((row) => {
              const isLow = row.stock <= row.reorderPoint;
              return (
                <tr key={row.sku} className="border-b border-white/10 hover:bg-white/5">
                  <td style={{ textAlign: 'left' }} className="py-2.5 px-4 align-middle text-white font-mono">{row.sku}</td>
                  <td style={{ textAlign: 'left' }} className="py-2.5 px-4 align-middle text-white">{row.name}</td>
                  <td style={{ textAlign: 'right' }} className="py-2.5 px-4 align-middle text-white">{row.stock}</td>
                  <td style={{ textAlign: 'right' }} className="py-2.5 px-4 align-middle text-white/80">{row.reorderPoint}</td>
                  <td style={{ textAlign: 'center' }} className="py-2.5 px-4 align-middle">
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium text-white ${isLow ? 'bg-rose-500/60' : 'bg-emerald-500/50'}`}>
                      {isLow ? 'Low' : 'OK'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
