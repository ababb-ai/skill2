"use client";

import Link from "next/link";
import { Trophy, Users, Home, User, BarChart3, Menu, X, LogIn, UserPlus, Star } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import LoginForm from "@/components/auth/LoginForm";
import RegisterForm from "@/components/auth/RegisterForm";
import AvatarDropdown from "@/components/layout/AvatarDropdown";

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const { user, logout } = useAuth();

  // 调试：查看用户状态
  useEffect(() => {
    console.log('Navigation组件中的用户状态:', user);
  }, [user]);

  const openLoginModal = () => {
    setShowLoginModal(true);
    setShowRegisterModal(false);
  };

  const openRegisterModal = () => {
    setShowRegisterModal(true);
    setShowLoginModal(false);
  };

  const closeModals = () => {
    setShowLoginModal(false);
    setShowRegisterModal(false);
  };

  const handleProfileClick = () => {
    // 跳转到个人中心页面
    window.location.href = '/profile';
  };

  return (
    <>
      <nav className="bg-white/95 backdrop-blur-md shadow-xl sticky top-0 z-50 border-b border-gray-100/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-orange-500 rounded-full blur-md opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <Trophy className="relative h-8 w-8 text-orange-500 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-sm animate-pulse"></div>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-600 via-orange-500 to-blue-600 bg-clip-text text-transparent group-hover:from-orange-700 group-hover:via-orange-600 group-hover:to-blue-700 transition-all duration-300">
                一万小时
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="flex items-center space-x-2 text-gray-700 hover:text-orange-500 transition-all duration-200 font-medium">
                <Home className="h-4 w-4" />
                <span>首页</span>
              </Link>
              <Link href="/learning" className="flex items-center space-x-2 text-gray-700 hover:text-orange-500 transition-all duration-200 font-medium">
                <BarChart3 className="h-4 w-4" />
                <span>学习</span>
              </Link>
              <Link href="/resources" className="flex items-center space-x-2 text-gray-700 hover:text-orange-500 transition-all duration-200 font-medium">
                <Star className="h-4 w-4" />
                <span>精选资源</span>
              </Link>
              <Link href="/community" className="flex items-center space-x-2 text-gray-700 hover:text-orange-500 transition-all duration-200 font-medium">
                <Users className="h-4 w-4" />
                <span>社区</span>
              </Link>
              <Link href="/challenges" className="flex items-center space-x-2 text-gray-700 hover:text-orange-500 transition-all duration-200 font-medium">
                <Trophy className="h-4 w-4" />
                <span>挑战</span>
              </Link>

              <Link href="/analytics" className="flex items-center space-x-2 text-gray-700 hover:text-orange-500 transition-all duration-200 font-medium">
                <Trophy className="h-4 w-4" />
                <span>数据分析</span>
              </Link>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-3">
              {user ? (
                <>
                  {/* Notification Bell (for future) */}
                  <button className="hidden sm:flex items-center justify-center w-10 h-10 text-gray-600 hover:text-orange-500 transition-colors">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                  </button>

                  {/* Avatar Dropdown */}
                  <AvatarDropdown onProfileClick={handleProfileClick} />
                </>
              ) : (
                <>
                  {/* Login Button */}
                  <button 
                    onClick={openLoginModal}
                    className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-orange-500 transition-colors"
                  >
                    <LogIn className="h-4 w-4" />
                    <span className="hidden sm:inline">登录</span>
                  </button>

                  {/* Register Button */}
                  <button 
                    onClick={openRegisterModal}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-blue-500 text-white text-sm font-medium rounded-lg hover:from-orange-600 hover:to-blue-600 transition-all duration-200 shadow-md hover:shadow-lg"
                  >
                    <UserPlus className="h-4 w-4" />
                    <span className="hidden sm:inline">注册</span>
                  </button>
                </>
              )}

              {/* Mobile Menu Button */}
              <button 
                className="md:hidden flex items-center justify-center w-10 h-10 text-gray-700 hover:text-orange-500 transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
              <div className="container mx-auto px-4 py-4 space-y-2">
                <Link 
                  href="/" 
                  className="flex items-center space-x-2 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-500 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Home className="h-5 w-5" />
                  <span className="font-medium">首页</span>
                </Link>
                <Link 
                  href="/learning" 
                  className="flex items-center space-x-2 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-500 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <BarChart3 className="h-5 w-5" />
                  <span className="font-medium">学习</span>
                </Link>
                <Link 
                  href="/resources" 
                  className="flex items-center space-x-2 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-500 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Star className="h-5 w-5" />
                  <span className="font-medium">精选资源</span>
                </Link>
                <Link 
                  href="/community" 
                  className="flex items-center space-x-2 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-500 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Users className="h-5 w-5" />
                  <span className="font-medium">社区</span>
                </Link>
                <Link 
                  href="/challenges" 
                  className="flex items-center space-x-2 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-500 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Trophy className="h-5 w-5" />
                  <span className="font-medium">挑战</span>
                </Link>

                <Link 
                  href="/analytics" 
                  className="flex items-center space-x-2 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-500 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Trophy className="h-5 w-5" />
                  <span className="font-medium">数据分析</span>
                </Link>

                {/* Mobile Auth Buttons */}
                {user ? (
                  <>
                    <hr className="my-2" />
                    <button 
                      onClick={() => {
                        handleProfileClick();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center space-x-2 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-500 rounded-lg transition-colors text-left"
                    >
                      <User className="h-5 w-5" />
                      <span className="font-medium">个人中心</span>
                    </button>
                    <button 
                      onClick={() => {
                        logout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center space-x-2 px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors text-left"
                    >
                      <LogIn className="h-5 w-5 rotate-180" />
                      <span className="font-medium">退出登录</span>
                    </button>
                  </>
                ) : (
                  <>
                    <hr className="my-2" />
                    <button 
                      onClick={() => {
                        openLoginModal();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center space-x-2 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-500 rounded-lg transition-colors text-left"
                    >
                      <LogIn className="h-5 w-5" />
                      <span className="font-medium">登录</span>
                    </button>
                    <button 
                      onClick={() => {
                        openRegisterModal();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center space-x-2 px-4 py-3 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-lg hover:from-orange-600 hover:to-blue-600 transition-all duration-200"
                    >
                      <UserPlus className="h-5 w-5" />
                      <span className="font-medium">注册</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">欢迎回来</h2>
                <button 
                  onClick={closeModals}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <LoginForm 
                onSuccess={closeModals} 
                onSwitchToRegister={openRegisterModal}
              />
              <div className="mt-6 text-center">
                <p className="text-gray-600">
                  还没有账号？{" "}
                  <button 
                    onClick={openRegisterModal}
                    className="text-orange-500 hover:text-orange-600 font-medium transition-colors"
                  >
                    立即注册
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">创建账号</h2>
                <button 
                  onClick={closeModals}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <RegisterForm 
                onSuccess={closeModals} 
                onSwitchToLogin={openLoginModal}
              />
              <div className="mt-6 text-center">
                <p className="text-gray-600">
                  已有账号？{" "}
                  <button 
                    onClick={openLoginModal}
                    className="text-orange-500 hover:text-orange-600 font-medium transition-colors"
                  >
                    立即登录
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;