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
  login: (userAccount: string, userPassword: string) => Promise<boolean>;
  register: (userAccount: string, userName: string, userPassword: string, checkPassword: string) => Promise<boolean>;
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

  const login = async (userAccount: string, userPassword: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:8121/api/user/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ userAccount, userPassword }),
      });
      
      const resData = await response.json();
      
      if (resData.code === 0 && resData.data) {
        // Map backend LoginUserVO to frontend User model
        const userData: User = {
          id: resData.data.id.toString(),
          username: resData.data.userName || userAccount,
          email: `${userAccount}@example.com`, // Fallback
          avatar: resData.data.userAvatar || '',
          skillLevel: 1,
          totalHours: 0,
          joinedDate: resData.data.createTime || new Date().toISOString().split('T')[0]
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
      console.error('Login error:', error);
      setIsLoading(false);
      return false;
    }
  };

  const register = async (userAccount: string, userName: string, userPassword: string, checkPassword: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:8121/api/user/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ userAccount, userName, userPassword, checkPassword }),
      });
      
      const resData = await response.json();
      
      if (resData.code === 0 && resData.data) {
        setIsLoading(false);
        return true;
      }
      
      setIsLoading(false);
      return false;
    } catch (error) {
      console.error('Register error:', error);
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