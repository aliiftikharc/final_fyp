import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, Menu, TrendingDown, Plus, MessageSquare } from 'lucide-react';
import { Footer } from './Footer';
// import logo from 'figma:asset/e8b0dcc5cf8e35bd8ca0c94d147ba0100505f44a.png';

export function PromptPage() {
  const navigate = useNavigate();
  const [input, setInput] = useState('');

  return (
    <div className="min-h-screen bg-black">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Header */}
      <header className="relative z-10 bg-gradient-to-r from-purple-900/30 to-violet-900/30 backdrop-blur-sm border-b border-purple-500/20 px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={'/logo.png'} alt="BizSense AI" className="h-10" />
          </div>
          
          <div className="flex items-center gap-6">
            <button onClick={() => navigate('/')} className="text-white/80 hover:text-white transition-colors">
              Home
            </button>
            <button onClick={() => navigate('/dashboard')} className="text-white/80 hover:text-white transition-colors">
              Dashboard
            </button>
            <button onClick={() => navigate('/team')} className="text-white/80 hover:text-white transition-colors">
              Team
            </button>
            <Menu className="w-6 h-6 text-white cursor-pointer" />
          </div>
        </div>
      </header>
      
      <main className="relative z-10 flex h-[calc(100vh-80px)]">
        <aside className="w-80 shrink-0 border-r border-purple-500/20 bg-black/40 backdrop-blur-sm flex flex-col">
          <div className="p-4 border-b border-purple-500/20">
            <p className="text-white text-xs font-medium uppercase tracking-wider mb-3">Chat history</p>
            <button
              onClick={() => navigate('/prompt')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-purple-500/20 border border-purple-500/30 text-white text-sm font-medium hover:bg-purple-500/30 hover:border-purple-500/50 transition-colors"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>New Chat</span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto py-3 px-3 min-h-0">
            <ul className="space-y-1">
              {[
                'Q3 Revenue Summary',
                'Marketing ROI by Channel',
                'Customer Churn Drivers',
                'Weekly Sales Snapshot',
                'Top 10 Products',
                'Regional Performance',
                'Forecast: Aug 2025',
                'Inventory Turnover',
              ].map((title, i) => (
                <li key={i}>
                  <button
                    type="button"
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-white hover:bg-white/10 transition-colors group"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0 text-white" />
                    <span className="truncate text-sm">{title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto px-8 py-12">
            <h1 className="text-white text-4xl text-center mb-12">
              What idea drives you here today?
            </h1>
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex justify-end">
                <div className="bg-gradient-to-r from-purple-600/40 to-violet-600/40 backdrop-blur-sm border border-purple-500/30 rounded-2xl rounded-tr-none px-6 py-4 max-w-2xl">
                  <p className="text-white">
                    Show me the total sales for July 2025 compared to June.
                  </p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-2xl rounded-tl-none px-6 py-6 max-w-2xl">
                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div className="bg-white/5 rounded-xl p-4">
                      <div className="text-white/60 mb-1">July Sales</div>
                      <div className="text-white text-2xl">1,245,000 PKR</div>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4">
                      <div className="text-white/60 mb-1">June Sales</div>
                      <div className="text-white text-2xl">1,380,000 PKR</div>
                    </div>
                  </div>
                  <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-4">
                    <div className="flex items-center gap-2 text-red-400 mb-2">
                      <TrendingDown className="w-5 h-5" />
                      <span>Change: -9.8%</span>
                    </div>
                  </div>
                  <div className="text-white/80 mb-4">
                    <p className="mb-3">
                      <span className="text-purple-400">Insight:</span> Sales have decreased by 9.8% from June to July 2025. This represents a decline of 135,000 PKR.
                    </p>
                    <p>
                      <span className="text-purple-400">Suggestion:</span> Consider analyzing the factors that may have contributed to this decline, such as seasonal trends, marketing effectiveness, or competitive activities. You may want to review your sales strategy and customer engagement initiatives for August.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-purple-500/20 bg-black/50 backdrop-blur-sm px-8 py-6">
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything about your data…"
                  className="w-full px-6 py-4 bg-white/5 border border-purple-500/30 rounded-full text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 pr-14"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-to-r from-purple-600 to-violet-600 rounded-full flex items-center justify-center hover:from-purple-500 hover:to-violet-500 transition-all">
                  <Send className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}