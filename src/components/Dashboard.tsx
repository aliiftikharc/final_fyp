import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, Legend } from 'recharts';
import { TrendingUp, Users, Menu, LogOut, Shield, Package, AlertTriangle, BarChart3, Lock, CheckSquare, ClipboardList, Activity } from 'lucide-react';
import { Footer } from './Footer';
import InventoryStatus from './reports/InventoryStatus';
import RevenuePrediction from './reports/RevenuePrediction';
import TopProducts from './reports/TopProducts';
import { useAuth } from '../contexts/AuthContext';
// import logo from '';

const revenueData = [
  { month: 'Jan', value: 10, expenses: 7, profit: 3 },
  { month: 'Feb', value: 15, expenses: 9, profit: 6 },
  { month: 'Mar', value: 27, expenses: 15, profit: 12 },
  { month: 'Apr', value: 32, expenses: 18, profit: 14 },
  { month: 'May', value: 40, expenses: 22, profit: 18 },
  { month: 'Jun', value: 45, expenses: 25, profit: 20 },
];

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

const customerData = [
  { month: 'Jan', value: 52, churn: 5 },
  { month: 'Feb', value: 65, churn: 7 },
  { month: 'Mar', value: 72, churn: 6 },
  { month: 'Apr', value: 94, churn: 8 },
  { month: 'May', value: 120, churn: 10 },
  { month: 'Jun', value: 138, churn: 9 },
];

const salesByCategory = [
  { category: 'Electronics', value: 45000 },
  { category: 'Clothing', value: 32000 },
  { category: 'Food & Beverage', value: 28000 },
  { category: 'Home & Garden', value: 22000 },
  { category: 'Sports', value: 18000 },
  { category: 'Books', value: 14000 },
];

const expenseData = [
  { name: 'Salaries', value: 40000, color: '#a855f7' },
  { name: 'Marketing', value: 20000, color: '#c084fc' },
  { name: 'Rent', value: 15000, color: '#d8b4fe' },
  { name: 'Utilities', value: 10000, color: '#e9d5ff' },
  { name: 'Misc', value: 10000, color: '#f3e8ff' },
];

const kpiMetrics = [
  { label: 'Sales Target Achieved', value: 90 },
  { label: 'Customer Satisfaction', value: 85 },
  { label: 'Employee Productivity', value: 80 },
  { label: 'Operational Efficiency', value: 75 },
];

// --- New mock data for requested widgets ---
const salesSummarySpark = [
  { period: 'T-6', value: 120 },
  { period: 'T-5', value: 140 },
  { period: 'T-4', value: 130 },
  { period: 'T-3', value: 160 },
  { period: 'T-2', value: 150 },
  { period: 'T-1', value: 170 },
  { period: 'T', value: 180 },
];

const topProducts = [
  { id: 'P-001', name: 'Wireless Headphones', units: 420, revenue: 63000, img: '/assets/headphones.jpg' },
  { id: 'P-002', name: 'Running Shoes', units: 380, revenue: 45600, img: '/assets/shoes.jpg' },
  { id: 'P-003', name: 'Coffee Maker', units: 210, revenue: 25200, img: '/assets/coffee.jpg' },
];

const inventoryData = [
  { sku: 'P-001', name: 'Wireless Headphones', stock: 24, reorderPoint: 30 },
  { sku: 'P-002', name: 'Running Shoes', stock: 120, reorderPoint: 40 },
  { sku: 'P-003', name: 'Coffee Maker', stock: 8, reorderPoint: 20 },
  { sku: 'P-004', name: 'Water Bottle', stock: 250, reorderPoint: 50 },
];

const marginsData = [
  { key: 'Electronics', margin: 38 },
  { key: 'Clothing', margin: 28 },
  { key: 'Home', margin: 32 },
  { key: 'Sports', margin: 25 },
];

const forecastVsActual = [
  { month: 'Jan', actual: 100, forecast: 95 },
  { month: 'Feb', actual: 120, forecast: 110 },
  { month: 'Mar', actual: 140, forecast: 150 },
  { month: 'Apr', actual: 160, forecast: 155 },
  { month: 'May', actual: 180, forecast: 170 },
  { month: 'Jun', actual: 200, forecast: 195 },
];

// Manager-only: suggested actions from inventory (no $)
const managerSuggestedActions = inventoryData
  .filter((i) => i.stock < i.reorderPoint)
  .map((i) => ({ sku: i.sku, label: `Reorder ${i.name}`, urgency: 'high' as const }));

const managerTasks = [
  { id: '1', title: 'Confirm stock count for Running Shoes', due: 'Today', done: false },
  { id: '2', title: 'Review reorder list with warehouse', due: 'This week', done: false },
  { id: '3', title: 'Check shelf availability – Electronics', due: 'Tomorrow', done: true },
];

const managerActivity = [
  { id: '1', text: 'Low stock alert: Coffee Maker (below reorder point)', time: '2h ago', type: 'alert' },
  { id: '2', text: 'Stock count completed: Running Shoes', time: '5h ago', type: 'done' },
  { id: '3', text: 'Reorder suggested: Wireless Headphones', time: '1d ago', type: 'suggestion' },
];

type TabId = 'dashboard' | 'inventory' | 'revenue' | 'top-products';

export function Dashboard() {
  const navigate = useNavigate();
  const { user, isOwner, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');

  // Manager: only Dashboard (simplified), Inventory, Top Products. Owner: all tabs including Revenue.
  const tabs: { id: TabId; label: string }[] = isOwner
    ? [
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'inventory', label: 'Inventory Status' },
        { id: 'revenue', label: 'Revenue Prediction' },
        { id: 'top-products', label: 'Top Products' },
      ]
    : [
        { id: 'dashboard', label: 'Overview' },
        { id: 'inventory', label: 'Inventory Status' },
        { id: 'top-products', label: 'Top Products' },
      ];

  // If manager and current tab is revenue (e.g. after role change), switch to dashboard
  useEffect(() => {
    if (!isOwner && activeTab === 'revenue') {
      setActiveTab('dashboard');
    }
  }, [isOwner, activeTab]);

  return (
    <div className="min-h-screen bg-black">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Header */}
      <header className="relative z-10 bg-gradient-to-r from-purple-900/30 to-violet-900/30 backdrop-blur-sm border-b border-purple-500/20 px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={'/logo.png'} alt="BizSense AI" className="h-10" />
            {user && (
              <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-white ${isOwner ? 'bg-amber-500/60 border border-amber-400/50' : 'bg-sky-500/60 border border-sky-400/50'}`}>
                <Shield className="w-3.5 h-3.5 text-white" />
                {isOwner ? 'Owner' : 'Manager'}
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/')} className="text-white/80 hover:text-white transition-colors">
              Home
            </button>
            {tabs.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`text-white/80 hover:text-white transition-colors ${activeTab === id ? 'underline decoration-2 underline-offset-4' : ''}`}
              >
                {label}
              </button>
            ))}
            <button onClick={() => navigate('/prompt')} className="text-white/80 hover:text-white transition-colors">
              AI Chat
            </button>
            {isOwner && (
              <button onClick={() => navigate('/team')} className="text-white/80 hover:text-white transition-colors">
                Team
              </button>
            )}
            <button
              onClick={() => { logout(); navigate('/login'); }}
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              title="Log out"
            >
              <LogOut className="w-5 h-5" />
            </button>
            <Menu className="w-6 h-6 text-white cursor-pointer" />
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="relative z-10 p-8">
        <h1 className="text-white text-3xl mb-8">
          {isOwner ? 'Business Performance Overview' : 'Manager Dashboard'}
        </h1>

        {activeTab === 'dashboard' ? (
          isOwner ? (
            /* ——— Owner: full dashboard ——— */
            <>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="lg:col-span-2 bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
                  <h2 className="text-white text-xl mb-4">Revenue Growth (2025)</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.1)" />
                      <XAxis dataKey="month" stroke="#fff" />
                      <YAxis stroke="#fff" tickFormatter={(value) => `${value}M`} />
                      <Tooltip
                        contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '8px' }}
                        labelStyle={{ color: '#fff' }}
                      />
                      <Line type="monotone" dataKey="value" stroke="#a855f7" strokeWidth={3} dot={{ fill: '#a855f7', r: 6 }} />
                      <Line type="monotone" dataKey="expenses" stroke="#c084fc" strokeWidth={3} dot={{ fill: '#c084fc', r: 6 }} />
                      <Line type="monotone" dataKey="profit" stroke="#d8b4fe" strokeWidth={3} dot={{ fill: '#d8b4fe', r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="bg-gradient-to-br from-purple-600/30 to-violet-600/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 flex flex-col justify-center">
                  <div className="text-white/70 mb-2">Total Revenue</div>
                  <div className="text-white text-4xl mb-2">$169,000</div>
                  <div className="flex items-center gap-2 text-green-400">
                    <TrendingUp className="w-5 h-5" />
                    <span>+59%</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 mb-6">
                <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
                  <h2 className="text-white text-xl mb-4">Monthly Expense Breakdown</h2>
                  <div className="flex items-center justify-between">
                    <ResponsiveContainer width="50%" height={250}>
                      <PieChart>
                        <Pie data={expenseData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value">
                          {expenseData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '8px' }}
                          formatter={(value) => `${((value as number) / 1000).toFixed(0)}K`}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-3">
                      {expenseData.map((item, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded" style={{ backgroundColor: item.color }} />
                          <div className="text-white/80">
                            {item.name}: <span className="text-white">{item.value / 1000}K</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 mb-8">
                <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
                  <h2 className="text-white text-lg mb-2">Sales Summary (Today / MTD / YTD)</h2>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-white text-2xl">$12,340</div>
                      <div className="text-white/70 text-sm">MTD: $84,200 • YTD: $412,800</div>
                    </div>
                    <div className="text-green-400 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      <div>+8.4% vs prev. period</div>
                    </div>
                  </div>
                  <div style={{ width: '100%', height: 64 }}>
                    <ResponsiveContainer width="100%" height={64}>
                      <LineChart data={salesSummarySpark} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                        <Line type="monotone" dataKey="value" stroke="#a855f7" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 grid grid-cols-2 gap-4">
                  {kpiMetrics.map((metric, index) => (
                    <div key={index} className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
                      <div className="text-white/70 mb-2">{metric.label}</div>
                      <div className="text-white text-3xl">{metric.value}</div>
                      <div className="w-full bg-white/10 rounded-full h-2 mt-3">
                        <div className="bg-gradient-to-r from-purple-500 to-violet-500 h-2 rounded-full" style={{ width: `${metric.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bg-gradient-to-br from-purple-600/30 to-violet-600/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 flex flex-col items-center justify-center">
                  <div className="text-white/70 mb-4">Business Performance</div>
                  <div className="relative w-40 h-40">
                    <svg className="transform -rotate-90 w-40 h-40">
                      <circle cx="80" cy="80" r="70" stroke="rgba(255,255,255,0.1)" strokeWidth="12" fill="none" />
                      <circle cx="80" cy="80" r="70" stroke="url(#gradient)" strokeWidth="12" fill="none" strokeDasharray={`${72 * 4.4} ${100 * 4.4}`} strokeLinecap="round" />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#a855f7" />
                          <stop offset="100%" stopColor="#6366f1" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-white text-3xl">72%</span>
                    </div>
                  </div>
                  <div className="text-white/60 text-center mt-4">Improved than last 6 months.</div>
                </div>
              </div>
            </>
          ) : (
            /* ——— Manager: limited overview (no financials) ——— */
            <>
              <div className="mb-6 flex items-center gap-3 rounded-xl bg-sky-500/10 border border-sky-500/30 px-4 py-3 text-sm">
                <Lock className="w-5 h-5 shrink-0 text-white" />
                <span className="text-white">
                You have limited access. Financial data and revenue reports are available to account owners only.
                </span>
              </div>

              {/* Today's summary */}
              <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/5 border border-purple-500/20 rounded-xl px-4 py-3">
                  <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Items to reorder</p>
                  <p className="text-white text-xl font-medium">{inventoryData.filter((i) => i.stock < i.reorderPoint).length}</p>
                </div>
                <div className="bg-white/5 border border-purple-500/20 rounded-xl px-4 py-3">
                  <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Top products</p>
                  <p className="text-white text-xl font-medium">{topProducts.length}</p>
                </div>
                <div className="bg-white/5 border border-purple-500/20 rounded-xl px-4 py-3">
                  <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Open tasks</p>
                  <p className="text-white text-xl font-medium">{managerTasks.filter((t) => !t.done).length}</p>
                </div>
                <div className="bg-white/5 border border-purple-500/20 rounded-xl px-4 py-3">
                  <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Alerts today</p>
                  <p className="text-white text-xl font-medium">{managerActivity.filter((a) => a.type === 'alert').length}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                <button
                  onClick={() => setActiveTab('inventory')}
                  className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 text-left hover:bg-white/10 hover:border-purple-500/40 transition-colors group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-amber-500/50 text-white">
                      <AlertTriangle className="w-5 h-5" strokeWidth={2.5} />
                    </div>
                    <h2 className="text-white text-lg">Inventory Alerts</h2>
                  </div>
                  <p className="text-white text-sm mb-2">
                    {inventoryData.filter((i) => i.stock < i.reorderPoint).length} product(s) below reorder point
                  </p>
                  <span className="text-sky-300 text-sm group-hover:underline">View inventory →</span>
                </button>

                <button
                  onClick={() => setActiveTab('top-products')}
                  className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 text-left hover:bg-white/10 hover:border-purple-500/40 transition-colors group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-purple-500/30 text-purple-300">
                      <BarChart3 className="w-5 h-5" />
                    </div>
                    <h2 className="text-white text-lg">Top Products</h2>
                  </div>
                  <p className="text-white text-sm mb-2">View best-selling items by units sold</p>
                  <span className="text-sky-300 text-sm group-hover:underline">View top products →</span>
                </button>

                <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-sky-500/30 text-white">
                      <Package className="w-5 h-5" />
                    </div>
                    <h2 className="text-white text-lg">Operations</h2>
                  </div>
                  <p className="text-white text-sm">Use Inventory and Top Products tabs to manage day-to-day operations. Use AI Chat for questions.</p>
                </div>
              </div>

              {/* Suggested actions + My tasks */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <ClipboardList className="w-5 h-5 text-white shrink-0" />
                    <h2 className="text-white text-lg font-medium">Suggested actions</h2>
                  </div>
                  {managerSuggestedActions.length > 0 ? (
                    <ul className="space-y-3">
                      {managerSuggestedActions.map((a) => (
                        <li key={a.sku} className="flex items-center gap-3 py-2 border-b border-white/10 last:border-0">
                          <span className={`shrink-0 w-2.5 h-2.5 rounded-full mt-0.5 ${a.urgency === 'high' ? 'bg-amber-400' : 'bg-white/50'}`} />
                          <span className="text-white text-sm flex-1 min-w-0">{a.label}</span>
                          <button type="button" onClick={() => setActiveTab('inventory')} className="shrink-0 text-sky-300 hover:text-white text-sm font-medium transition-colors">
                            View
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-white text-sm py-2">No reorder suggestions. All stock levels are healthy.</p>
                  )}
                </div>

                <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckSquare className="w-5 h-5 text-white shrink-0" />
                    <h2 className="text-white text-lg font-medium">My tasks</h2>
                  </div>
                  <ul className="space-y-0">
                    {managerTasks.map((t) => (
                      <li key={t.id} className="flex items-start gap-3 py-3 border-b border-white/10 last:border-0">
                        <span className={`shrink-0 w-5 h-5 mt-0.5 rounded border flex items-center justify-center text-sm font-medium ${t.done ? 'bg-green-500/30 border-green-500/50 text-green-300' : 'border-white/50 text-white'}`}>
                          {t.done ? '✓' : ''}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className={`text-white text-sm ${t.done ? 'line-through opacity-70' : ''}`}>{t.title}</p>
                          <p className="text-white/80 text-xs mt-0.5">{t.due}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Activity feed */}
              <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <Activity className="w-5 h-5 text-white shrink-0" />
                  <h2 className="text-white text-lg font-medium">Recent activity</h2>
                </div>
                <ul className="space-y-0">
                  {managerActivity.map((a) => (
                    <li key={a.id} className="flex items-start gap-3 py-3 border-b border-white/10 last:border-0">
                      <span className={`shrink-0 w-2.5 h-2.5 mt-1.5 rounded-full ${a.type === 'alert' ? 'bg-amber-400' : a.type === 'done' ? 'bg-green-400' : 'bg-sky-400'}`} />
                      <div className="min-w-0 flex-1">
                        <p className="text-white text-sm">{a.text}</p>
                        <p className="text-white/80 text-xs mt-0.5">{a.time}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
                <h2 className="text-white text-lg font-medium mb-3">Your access</h2>
                <ul className="text-white text-sm space-y-2 list-disc list-inside pl-2">
                  <li>View inventory status and reorder alerts</li>
                  <li>View top products by units and performance</li>
                  <li>Use AI Chat for operational questions</li>
                  <li>No access to revenue, expenses, or financial forecasts</li>
                  <li>No access to Team or owner-only settings</li>
                </ul>
              </div>
            </>
          )
        ) : activeTab === 'inventory' ? (
          <div className="mb-6">
            <InventoryStatus />
          </div>
        ) : activeTab === 'revenue' ? (
          <div className="mb-6">
            <RevenuePrediction />
          </div>
        ) : (
          <div className="mb-6">
            <TopProducts />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}