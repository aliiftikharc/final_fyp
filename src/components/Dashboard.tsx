import { useNavigate } from 'react-router-dom';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, Legend } from 'recharts';
import { TrendingUp, Users, Menu, TrendingDown, DollarSign, ShoppingCart } from 'lucide-react';
import { Footer } from './Footer';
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

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Header */}
      <header className="relative z-10 bg-gradient-to-r from-purple-900/30 to-violet-900/30 backdrop-blur-sm border-b border-purple-500/20 px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={'../../public/logo.png'} alt="BizSense AI" className="h-10" />
          </div>
          
          <div className="flex items-center gap-6">
            <button onClick={() => navigate('/')} className="text-white/80 hover:text-white transition-colors">
              Home
            </button>
            <button onClick={() => navigate('/prompt')} className="text-white/80 hover:text-white transition-colors">
              AI Chat
            </button>
            <button onClick={() => navigate('/team')} className="text-white/80 hover:text-white transition-colors">
              Team
            </button>
            <Menu className="w-6 h-6 text-white cursor-pointer" />
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="relative z-10 p-8">
        <h1 className="text-white text-3xl mb-8">Business Performance Overview</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Revenue Growth Chart */}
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
          
          {/* Total Revenue Card */}
          <div className="bg-gradient-to-br from-purple-600/30 to-violet-600/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 flex flex-col justify-center">
            <div className="text-white/70 mb-2">Total Revenue</div>
            <div className="text-white text-4xl mb-2">$169,000</div>
            <div className="flex items-center gap-2 text-green-400">
              <TrendingUp className="w-5 h-5" />
              <span>+59%</span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* New Customer Acquisition */}
          <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
            <h2 className="text-white text-xl mb-4">New Customer Acquisition</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={customerData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.1)" />
                <XAxis dataKey="month" stroke="#fff" />
                <YAxis stroke="#fff" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Bar dataKey="value" fill="#a855f7" radius={[8, 8, 0, 0]} />
                <Bar dataKey="churn" fill="#c084fc" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          {/* Monthly Expense Breakdown */}
          <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
            <h2 className="text-white text-xl mb-4">Monthly Expense Breakdown</h2>
            <div className="flex items-center justify-between">
              <ResponsiveContainer width="50%" height={250}>
                <PieChart>
                  <Pie
                    data={expenseData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {expenseData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '8px' }}
                    formatter={(value) => `${(value as number / 1000).toFixed(0)}K`}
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
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* KPI Metrics Cards */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {kpiMetrics.map((metric, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
                <div className="text-white/70 mb-2">{metric.label}</div>
                <div className="text-white text-3xl">{metric.value}</div>
                <div className="w-full bg-white/10 rounded-full h-2 mt-3">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-violet-500 h-2 rounded-full" 
                    style={{ width: `${metric.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          
          {/* Business Performance Gauge */}
          <div className="bg-gradient-to-br from-purple-600/30 to-violet-600/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 flex flex-col items-center justify-center">
            <div className="text-white/70 mb-4">Business Performance</div>
            <div className="relative w-40 h-40">
              <svg className="transform -rotate-90 w-40 h-40">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="url(#gradient)"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${72 * 4.4} ${100 * 4.4}`}
                  strokeLinecap="round"
                />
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
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Revenue Prediction Chart */}
          <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
            <h2 className="text-white text-xl mb-4">Revenue Prediction (2025)</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={predictionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.1)" />
                <XAxis dataKey="month" stroke="#fff" />
                <YAxis stroke="#fff" tickFormatter={(value) => `${value}M`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Legend />
                <Area type="monotone" dataKey="actual" stroke="#a855f7" fill="#a855f7" />
                <Area type="monotone" dataKey="predicted" stroke="#c084fc" fill="#c084fc" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          {/* Sales by Category */}
          <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
            <h2 className="text-white text-xl mb-4">Sales by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesByCategory}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.1)" />
                <XAxis dataKey="category" stroke="#fff" />
                <YAxis stroke="#fff" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Bar dataKey="value" fill="#a855f7" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}