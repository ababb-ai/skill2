"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { 
  User, 
  Settings, 
  LogOut, 
  ChevronDown,
  Trophy,
  Target,
  BookOpen,
  Camera,
  Sparkles,
  Crown,
  Star,
  TrendingUp,
  Palette,
  Shield,
  ShoppingCart,
  CreditCard
} from 'lucide-react';

interface AvatarDropdownProps {
  onProfileClick?: () => void;
}

export default function AvatarDropdown({ onProfileClick }: AvatarDropdownProps) {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 点击外部关闭下拉菜单
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      setIsOpen(false);
    } catch (error) {
      console.error('登出失败:', error);
    }
  };

  const menuItems = [
    {
      icon: User,
      label: '个人主页',
      description: '查看个人信息和资料',
      color: 'from-blue-400 to-blue-600',
      badge: null,
      onClick: () => {
        onProfileClick?.();
        setIsOpen(false);
      }
    },
    {
      icon: CreditCard,
      label: '会员中心',
      description: '管理会员服务和权益',
      color: 'from-yellow-400 to-orange-600',
      badge: 'VIP',
      onClick: () => {
        window.location.href = '/membership';
        setIsOpen(false);
      }
    },
    {
      icon: Trophy,
      label: '我的成就',
      description: '查看获得的徽章和荣誉',
      color: 'from-yellow-400 to-orange-500',
      badge: '12',
      onClick: () => {
        console.log('查看成就');
        setIsOpen(false);
      }
    },
    {
      icon: Target,
      label: '学习目标',
      description: '管理当前学习计划',
      color: 'from-green-400 to-emerald-600',
      badge: '3',
      onClick: () => {
        console.log('管理学习目标');
        setIsOpen(false);
      }
    },
    {
      icon: BookOpen,
      label: '技能档案',
      description: '查看技能进度和统计',
      color: 'from-purple-400 to-violet-600',
      badge: null,
      onClick: () => {
        console.log('查看技能档案');
        setIsOpen(false);
      }
    },
    {
      icon: Camera,
      label: '作品集',
      description: '管理和展示作品',
      color: 'from-pink-400 to-rose-600',
      badge: '28',
      onClick: () => {
        console.log('管理作品集');
        setIsOpen(false);
      }
    },
    {
      icon: ShoppingCart,
      label: '我的订单',
      description: '查看购买记录和订单状态',
      color: 'from-indigo-400 to-indigo-600',
      badge: '8',
      onClick: () => {
        window.location.href = '/orders';
        setIsOpen(false);
      }
    },
    {
      icon: Settings,
      label: '设置',
      description: '账号和偏好设置',
      color: 'from-gray-400 to-gray-600',
      badge: null,
      onClick: () => {
        console.log('打开设置');
        setIsOpen(false);
      }
    }
  ];

  if (!user) {
    return null;
  }

  return (
    <div className="relative" ref={dropdownRef}>
      {/* 头像按钮 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center space-x-2 p-1.5 rounded-xl hover:bg-gray-50 transition-all duration-300 transform hover:scale-105"
      >
        {/* 在线状态指示器 - 更小 */}
        <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white shadow-sm animate-pulse"></div>
        
        {/* 头像容器 */}
        <div className="relative">
          {/* 发光效果 - 更小 */}
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-pink-600 rounded-full blur-sm opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
          
          {/* 头像 - 更小 */}
          <div className="relative w-9 h-9 bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-md ring-2 ring-white/50 transform transition-all duration-300 group-hover:shadow-lg group-hover:ring-2 group-hover:ring-orange-200">
            <span className="text-sm">{user.email?.charAt(0).toUpperCase() || 'U'}</span>
            {/* 头像装饰 - 更小 */}
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
              <Crown className="w-1.5 h-1.5 text-white" />
            </div>
          </div>
        </div>
        
        {/* 用户名和下拉箭头 - 更紧凑 */}
        <div className="hidden md:flex items-center space-x-1.5">
          <span className="text-sm font-medium text-gray-800 max-w-20 truncate group-hover:text-orange-600 transition-colors">
            {user.email?.split('@')[0] || '用户'}
          </span>
          <ChevronDown 
            className={`w-3.5 h-3.5 text-gray-500 transition-all duration-300 ${
              isOpen ? 'transform rotate-180 text-orange-500' : 'group-hover:text-orange-500'
            }`}
          />
        </div>
      </button>

      {/* 下拉菜单动画容器 */}
      <div className={`absolute right-0 mt-2 w-80 transform transition-all duration-300 origin-top-right ${
        isOpen 
          ? 'opacity-100 scale-100 translate-y-0' 
          : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
      }`}>
        {/* 菜单容器 */}
        <div className="bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl border border-gray-100/50 overflow-hidden">
          {/* 背景装饰 */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-50/30 via-white to-purple-50/30"></div>
          
          {/* 用户信息头部 - 更紧凑 */}
          <div className="relative p-4 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 text-white">
            {/* 装饰性图案 - 更小 */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
            
            <div className="relative flex items-center space-x-3">
              {/* 头像 - 更小 */}
              <div className="relative">
                <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-lg font-bold border-2 border-white/50 shadow-md">
                  {user.email?.charAt(0).toUpperCase() || 'U'}
                </div>
                {/* VIP徽章 - 更小 */}
                <div className="absolute -bottom-0 -right-0 bg-yellow-400 rounded-full p-0.5 shadow-sm">
                  <Star className="w-2.5 h-2.5 text-white" />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-base font-bold truncate">
                  {user.email?.split('@')[0] || '用户'}
                </p>
                <p className="text-white/80 text-xs truncate mb-1">
                  {user.email}
                </p>
                <div className="flex items-center space-x-1">
                  <span className="inline-flex items-center px-1.5 py-0.5 bg-white/20 backdrop-blur rounded-full text-xs font-medium">
                    <Sparkles className="w-2.5 h-2.5 mr-0.5" />
                    高级
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 bg-white/20 backdrop-blur rounded-full text-xs font-medium">
                    Lv.12
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 快速统计 - 更紧凑 */}
          <div className="relative px-4 py-3 border-b border-gray-100">
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <p className="text-lg font-bold text-gray-900">156</p>
                <p className="text-xs text-gray-500">学习天数</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-orange-500">12</p>
                <p className="text-xs text-gray-500">获得徽章</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-purple-500">3</p>
                <p className="text-xs text-gray-500">进行中目标</p>
              </div>
            </div>
          </div>

          {/* 菜单项 - 更紧凑 */}
          <div className="relative py-1">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={item.onClick}
                className="group w-full px-4 py-3 flex items-center space-x-3 hover:bg-gradient-to-r hover:from-gray-50 hover:to-transparent transition-all duration-200 relative"
              >
                {/* 悬停背景 */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                {/* 图标容器 - 更小 */}
                <div className={`relative flex-shrink-0 w-10 h-10 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center shadow-sm transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-md`}>
                  <item.icon className="w-5 h-5 text-white" />
                  {/* 徽章 - 更小 */}
                  {item.badge && (
                    <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-sm">
                      {item.badge}
                    </div>
                  )}
                </div>
                
                {/* 文字内容 - 更紧凑 */}
                <div className="flex-1 text-left min-w-0">
                  <p className="font-medium text-gray-900 group-hover:text-orange-600 transition-colors flex items-center text-sm">
                    {item.label}
                    <TrendingUp className="w-2.5 h-2.5 ml-1 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">
                    {item.description}
                  </p>
                </div>
                
                {/* 箭头 - 更小 */}
                <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400 transform -rotate-90" />
                </div>
              </button>
            ))}
          </div>

          {/* 分割线 */}
          <div className="relative border-t border-gray-100/50"></div>

          {/* 退出登录按钮 - 更紧凑 */}
          <div className="relative p-3">
            <button
              onClick={handleLogout}
              className="group w-full px-3 py-2.5 flex items-center space-x-3 bg-gradient-to-r from-red-50 to-orange-50 hover:from-red-100 hover:to-orange-100 transition-all duration-300 rounded-lg"
            >
              <div className="flex-shrink-0 w-9 h-9 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center shadow-sm transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-md">
                <LogOut className="w-4.5 h-4.5 text-white" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-red-600 group-hover:text-red-700 transition-colors text-sm">
                  退出登录
                </p>
                <p className="text-xs text-red-500">
                  安全退出当前账号
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}