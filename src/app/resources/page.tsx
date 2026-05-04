'use client';

import React, { useState, useMemo, useEffect } from 'react';
import ResourceCard from '@/components/resources/ResourceCard';
import Cart from '@/components/cart/Cart';
import { Resource } from '@/types/resource';
import { useResourceStore } from '@/store/useResourceStore';
import { Filter, Search, Book, BookOpen, Code, Palette, Music, Languages, Briefcase, ChefHat, Sparkles, TrendingUp, Zap, Flame, ChevronRight, Crown, Star } from 'lucide-react';

const FeaturedResources: React.FC = () => {
  const { resources, fetchResources } = useResourceStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'hot' | 'rating' | 'newest' | 'price'>('hot');

  useEffect(() => {
    fetchResources();
  }, [fetchResources]);

  // 技能选项
  const skillOptions = [
    { value: 'all', label: '全部技能', icon: Book, color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-50' },
    { value: 'programming', label: '编程开发', icon: Code, color: 'from-indigo-500 to-purple-500', bgColor: 'bg-indigo-50' },
    { value: 'design', label: '艺术设计', icon: Palette, color: 'from-pink-500 to-rose-500', bgColor: 'bg-pink-50' },
    { value: 'music', label: '音乐演奏', icon: Music, color: 'from-violet-500 to-purple-500', bgColor: 'bg-violet-50' },
    { value: 'language', label: '语言学习', icon: Languages, color: 'from-emerald-500 to-teal-500', bgColor: 'bg-emerald-50' },
    { value: 'business', label: '商业技能', icon: Briefcase, color: 'from-amber-500 to-orange-500', bgColor: 'bg-amber-50' },
    { value: 'cooking', label: '烹饪美食', icon: ChefHat, color: 'from-red-500 to-pink-500', bgColor: 'bg-red-50' },
  ];

  // 类型选项
  const typeOptions = [
    { value: 'all', label: '全部类型', icon: Sparkles },
    { value: 'course', label: '视频课程', icon: TrendingUp },
    { value: 'book', label: '电子书', icon: Book },
    { value: 'material', label: '学习资料', icon: Filter },
    { value: 'tool', label: '实用工具', icon: Zap },
  ];

  // 难度选项
  const levelOptions = [
    { value: 'all', label: '全部难度', color: 'bg-gradient-to-r from-gray-500 to-gray-600' },
    { value: 'beginner', label: '入门', color: 'bg-gradient-to-r from-emerald-400 to-emerald-500' },
    { value: 'intermediate', label: '进阶', color: 'bg-gradient-to-r from-amber-400 to-orange-500' },
    { value: 'advanced', label: '高级', color: 'bg-gradient-to-r from-rose-400 to-red-500' },
  ];

  // 排序选项
  const sortOptions = [
    { value: 'hot', label: '最热', icon: Flame },
    { value: 'rating', label: '评分最高', icon: Star },
    { value: 'newest', label: '最新', icon: Sparkles },
    { value: 'price', label: '价格', icon: TrendingUp },
  ];

  // 获取热门资源（按hotRank排序）
  const hotResources = useMemo(() => {
    return resources
      .filter((r: Resource) => r.isHot)
      .sort((a: Resource, b: Resource) => (a.hotRank || 999) - (b.hotRank || 999))
      .slice(0, 6);
  }, [resources]);

  // 过滤资源
  const filteredResources = useMemo(() => {
    let result = resources.filter((resource: Resource) => {
      const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesSkill = selectedSkill === 'all' || resource.skill === selectedSkill;
      const matchesType = selectedType === 'all' || resource.type === selectedType;
      const matchesLevel = selectedLevel === 'all' || resource.level === selectedLevel;

      return matchesSearch && matchesSkill && matchesType && matchesLevel;
    });

    // 排序
    switch (sortBy) {
      case 'hot':
        result = result.sort((a: Resource, b: Resource) => {
          if (a.isHot && b.isHot) return (a.hotRank || 999) - (b.hotRank || 999);
          if (a.isHot) return -1;
          if (b.isHot) return 1;
          return (b.students || 0) - (a.students || 0);
        });
        break;
      case 'rating':
        result = result.sort((a: Resource, b: Resource) => b.rating - a.rating);
        break;
      case 'price':
        result = result.sort((a: Resource, b: Resource) => a.price - b.price);
        break;
      default:
        break;
    }

    return result;
  }, [resources, searchTerm, selectedSkill, selectedType, selectedLevel, sortBy]);

  // 统计数据
  const stats = useMemo(() => {
    return {
      total: filteredResources.length,
      courses: filteredResources.filter((r: Resource) => r.type === 'course').length,
      books: filteredResources.filter((r: Resource) => r.type === 'book').length,
      materials: filteredResources.filter((r: Resource) => r.type === 'material').length,
      tools: filteredResources.filter((r: Resource) => r.type === 'tool').length,
    };
  }, [filteredResources]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80')] bg-cover bg-center bg-no-repeat" />
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/90 via-purple-900/80 to-blue-900/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/30 to-transparent" />
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float-delayed" />
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-float-slow" />
        </div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
              <BookOpen className="h-4 w-4 text-yellow-300" />
              <span className="text-sm font-medium text-white">精选优质学习资源</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                学习资源
                <br />
                <span className="bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">
                  探索宝库
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-indigo-100 max-w-4xl mx-auto leading-relaxed">
                汇聚行业优质内容，涵盖编程、设计、音乐、语言等八大领域，助你开启技能进阶之旅
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">1,200+</div>
                <div className="text-sm text-indigo-200">优质资源</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">8</div>
                <div className="text-sm text-indigo-200">技能领域</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">50万+</div>
                <div className="text-sm text-indigo-200">学习次数</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">98%</div>
                <div className="text-sm text-indigo-200">好评率</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 搜索和筛选 */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* 搜索框 - 悬浮卡片 */}
        <div className="relative -mt-16 mb-8 z-10">
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl shadow-indigo-500/10 border border-white/50 p-2 max-w-3xl mx-auto">
            <div className="relative">
              <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-indigo-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索课程、书籍、工具、资料..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-14 pr-5 py-4 bg-gray-50/50 border-0 rounded-xl text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all text-base"
              />
            </div>
          </div>
        </div>

        {/* 筛选面板 */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-lg shadow-gray-200/50 border border-white/60 p-8 mb-10">
          {/* 技能筛选 */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-5 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full" />
              <label className="text-sm font-semibold text-gray-800">技能领域</label>
            </div>
            <div className="flex flex-wrap gap-3">
              {skillOptions.map((skill) => {
                const Icon = skill.icon;
                const isSelected = selectedSkill === skill.value;
                return (
                  <button
                    key={skill.value}
                    onClick={() => setSelectedSkill(skill.value)}
                    className={`group flex items-center gap-2.5 px-4 py-2.5 rounded-xl transition-all duration-300 ${
                      isSelected
                        ? `bg-gradient-to-r ${skill.color} text-white shadow-lg shadow-indigo-500/25 scale-105`
                        : 'bg-white border border-gray-200 text-gray-600 hover:border-indigo-300 hover:shadow-md hover:shadow-indigo-500/10'
                    }`}
                  >
                    <div className={`p-1.5 rounded-lg transition-colors ${isSelected ? 'bg-white/20' : skill.bgColor}`}>
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : ''}`} />
                    </div>
                    <span className="font-medium text-sm">{skill.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 类型和难度筛选 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 类型筛选 */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-5 bg-gradient-to-b from-amber-500 to-orange-500 rounded-full" />
                <label className="text-sm font-semibold text-gray-800">资源类型</label>
              </div>
              <div className="flex flex-wrap gap-2">
                {typeOptions.map((type) => {
                  const Icon = type.icon;
                  const isSelected = selectedType === type.value;
                  return (
                    <button
                      key={type.value}
                      onClick={() => setSelectedType(type.value)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                        isSelected
                          ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-orange-500/25'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {type.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 难度筛选 */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-5 bg-gradient-to-b from-emerald-500 to-teal-500 rounded-full" />
                <label className="text-sm font-semibold text-gray-800">难度等级</label>
              </div>
              <div className="flex flex-wrap gap-2">
                {levelOptions.map((level) => {
                  const isSelected = selectedLevel === level.value;
                  return (
                    <button
                      key={level.value}
                      onClick={() => setSelectedLevel(level.value)}
                      className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                        isSelected
                          ? `${level.color} text-white shadow-lg`
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {level.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 分隔线和统计 */}
          <div className="mt-8 pt-6 border-t border-gray-100">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/25">
                    {stats.total}
                  </div>
                  <span className="text-gray-600 font-medium">个精选资源</span>
                </div>
                <div className="hidden sm:flex items-center gap-3 text-sm">
                  <span className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-medium">课程 {stats.courses}</span>
                  <span className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 font-medium">书籍 {stats.books}</span>
                  <span className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-medium">资料 {stats.materials}</span>
                  <span className="px-3 py-1.5 rounded-lg bg-purple-50 text-purple-700 font-medium">工具 {stats.tools}</span>
                </div>
              </div>
              {(searchTerm || selectedSkill !== 'all' || selectedType !== 'all' || selectedLevel !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedSkill('all');
                    setSelectedType('all');
                    setSelectedLevel('all');
                  }}
                  className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium transition-colors px-4 py-2 rounded-xl hover:bg-indigo-50"
                >
                  <Filter className="w-4 h-4" />
                  清除全部筛选
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 热门推荐区域 */}
        {!searchTerm && selectedSkill === 'all' && selectedType === 'all' && selectedLevel === 'all' && hotResources.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center shadow-lg shadow-rose-500/25">
                  <Flame className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">热门推荐</h2>
                  <p className="text-sm text-gray-500">社区最受欢迎的学习资源</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">排序:</span>
                <div className="flex gap-2">
                  {sortOptions.map((option) => {
                    const Icon = option.icon;
                    const isActive = sortBy === option.value;
                    return (
                      <button
                        key={option.value}
                        onClick={() => setSortBy(option.value as typeof sortBy)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          isActive
                            ? 'bg-indigo-100 text-indigo-700'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 前三名特辑 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {hotResources.slice(0, 3).map((resource, index) => (
                <div
                  key={resource.id}
                  className={`relative group cursor-pointer transform transition-all duration-300 hover:-translate-y-2 ${
                    index === 0 ? 'md:-mt-4' : ''
                  }`}
                >
                  {/* 排名徽章 */}
                  <div className={`absolute -top-3 -left-3 z-20 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-lg ${
                    index === 0
                      ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-yellow-500/30'
                      : index === 1
                      ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white shadow-gray-400/30'
                      : 'bg-gradient-to-br from-amber-600 to-amber-700 text-white shadow-amber-600/30'
                  }`}>
                    {index === 0 ? <Crown className="w-5 h-5" /> : index + 1}
                  </div>

                  {/* 热门卡片 */}
                  <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-transparent hover:border-indigo-200">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={resource.thumbnail}
                        alt={resource.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <div className="flex items-center gap-2 text-white text-sm">
                          <span className="flex items-center gap-1 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-lg">
                            <Flame className="w-3.5 h-3.5 text-orange-400" />
                            {(resource.students || 0) >= 10000 ? `${((resource.students || 0) / 10000).toFixed(1)}万` : resource.students}人在学
                          </span>
                          <span className="flex items-center gap-1 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-lg">
                            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                            {resource.rating}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 line-clamp-1 mb-2 group-hover:text-indigo-600 transition-colors">
                        {resource.title}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-rose-500">¥{resource.price}</span>
                        <button className="text-sm text-indigo-600 font-medium hover:underline">
                          查看详情 →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 所有资源标题 */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              {searchTerm || selectedSkill !== 'all' || selectedType !== 'all' || selectedLevel !== 'all'
                ? '搜索结果'
                : '全部资源'}
            </h2>
          </div>

          {/* 排序选项 */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 hidden sm:inline">排序:</span>
            <div className="flex gap-2">
              {sortOptions.map((option) => {
                const Icon = option.icon;
                const isActive = sortBy === option.value;
                return (
                  <button
                    key={option.value}
                    onClick={() => setSortBy(option.value as typeof sortBy)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-indigo-100 text-indigo-700 shadow-sm'
                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 资源列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredResources.map((resource: Resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>

        {/* 空状态 */}
        {filteredResources.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <Filter className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">没有找到匹配的资源</h3>
            <p className="text-gray-500 mb-6 max-w-md mx-auto">尝试调整搜索条件或筛选选项，发现更多精彩内容</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedSkill('all');
                setSelectedType('all');
                setSelectedLevel('all');
              }}
              className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-indigo-500/25 transition-all hover:scale-105"
            >
              重置筛选条件
            </button>
          </div>
        )}
      </div>

      {/* 购物车 */}
      <Cart />
    </div>
  );
};

export default FeaturedResources;
