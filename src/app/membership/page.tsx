'use client';

import React, { useState } from 'react';
import MembershipCard from '@/components/membership/MembershipCard';
import PrivilegeList from '@/components/membership/PrivilegeList';
import RenewalForm from '@/components/membership/RenewalForm';
import { useMembershipStore } from '@/store/useMembershipStore';
import { History, Settings, Crown, User, CreditCard, ChevronRight } from 'lucide-react';

const MembershipPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'privileges' | 'renewal' | 'history'>('overview');
  const { membership, checkMembershipStatus } = useMembershipStore();

  React.useEffect(() => {
    checkMembershipStatus();
  }, [checkMembershipStatus]);

  const tabs = [
    {
      id: 'overview' as const,
      label: '会员概览',
      icon: <Crown className="w-4 h-4" />,
      component: <MembershipCard />,
    },
    {
      id: 'privileges' as const,
      label: '会员权益',
      icon: <User className="w-4 h-4" />,
      component: <PrivilegeList />,
    },
    {
      id: 'renewal' as const,
      label: '续费升级',
      icon: <CreditCard className="w-4 h-4" />,
      component: <RenewalForm />,
    },
    {
      id: 'history' as const,
      label: '历史记录',
      icon: <History className="w-4 h-4" />,
      component: <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">会员历史记录</h3>
        <div className="text-center py-8">
          <History className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600">暂无历史记录</p>
        </div>
      </div>,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">会员中心</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              管理您的会员服务，享受专属学习权益
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Desktop */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">会员功能</h3>
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    {tab.icon}
                    <span className="font-medium">{tab.label}</span>
                    {activeTab === tab.id && (
                      <ChevronRight className="w-4 h-4 ml-auto" />
                    )}
                  </button>
                ))}
              </nav>

              {/* 会员状态卡片 */}
              {membership && (
                <div className="mt-6 p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <Crown className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">当前会员</p>
                      <p className="text-sm text-gray-600">
                        {membership.level === 'normal' ? '普通会员' : 
                         membership.level === 'silver' ? '白银会员' : '黄金会员'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">状态</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      membership.isActive && new Date() <= membership.endDate
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {membership.isActive && new Date() <= membership.endDate ? '有效' : '已过期'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Mobile Tabs */}
            <div className="lg:hidden mb-6">
              <div className="flex overflow-x-auto bg-white rounded-xl shadow-sm p-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
              {tabs.find(tab => tab.id === activeTab)?.component}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MembershipPage;