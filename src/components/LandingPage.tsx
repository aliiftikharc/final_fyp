import { useNavigate } from 'react-router-dom';
import { Globe } from 'lucide-react';
import { Footer } from './Footer';
// import logo from 'figma:asset/e8b0dcc5cf8e35bd8ca0c94d147ba0100505f44a.png';

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(135deg, #1a1037 0%, #0b0919 60%, #05040c 100%), radial-gradient(800px circle at 15% 25%, rgba(139,92,246,0.40), transparent 65%), radial-gradient(700px circle at 80% 75%, rgba(124,58,237,0.35), transparent 65%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(168,85,247,0.2) 0px, rgba(168,85,247,0.2) 2px, transparent 2px, transparent 46px), repeating-linear-gradient(90deg, rgba(168,85,247,0.12) 0px, rgba(168,85,247,0.12) 2px, transparent 2px, transparent 46px), repeating-linear-gradient(45deg, rgba(139,92,246,0.08) 0px, rgba(139,92,246,0.08) 1px, transparent 1px, transparent 32px)',
        }}
      />
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[150px]" />
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-violet-600/20 rounded-full blur-[100px]" />
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="flex justify-between items-center px-12 py-6">
          <div className="flex items-center gap-3">
            <img src={'../../public/logo.png'} alt="BizSense AI" className="h-10" />
          </div>
          
          <button className="flex items-center gap-2 px-4 py-2 text-white/80 hover:text-white transition-colors">
            <Globe className="w-4 h-4" />
            <span>English</span>
          </button>
        </header>
        
        {/* Main Content */}
        <main className="flex flex-col items-center justify-center px-4" style={{ minHeight: 'calc(100vh - 100px)' }}>
          <h1 className="text-6xl text-white text-center max-w-4xl mb-12">
            Turning your business data into decisions.
          </h1>
          
          <button
            onClick={() => navigate('/login')}
            className="px-12 py-4 bg-white text-black rounded-full hover:bg-gray-100 transition-all transform hover:scale-105"
          >
            Get Started
          </button>
        </main>
      </div>

      <Footer />
    </div>
  );
}