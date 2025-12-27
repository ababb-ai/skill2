"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Languages, 
  BookOpen, 
  Globe,
  Volume2,
  Search,
  TrendingUp,
  Users,
  Clock,
  ArrowRight,
  Zap,
  Mic,
  MessageCircle,
  Calendar,
  MapPin
} from "lucide-react";

// 导入组件
import PronunciationAssessment from "@/components/language/PronunciationAssessment";
import VocabularyTest from "@/components/language/VocabularyTest";
import CulturalIntroduction from "@/components/language/CulturalIntroduction";
import LanguageExchange from "@/components/language/LanguageExchange";

export default function LanguagePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'pronunciation' | 'vocabulary' | 'culture' | 'exchange'>('overview');

  const languageSkills = [
    {
      id: 'english',
      name: '英语',
      icon: <Globe className="h-6 w-6" />,
      description: '全球通用语言，学习、工作、旅行必备技能',
      difficulty: '初级',
      avgLearningTime: '6-12个月',
      totalUsers: 9870,
      tags: ['国际语言', '商务', '旅行']
    },
    {
      id: 'japanese',
      name: '日语',
      icon: <Languages className="h-6 w-6" />,
      description: '日本文化学习，动漫、旅游、留学必备',
      difficulty: '中级',
      avgLearningTime: '8-15个月',
      totalUsers: 3456,
      tags: ['日本文化', '动漫', '留学']
    },
    {
      id: 'french',
      name: '法语',
      icon: <BookOpen className="h-6 w-6" />,
      description: '浪漫语言，艺术、外交、时尚领域优势',
      difficulty: '中级',
      avgLearningTime: '10-18个月',
      totalUsers: 2345,
      tags: ['浪漫语言', '艺术', '外交']
    }
  ];

  const features = [
    {
      id: 'pronunciation',
      title: '发音评估和纠正',
      description: 'AI驱动的发音分析，实时评估和纠正发音错误',
      icon: <Mic className="h-8 w-8" />,
      color: 'from-blue-500 to-indigo-500'
    },
    {
      id: 'vocabulary',
      title: '词汇量测试和拓展',
      description: '科学的词汇测试，个性化学习计划和词汇拓展',
      icon: <BookOpen className="h-8 w-8" />,
      color: 'from-green-500 to-teal-500'
    },
    {
      id: 'culture',
      title: '文化背景和习俗介绍',
      description: '深入了解语言背后的文化，让学习更有趣',
      icon: <Globe className="h-8 w-8" />,
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'exchange',
      title: '语言交换伙伴匹配',
      description: '匹配全球语言学习者，进行真实对话练习',
      icon: <Users className="h-8 w-8" />,
      color: 'from-orange-500 to-red-500'
    }
  ];

  const tabs = [
    { id: 'overview', label: '总览', icon: <Globe className="h-4 w-4" /> },
    { id: 'pronunciation', label: '发音练习', icon: <Mic className="h-4 w-4" /> },
    { id: 'vocabulary', label: '词汇测试', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'culture', label: '文化介绍', icon: <MapPin className="h-4 w-4" /> },
    { id: 'exchange', label: '伙伴匹配', icon: <MessageCircle className="h-4 w-4" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-400/10 to-blue-400/10" />
        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium">
              <Languages className="h-4 w-4" />
              <span>语言学习技能探索</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                语言学习
                <br />
                <span className="bg-gradient-to-r from-indigo-500 to-blue-500 bg-clip-text text-transparent">
                  交流社区
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                从基础对话到流利交流，掌握多种语言，连接世界文化
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索语言或学习方式..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-indigo-500">9,870</div>
                <div className="text-sm text-gray-600 mt-1">语言学习者</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-blue-500">7</div>
                <div className="text-sm text-gray-600 mt-1">语言种类</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-green-500">156</div>
                <div className="text-sm text-gray-600 mt-1">语言导师</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-purple-500">234</div>
                <div className="text-sm text-gray-600 mt-1">学习计划</div>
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
                    ? 'bg-indigo-100 text-indigo-700 font-medium'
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
                  智能语言学习工具
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  利用AI技术，提供全方位的语言学习体验
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature) => (
                  <div
                    key={feature.id}
                    className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer"
                    onClick={() => setActiveTab(feature.id as any)}
                  >
                    <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center text-white mb-4`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Language Skills */}
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  热门语言学习
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  选择你想学习的语言，开始你的语言之旅
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {languageSkills.map((skill) => (
                  <div
                    key={skill.id}
                    className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                        {skill.icon}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        skill.difficulty === '初级' ? 'bg-green-100 text-green-700' :
                        skill.difficulty === '中级' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {skill.difficulty}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{skill.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{skill.description}</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">学习周期</span>
                        <span className="text-gray-900 font-medium">{skill.avgLearningTime}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">学习者</span>
                        <span className="text-gray-900 font-medium">{skill.totalUsers.toLocaleString()}人</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-4">
                      {skill.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded text-xs">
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

        {activeTab === 'pronunciation' && <PronunciationAssessment />}
        {activeTab === 'vocabulary' && <VocabularyTest />}
        {activeTab === 'culture' && <CulturalIntroduction />}
        {activeTab === 'exchange' && <LanguageExchange />}
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-500 to-blue-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              准备好探索世界了吗？
            </h2>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setActiveTab('pronunciation')}
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg"
              >
                <Languages className="mr-2 h-5 w-5" />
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