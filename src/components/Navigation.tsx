"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import LoginForm from "@/components/auth/LoginForm";
import RegisterForm from "@/components/auth/RegisterForm";
import AvatarDropdown from "@/components/layout/AvatarDropdown";

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const { user, logout } = useAuth();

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
    window.location.href = '/profile';
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-orange-100/50">
        <div className="max-w-7xl mx-auto px-8 lg:px-12">
          <div className="flex items-center justify-between h-14">
            {/* Logo - simple text */}
            <Link href="/" className="text-gray-900 font-bold text-lg tracking-tight hover:text-orange-500 transition-colors">
              一万小时
            </Link>

            {/* Desktop Nav Links - text only, minimal */}
            <div className="hidden md:flex items-center space-x-10">
              <Link href="/" className="text-sm text-gray-500 hover:text-orange-500 transition-colors tracking-wide">
                首页
              </Link>
              <Link href="/learning" className="text-sm text-gray-500 hover:text-orange-500 transition-colors tracking-wide">
                学习
              </Link>
              <Link href="/resources" className="text-sm text-gray-500 hover:text-orange-500 transition-colors tracking-wide">
                资源
              </Link>
              <Link href="/community" className="text-sm text-gray-500 hover:text-orange-500 transition-colors tracking-wide">
                社区
              </Link>
              <Link href="/challenges" className="text-sm text-gray-500 hover:text-orange-500 transition-colors tracking-wide">
                挑战
              </Link>
            </div>

            {/* Right Side */}
            <div className="flex items-center space-x-5">
              {user ? (
                <AvatarDropdown onProfileClick={handleProfileClick} />
              ) : (
                <div className="hidden md:flex items-center space-x-5">
                  <button
                    onClick={openLoginModal}
                    className="text-sm text-gray-500 hover:text-orange-500 transition-colors tracking-wide"
                  >
                    登录
                  </button>
                  <button
                    onClick={openRegisterModal}
                    className="text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 rounded-full px-5 py-1.5 transition-all tracking-wide shadow-sm"
                  >
                    注册
                  </button>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                className="md:hidden flex items-center justify-center w-8 h-8 text-gray-500 hover:text-orange-500 transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-gray-100 py-6">
              <div className="space-y-1">
                <Link
                  href="/"
                  className="block px-3 py-2.5 text-sm text-gray-600 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  首页
                </Link>
                <Link
                  href="/learning"
                  className="block px-3 py-2.5 text-sm text-gray-600 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  学习
                </Link>
                <Link
                  href="/resources"
                  className="block px-3 py-2.5 text-sm text-gray-600 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  资源
                </Link>
                <Link
                  href="/community"
                  className="block px-3 py-2.5 text-sm text-gray-600 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  社区
                </Link>
                <Link
                  href="/challenges"
                  className="block px-3 py-2.5 text-sm text-gray-600 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  挑战
                </Link>
                <Link
                  href="/analytics"
                  className="block px-3 py-2.5 text-sm text-gray-600 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  数据分析
                </Link>

                <div className="border-t border-gray-100 mt-3 pt-3 space-y-1">
                  {user ? (
                    <>
                      <button
                        onClick={() => { handleProfileClick(); setIsMobileMenuOpen(false); }}
                        className="w-full text-left px-3 py-2.5 text-sm text-gray-600 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors"
                      >
                        个人中心
                      </button>
                      <button
                        onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                        className="w-full text-left px-3 py-2.5 text-sm text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        退出登录
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => { openLoginModal(); setIsMobileMenuOpen(false); }}
                        className="w-full text-left px-3 py-2.5 text-sm text-gray-600 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors"
                      >
                        登录
                      </button>
                      <button
                        onClick={() => { openRegisterModal(); setIsMobileMenuOpen(false); }}
                        className="w-full text-left px-3 py-2.5 text-sm text-white bg-orange-500 hover:bg-orange-600 rounded-lg transition-colors"
                      >
                        注册
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-orange-100">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">欢迎回来</h2>
                <button
                  onClick={closeModals}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <LoginForm
                onSuccess={closeModals}
                onSwitchToRegister={openRegisterModal}
              />
              <div className="mt-6 text-center">
                <p className="text-gray-500 text-sm">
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
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-orange-100">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">创建账号</h2>
                <button
                  onClick={closeModals}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <RegisterForm
                onSuccess={closeModals}
                onSwitchToLogin={openLoginModal}
              />
              <div className="mt-6 text-center">
                <p className="text-gray-500 text-sm">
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
