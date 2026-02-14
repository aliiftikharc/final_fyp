import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';

export type UserRole = 'owner' | 'manager';

export interface User {
  email: string;
  name: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => { success: boolean; error?: string };
  signUp: (email: string, name: string) => void;
  logout: () => void;
  isOwner: boolean;
  isManager: boolean;
}

const STORAGE_KEY = 'bizsense_user';

const DEMO_USERS: { email: string; password: string; name: string; role: UserRole }[] = [
  { email: 'owner@bizsense.com', password: 'owner123', name: 'Owner', role: 'owner' },
  { email: 'manager@bizsense.com', password: 'manager123', name: 'Manager', role: 'manager' },
];

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as User;
        if (parsed?.email && parsed?.role) return parsed;
      }
    } catch {
      // ignore
    }
    return null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const login = useCallback((email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const found = DEMO_USERS.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );
    if (found) {
      setUser({ email: found.email, name: found.name, role: found.role });
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password.' };
  }, []);

  const signUp = useCallback((email: string, name: string) => {
    setUser({
      email: email.trim().toLowerCase(),
      name: name.trim() || 'User',
      role: 'manager',
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    signUp,
    logout,
    isOwner: user?.role === 'owner',
    isManager: user?.role === 'manager',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
