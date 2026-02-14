import { useState, FormEvent, ChangeEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Footer } from './Footer';
import { useAuth } from '../contexts/AuthContext';
import { Shield, UserCog } from 'lucide-react';

const DEMO_OWNER_EMAIL = 'owner@bizsense.com';
const DEMO_MANAGER_EMAIL = 'manager@bizsense.com';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, signUp } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [loginRole, setLoginRole] = useState<'owner' | 'manager'>('owner');
  const [name, setName] = useState('');
  const [email, setEmail] = useState(DEMO_OWNER_EMAIL);
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});
  const [loginError, setLoginError] = useState('');

  // When switching login role, pre-fill the demo email
  useEffect(() => {
    if (isLogin) {
      setEmail(loginRole === 'owner' ? DEMO_OWNER_EMAIL : DEMO_MANAGER_EMAIL);
      setLoginError('');
    }
  }, [isLogin, loginRole]);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Purple Fluid 3D Shapes */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px]" />
      
      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-5xl grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <div className="text-white">
            <h1 className="text-5xl mb-4">
              {isLogin ? 'Welcome Back' : 'Create New Account'}
            </h1>
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setLoginError('');
                setName('');
                setEmail('');
                setPassword('');
                setErrors({});
              }}
              className="text-purple-400 hover:text-purple-300 transition-colors"
            >
              {isLogin ? "Don't have an account? Sign Up" : 'Already Registered? Login'}
            </button>
          </div>
          
          {/* Right Side - Form */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
            {isLogin && (
              <div className="mb-6">
                <p className="text-white text-sm font-medium mb-3">Log in as</p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setLoginRole('owner')}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border transition-colors ${
                      loginRole === 'owner'
                        ? 'bg-amber-500/20 border-amber-500/50 text-amber-200'
                        : 'bg-white/5 border-white/20 text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Shield className="w-5 h-5 shrink-0" />
                    <span>Owner</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginRole('manager')}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border transition-colors ${
                      loginRole === 'manager'
                        ? 'bg-sky-500/20 border-sky-500/50 text-sky-200'
                        : 'bg-white/5 border-white/20 text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <UserCog className="w-5 h-5 shrink-0" />
                    <span>Manager</span>
                  </button>
                </div>
              </div>
            )}
            <form
              className="space-y-6"
              onSubmit={(e: FormEvent) => {
                e.preventDefault();
                setLoginError('');
                const newErrors: { name?: string; email?: string; password?: string } = {};
                if (!email.trim()) newErrors.email = 'Email is required';
                if (!password) newErrors.password = 'Password is required';
                if (!isLogin && !name.trim()) newErrors.name = 'Name is required';
                setErrors(newErrors);
                if (Object.keys(newErrors).length === 0) {
                  if (isLogin) {
                    const result = login(email, password);
                    if (result.success) {
                      navigate('/dashboard');
                    } else {
                      setLoginError(result.error ?? 'Invalid credentials');
                    }
                  } else {
                    signUp(email, name);
                    navigate('/dashboard');
                  }
                }
              }}
            >
              {!isLogin && (
                <div>
                  <label className="block text-white/80 mb-2">Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                    className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 ${errors.name ? 'border-red-400' : 'border-white/20'}`}
                  />
                  {errors.name && <p className="text-sm text-red-400 mt-1">{errors.name}</p>}
                </div>
              )}

              <div>
                <label className="block text-white/80 mb-2">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 ${errors.email ? 'border-red-400' : 'border-white/20'}`}
                />
                {errors.email && <p className="text-sm text-red-400 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-white/80 mb-2">Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                  className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 ${errors.password ? 'border-red-400' : 'border-white/20'}`}
                />
                {errors.password && <p className="text-sm text-red-400 mt-1">{errors.password}</p>}
              </div>

              {loginError && (
                <p className="text-sm text-red-400">{loginError}</p>
              )}

              {isLogin && (
                <p className="text-xs text-white/80">
                  Demo password: {loginRole === 'owner' ? 'owner123' : 'manager123'}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-white text-black rounded-full hover:bg-gray-100 transition-all transform hover:scale-105 text-center"
              >
                {isLogin ? 'Login' : 'Sign Up'}
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}