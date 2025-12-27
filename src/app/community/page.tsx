'use client';

import React, { useState, useEffect } from 'react';
import WorkCard from '@/components/community/WorkCard';
import WorkUpload from '@/components/community/WorkUpload';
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
  Eye
} from 'lucide-react';

const CommunityPage: React.FC = () => {
  const { works, fetchWorks, isLoading, getWorksBySkill } = useCommunityStore();
  const [showUpload, setShowUpload] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredWorks, setFilteredWorks] = useState(works);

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
    
    setFilteredWorks(filtered);
  }, [selectedSkill, searchTerm, works, getWorksBySkill]);

  const skillOptions = [
    { value: 'all', label: '全部技能', icon: <Filter className="w-4 h-4" /> },
    { value: 'programming', label: '编程开发', icon: <Code className="w-4 h-4" /> },
    { value: 'design', label: '艺术设计', icon: <Palette className="w-4 h-4" /> },
    { value: 'music', label: '音乐演奏', icon: <Music className="w-4 h-4" /> },
    { value: 'language', label: '语言学习', icon: <Languages className="w-4 h-4" /> },
    { value: 'business', label: '商业技能', icon: <Briefcase className="w-4 h-4" /> },
    { value: 'cooking', label: '烹饪美食', icon: <ChefHat className="w-4 h-4" /> },
  ];

  const stats = {
    totalWorks: works.length,
    totalViews: works.reduce((sum, work) => sum + work.views, 0),
    totalLikes: works.reduce((sum, work) => sum + work.likes, 0),
    activeUsers: new Set(works.map(work => work.authorId)).size,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-4">技能社区</h1>
              <p className="text-xl text-blue-100 max-w-2xl">
                分享学习成果，展示个人作品，与志同道合的伙伴一起成长
              </p>
            </div>
            <button
              onClick={() => setShowUpload(true)}
              className="flex items-center gap-2 px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
            >
              <Plus className="w-5 h-5" />
              <span>发布作品</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* 统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">作品总数</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalWorks}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Code className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">总浏览量</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalViews.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Eye className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">获赞总数</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalLikes.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">活跃用户</p>
                <p className="text-2xl font-bold text-gray-900">{stats.activeUsers}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* 搜索和筛选 */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* 搜索框 */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索作品、作者或标签..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* 技能筛选 */}
            <div className="flex gap-2 flex-wrap">
              {skillOptions.map((skill) => (
                <button
                  key={skill.value}
                  onClick={() => setSelectedSkill(skill.value)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg border transition-colors ${
                    selectedSkill === skill.value
                      ? 'bg-blue-50 border-blue-500 text-blue-700'
                      : 'bg-white border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {skill.icon}
                  <span>{skill.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 筛选结果 */}
          <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
            <span>找到 {filteredWorks.length} 个作品</span>
            {(selectedSkill !== 'all' || searchTerm) && (
              <button
                onClick={() => {
                  setSelectedSkill('all');
                  setSearchTerm('');
                }}
                className="text-blue-600 hover:text-blue-700"
              >
                清除筛选
              </button>
            )}
          </div>
        </div>

        {/* 作品列表 */}
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md animate-pulse">
                <div className="h-64 bg-gray-200 rounded-t-xl"></div>
                <div className="p-6 space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="flex gap-4">
                    <div className="h-8 bg-gray-200 rounded w-16"></div>
                    <div className="h-8 bg-gray-200 rounded w-16"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredWorks.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredWorks.map((work) => (
              <WorkCard
                key={work.id}
                work={work}
                onUpdate={() => fetchWorks()}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Code className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {searchTerm || selectedSkill !== 'all' ? '没有找到匹配的作品' : '还没有作品发布'}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || selectedSkill !== 'all' 
                ? '尝试调整搜索条件或筛选选项' 
                : '成为第一个发布作品的人，分享你的学习成果'
              }
            </p>
            {(!searchTerm && selectedSkill === 'all') && (
              <button
                onClick={() => setShowUpload(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>发布第一个作品</span>
              </button>
            )}
          </div>
        )}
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