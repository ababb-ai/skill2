"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Briefcase, 
  TrendingUp, 
  DollarSign,
  Target,
  Search,
  Users,
  Clock,
  ArrowRight,
  Zap,
  BarChart3,
  FileText,
  BarChart as BarChartIcon,
  Building2,
  Rocket,
  MapPin
} from "lucide-react";

// 导入组件
import CaseAnalysis from "@/components/business/CaseAnalysis";
import IndustryTrends from "@/components/business/IndustryTrends";
import Networking from "@/components/business/Networking";
import CareerGuide from "@/components/business/CareerGuide";

export default function BusinessPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'cases' | 'trends' | 'networking' | 'career'>('overview');

  const businessSkills = [
    {
      id: 'marketing',
      name: '市场营销',
      icon: <TrendingUp className="h-6 w-6" />,
      description: '品牌推广，客户获取，市场策略制定',
      difficulty: '中级',
      avgLearningTime: '4-8个月',
      totalUsers: 4567,
      tags: ['品牌', '推广', '策略']
    },
    {
      id: 'project-management',
      name: '项目管理',
      icon: <Target className="h-6 w-6" />,
      description: '项目规划，团队协调，进度控制',
      difficulty: '中级',
      avgLearningTime: '6-10个月',
      totalUsers: 3234,
      tags: ['规划', '协调', '控制']
    },
    {
      id: 'data-analysis',
      name: '数据分析',
      icon: <BarChart3 className="h-6 w-6" />,
      description: '数据挖掘，商业智能，决策支持',
      difficulty: '高级',
      avgLearningTime: '8-12个月',
      totalUsers: 2890,
      tags: ['数据', '分析', '决策']
    }
  ];

  const features = [
    {
      id: 'cases',
      title: '案例分析和模拟练习',
      description: '真实商业案例深度分析，提供实战模拟和决策训练',
      icon: <FileText className="h-8 w-8" />,
      color: 'from-blue-500 to-indigo-500'
    },
    {
      id: 'trends',
      title: '行业趋势报告',
      description: '最新行业动态分析，洞察市场变化和未来趋势',
      icon: <BarChartIcon className="h-8 w-8" />,
      color: 'from-green-500 to-teal-500'
    },
    {
      id: 'networking',
      title: '人脉拓展和合作机会',
      description: '连接行业精英，发现商业合作和投资机会',
      icon: <Building2 className="h-8 w-8" />,
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'career',
      title: '创业和职业发展指南',
      description: '职业规划指导，创业路径设计，实现职业突破',
      icon: <Rocket className="h-8 w-8" />,
      color: 'from-orange-500 to-red-500'
    }
  ];

  const tabs = [
    { id: 'overview', label: '总览', icon: <Briefcase className="h-4 w-4" /> },
    { id: 'cases', label: '案例分析', icon: <FileText className="h-4 w-4" /> },
    { id: 'trends', label: '行业趋势', icon: <BarChartIcon className="h-4 w-4" /> },
    { id: 'networking', label: '人脉合作', icon: <Users className="h-4 w-4" /> },
    { id: 'career', label: '职业发展', icon: <Rocket className="h-4 w-4" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-white to-green-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 to-green-400/10" />
        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">
              <Briefcase className="h-4 w-4" />
              <span>商业技能学习</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                商业技能
                <br />
                <span className="bg-gradient-to-r from-yellow-500 to-green-500 bg-clip-text text-transparent">
                  职场社区
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                从基础管理到高级战略，提升职场竞争力，实现职业发展
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索商业技能或管理方法..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-yellow-500">11,230</div>
                <div className="text-sm text-gray-600 mt-1">职场人士</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-green-500">1,234</div>
                <div className="text-sm text-gray-600 mt-1">管理课程</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-blue-500">15</div>
                <div className="text-sm text-gray-600 mt-1">技能领域</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-purple-500">345</div>
                <div className="text-sm text-gray-600 mt-1">行业导师</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex space-x-1 overflow-x-auto py-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-yellow-100 text-yellow-700 font-medium'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-12">
            {/* Features Grid */}
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  智能商业学习工具
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  利用实战案例和行业洞察，全方位提升商业能力
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature) => (
                  <div
                    key={feature.id}
                    onClick={() => setActiveTab(feature.id as any)}
                    className="group cursor-pointer transform transition-all duration-200 hover:scale-105"
                  >
                    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 h-full">
                      <div className={`bg-gradient-to-r ${feature.color} text-white rounded-lg p-3 inline-block mb-4`}>
                        {feature.icon}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Skills */}
            <div className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  热门商业技能
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  提升职场竞争力，成就卓越事业
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {businessSkills.map((skill) => (
                  <div key={skill.id} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="text-yellow-500 mb-4">{skill.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{skill.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{skill.description}</p>
                    <div className="flex items-center justify-between text-sm mb-4">
                      <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full">
                        {skill.difficulty}
                      </span>
                      <span className="text-gray-500">{skill.avgLearningTime}</span>
                    </div>
                    <div className="flex items-center text-yellow-500 text-sm mb-4">
                      <Users className="h-4 w-4 mr-1" />
                      {skill.totalUsers.toLocaleString()} 人学习
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {skill.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-yellow-50 text-yellow-700 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'cases' && (
          <div className="max-w-4xl mx-auto">
            <CaseAnalysis />
          </div>
        )}

        {activeTab === 'trends' && (
          <div className="max-w-4xl mx-auto">
            <IndustryTrends />
          </div>
        )}

        {activeTab === 'networking' && (
          <div className="max-w-4xl mx-auto">
            <Networking />
          </div>
        )}

        {activeTab === 'career' && (
          <div className="max-w-4xl mx-auto">
            <CareerGuide />
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-500 to-green-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              准备好成就卓越了吗？
            </h2>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setActiveTab('cases')}
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-yellow-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg"
              >
                <Briefcase className="mr-2 h-5 w-5" />
                开始学习
              </button>
              <Link 
                href="/community"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-200"
              >
                <Users className="mr-2 h-5 w-5" />
                探索社区
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}