"use client";

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import ProfilePage from '@/components/profile/ProfilePage';
import { Loader2 } from "lucide-react";

export default function Profile() {
  const { user, isLoading } = useAuth();
  const [mounted, setMounted] = useState(false);

  // 确保组件在客户端完全挂载
  useEffect(() => {
    setMounted(true);
  }, []);

  // 如果还没挂载，显示加载状态
  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-orange-100">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-orange-500 mx-auto" />
          <p className="text-gray-600">初始化中...</p>
        </div>
      </div>
    );
  }

  // 加载状态
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-orange-100">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-orange-500 mx-auto" />
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  // 未登录，显示提示信息
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-orange-100">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">请先登录</h1>
          <p className="text-gray-600 mb-8">您需要登录才能访问个人中心</p>
          <div className="space-y-4">
            <p className="text-sm text-gray-500">请点击页面右上角的登录按钮进行登录</p>
          </div>
        </div>
      </div>
    );
  }

  // 已登录，显示个人中心
  return <ProfilePage />;
}