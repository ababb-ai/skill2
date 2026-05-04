'use client';

import React, { useState, useEffect } from 'react';
import WorkCard from '@/components/community/WorkCard';
import WorkUpload from '@/components/community/WorkUpload';
import HotCreators from '@/components/community/HotCreators';
import TrendingTags from '@/components/community/TrendingTags';
import CommunityEvents from '@/components/community/CommunityEvents';
import DailyPicks from '@/components/community/DailyPicks';
import CommunityGuide from '@/components/community/CommunityGuide';
import { useCommunityStore } from '@/store/useCommunityStore';
import {
  Plus,
  Search,
  Filter,
  Code,
  Palette,
  Music,
  Languages,
  Briefcase,
  ChefHat,
  TrendingUp,
  Users,
  Eye,
  Heart,
  Sparkles,
  ChevronRight,
  Book,
} from 'lucide-react';

const CommunityPage: React.FC = () => {
  const { works, fetchWorks, isLoading, getWorksBySkill } = useCommunityStore();
  const [showUpload, setShowUpload] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredWorks, setFilteredWorks] = useState(works);
  const [activeTab, setActiveTab] = useState('latest');

  useEffect(() => {
    fetchWorks();
  }, [fetchWorks]);

  useEffect(() => {
    let filtered = getWorksBySkill(selectedSkill);

    if (searchTerm.trim()) {
      filtered = filtered.filter(work =>
        work.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        work.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        work.authorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        work.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // 排序
    if (activeTab === 'hot') {
      filtered = [...filtered].sort((a, b) => b.likes - a.likes);
    } else if (activeTab === 'latest') {
      filtered = [...filtered].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    setFilteredWorks(filtered);
  }, [selectedSkill, searchTerm, works, getWorksBySkill, activeTab]);

  const skillOptions = [
    { value: 'all', label: '全部', icon: Book, color: 'from-gray-500 to-gray-600', bgColor: 'bg-gray-50' },
    { value: 'programming', label: '编程', icon: Code, color: 'from-blue-500 to-indigo-500', bgColor: 'bg-blue-50' },
    { value: 'design', label: '设计', icon: Palette, color: 'from-pink-500 to-rose-500', bgColor: 'bg-pink-50' },
    { value: 'music', label: '音乐', icon: Music, color: 'from-violet-500 to-purple-500', bgColor: 'bg-violet-50' },
    { value: 'language', label: '语言', icon: Languages, color: 'from-emerald-500 to-teal-500', bgColor: 'bg-emerald-50' },
    { value: 'business', label: '商业', icon: Briefcase, color: 'from-amber-500 to-orange-500', bgColor: 'bg-amber-50' },
    { value: 'cooking', label: '烹饪', icon: ChefHat, color: 'from-red-500 to-pink-500', bgColor: 'bg-red-50' },
  ];

  const tabs = [
    { value: 'latest', label: '最新发布', icon: Sparkles },
    { value: 'hot', label: '热门作品', icon: TrendingUp },
    { value: 'following', label: '关注动态', icon: Users },
  ];

  const stats = {
    totalWorks: works.length,
    totalViews: works.reduce((sum, work) => sum + work.views, 0),
    totalLikes: works.reduce((sum, work) => sum + work.likes, 0),
    activeUsers: new Set(works.map(work => work.authorId)).size,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/20 to-blue-50/20">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80')] bg-cover bg-center bg-no-repeat" />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/90 via-violet-900/80 to-indigo-900/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-transparent" />
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float-delayed" />
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-float-slow" />
        </div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
                <Users className="h-4 w-4 text-yellow-300" />
                <span className="text-sm font-medium text-white">发现·分享·成长</span>
              </div>
              
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                  技能社区
                  <br />
                  <span className="bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
                    创作者家园
                  </span>
                </h1>
                <p className="text-xl md:text-2xl text-purple-100 max-w-4xl leading-relaxed">
                  与万千创作者一起，分享学习成果，展示个人作品，在交流中共同成长
                </p>
              </div>

              <button className="inline-flex items-center px-6 py-3 bg-white text-purple-600 font-semibold rounded-xl hover:bg-gray-50 transition-colors">
                <Plus className="h-5 w-5 mr-2" />
                发布作品
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                <div className="text-3xl font-bold text-white">{stats.totalWorks}</div>
                <div className="text-sm text-purple-200">作品总数</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                <div className="text-3xl font-bold text-white">{(stats.totalViews / 1000).toFixed(1)}k</div>
                <div className="text-sm text-purple-200">总浏览量</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                <div className="text-3xl font-bold text-white">{(stats.totalLikes / 1000).toFixed(1)}k</div>
                <div className="text-sm text-purple-200">获赞总数</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                <div className="text-3xl font-bold text-white">{stats.activeUsers}</div>
                <div className="text-sm text-purple-200">活跃用户</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* 搜索和筛选 */}
        <div className="relative -mt-16 mb-8 z-10">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-indigo-500/10 border border-white/50 p-4">
            {/* 搜索框 */}
            <div className="relative mb-6">
              <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-indigo-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索作品、作者或标签..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-14 pr-5 py-4 bg-gray-50/50 border-0 rounded-2xl text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all text-base"
              />
            </div>

            {/* 技能筛选 */}
            <div className="flex flex-wrap gap-2 mb-4">
              {skillOptions.map((skill) => {
                const Icon = skill.icon;
                const isSelected = selectedSkill === skill.value;
                return (
                  <button
                    key={skill.value}
                    onClick={() => setSelectedSkill(skill.value)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-300 ${
                      isSelected
                        ? `bg-gradient-to-r ${skill.color} text-white shadow-lg scale-105`
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium text-sm">{skill.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab 和发布按钮 */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center gap-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.value;
                  return (
                    <button
                      key={tab.value}
                      onClick={() => setActiveTab(tab.value)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                        isActive
                          ? 'bg-indigo-50 text-indigo-600'
                          : 'text-gray-500 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-4">
                {(selectedSkill !== 'all' || searchTerm) && (
                  <button
                    onClick={() => {
                      setSelectedSkill('all');
                      setSearchTerm('');
                    }}
                    className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium text-sm transition-colors"
                  >
                    <Filter className="w-4 h-4" />
                    清除筛选
                  </button>
                )}
                <button
                  onClick={() => setShowUpload(true)}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-indigo-500/25 transition-all hover:scale-105"
                >
                  <Plus className="w-5 h-5" />
                  <span>发布作品</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 社区引导 */}
        <div className="mb-8">
          <CommunityGuide />
        </div>

        {/* 主内容区 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧：作品列表 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 筛选结果 */}
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span>找到 <span className="font-bold text-gray-900">{filteredWorks.length}</span> 个作品</span>
            </div>

            {/* 作品列表 */}
            {isLoading ? (
              <div className="space-y-6">
                {[...Array(3)].map((_, index) => (
                  <div key={index} className="bg-white rounded-3xl shadow-sm p-6 animate-pulse">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-full" />
                      <div className="space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-32" />
                        <div className="h-3 bg-gray-200 rounded w-24" />
                      </div>
                    </div>
                    <div className="h-64 bg-gray-200 rounded-2xl" />
                  </div>
                ))}
              </div>
            ) : filteredWorks.length > 0 ? (
              <div className="space-y-6">
                {filteredWorks.map((work) => (
                  <WorkCard
                    key={work.id}
                    work={work}
                    onUpdate={() => fetchWorks()}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <Filter className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {searchTerm || selectedSkill !== 'all' ? '没有找到匹配的作品' : '还没有作品发布'}
                </h3>
                <p className="text-gray-500 mb-6 max-w-md mx-auto">
                  {searchTerm || selectedSkill !== 'all'
                    ? '尝试调整搜索条件或筛选选项'
                    : '成为第一个发布作品的人，分享你的学习成果'
                  }
                </p>
                {(!searchTerm && selectedSkill === 'all') && (
                  <button
                    onClick={() => setShowUpload(true)}
                    className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-indigo-500/25 transition-all hover:scale-105"
                  >
                    <Plus className="w-5 h-5" />
                    <span>发布第一个作品</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 右侧：侧边栏 */}
          <div className="space-y-6">
            {/* 每日精选 */}
            <DailyPicks />

            {/* 热门创作者 */}
            <HotCreators />

            {/* 热门话题 */}
            <TrendingTags />

            {/* 社区活动 */}
            <CommunityEvents />
          </div>
        </div>
      </div>

      {/* 上传作品弹窗 */}
      <WorkUpload
        isOpen={showUpload}
        onClose={() => setShowUpload(false)}
        onSuccess={() => fetchWorks()}
      />
    </div>
  );
};

export default CommunityPage;
