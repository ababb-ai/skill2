"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  phone?: string;
  location?: string;
  website?: string;
  birthDate?: string;
  skillLevel: number;
  totalHours: number;
  joinedDate: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 立即设置加载状态为false，不管localStorage中是否有数据
    const initializeAuth = () => {
      if (typeof window !== 'undefined') {
        try {
          const savedUser = localStorage.getItem('user');
          if (savedUser) {
            setUser(JSON.parse(savedUser));
          }
        } catch (error) {
          console.error('Failed to parse saved user:', error);
          localStorage.removeItem('user'); // 清除无效数据
        }
      }
      setIsLoading(false);
    };

    // 使用setTimeout确保组件完全挂载后再执行
    const timer = setTimeout(initializeAuth, 0);
    return () => clearTimeout(timer);
  }, []);

  const login = async (usernameOrEmail: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 检查是否是演示账户
      if ((usernameOrEmail === 'demo@example.com' || usernameOrEmail === 'demo') && password === 'demo123') {
        const userData: User = {
          id: '1',
          username: 'demo',
          email: 'demo@example.com',
          avatar: '',
          skillLevel: 3,
          totalHours: 1250,
          joinedDate: '2023-01-15'
        };
        setUser(userData);
        if (typeof window !== 'undefined') {
          localStorage.setItem('user', JSON.stringify(userData));
        }
        setIsLoading(false);
        return true;
      }
      
      // 检查是否是admin账户
      if (usernameOrEmail === 'admin' && password === 'Admin123!') {
        const userData: User = {
          id: '2',
          username: 'admin',
          email: 'admin@example.com',
          avatar: '',
          skillLevel: 5,
          totalHours: 5000,
          joinedDate: '2022-01-01'
        };
        setUser(userData);
        if (typeof window !== 'undefined') {
          localStorage.setItem('user', JSON.stringify(userData));
        }
        setIsLoading(false);
        return true;
      }
      
      // 通用登录逻辑 - 对于任何用户名/邮箱和密码>=6位的情况
      if (usernameOrEmail && password.length >= 6) {
        const userData: User = {
          id: Date.now().toString(),
          username: usernameOrEmail.includes('@') ? usernameOrEmail.split('@')[0] : usernameOrEmail,
          email: usernameOrEmail.includes('@') ? usernameOrEmail : `${usernameOrEmail}@example.com`,
          avatar: '',
          skillLevel: 1,
          totalHours: 0,
          joinedDate: new Date().toISOString().split('T')[0]
        };
        setUser(userData);
        if (typeof window !== 'undefined') {
          localStorage.setItem('user', JSON.stringify(userData));
        }
        setIsLoading(false);
        return true;
      }
      
      setIsLoading(false);
      return false;
    } catch (error) {
      setIsLoading(false);
      return false;
    }
  };

  const register = async (username: string, email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (username && email && password.length >= 6) {
        const userData: User = {
          id: Date.now().toString(),
          username: username,
          email: email,
          avatar: '',
          skillLevel: 1,
          totalHours: 0,
          joinedDate: new Date().toISOString().split('T')[0]
        };
        setUser(userData);
        if (typeof window !== 'undefined') {
          localStorage.setItem('user', JSON.stringify(userData));
        }
        setIsLoading(false);
        return true;
      }
      
      setIsLoading(false);
      return false;
    } catch (error) {
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user');
    }
  };

  const updateUser = async (userData: Partial<User>): Promise<void> => {
    if (!user) {
      throw new Error('用户未登录');
    }

    try {
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // 更新用户信息
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      
      // 保存到localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
    } catch (error) {
      throw new Error('更新用户信息失败');
    }
  };

  const contextValue: AuthContextType = {
    user,
    login,
    register,
    logout,
    updateUser,
    isLoading
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}