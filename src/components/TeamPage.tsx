import { useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Footer } from './Footer';
// import logo from 'figma:asset/e8b0dcc5cf8e35bd8ca0c94d147ba0100505f44a.png';

const teamMembers = [
  {
    name: 'Ali Iftikhar Chaudhry',
    email: 'u2022086@giki.edu.pk',
    image: '../../public/ali.jpeg'
  },
  {
    name: 'Anum Imran',
    email: 'u2022101@giki.edu.pk',
    image: '../../public/anum.jpeg'
  },
  {
    name: 'Zain Masood',
    email: 'u2022458@giki.edu.pk',
    image: '../../public/zain.jpg'
  }
];

export function TeamPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Purple Fluid 3D Shapes */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/8 rounded-full blur-[150px]" />
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-violet-600/8 rounded-full blur-[100px]" />
      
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
            <button onClick={() => navigate('/dashboard')} className="text-white/80 hover:text-white transition-colors">
              Dashboard
            </button>
            <button onClick={() => navigate('/prompt')} className="text-white/80 hover:text-white transition-colors">
              AI Chat
            </button>
            <Menu className="w-6 h-6 text-white cursor-pointer" />
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center px-4" style={{ minHeight: 'calc(100vh - 80px)' }}>
        <h1 className="text-white text-5xl mb-16">Our Team</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl">
          {teamMembers.map((member, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-purple-500/30 mb-6 bg-gradient-to-br from-purple-600/20 to-violet-600/20">
                <ImageWithFallback
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-white text-xl mb-2 text-center">{member.name}</h2>
              <p className="text-purple-300 text-center">{member.email}</p>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}