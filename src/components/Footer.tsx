import { useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';
// import logo from 'figma:asset/e8b0dcc5cf8e35bd8ca0c94d147ba0100505f44a.png';

export function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="relative z-10 bg-gradient-to-r from-purple-900/20 to-violet-900/20 backdrop-blur-sm border-t border-purple-500/20 mt-20">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={'../../public/logo.png'} alt="BizSense AI" className="h-10" />
            </div>
            <p className="text-white/60 mb-4">
              Turning your business data into intelligent decisions with AI-powered analytics.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-white/5 border border-purple-500/30 rounded-lg flex items-center justify-center hover:bg-purple-500/20 transition-colors">
                <Linkedin className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/5 border border-purple-500/30 rounded-lg flex items-center justify-center hover:bg-purple-500/20 transition-colors">
                <Twitter className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/5 border border-purple-500/30 rounded-lg flex items-center justify-center hover:bg-purple-500/20 transition-colors">
                <Github className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-white mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => navigate('/dashboard')} className="text-white/60 hover:text-white transition-colors">
                  Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/prompt')} className="text-white/60 hover:text-white transition-colors">
                  AI Chat
                </button>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  Analytics
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  Reports
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => navigate('/team')} className="text-white/60 hover:text-white transition-colors">
                  Our Team
                </button>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-white/60">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>contact@bizsenseai.com</span>
              </li>
              <li className="flex items-start gap-2 text-white/60">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-start gap-2 text-white/60">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>GIKI, Topi, KPK, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-purple-500/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40">
            © 2025 BizSense AI. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}