'use client';

import React, { useState, useMemo, useEffect } from 'react';
import ResourceCard from '@/components/resources/ResourceCard';
import Cart from '@/components/cart/Cart';
import { Resource } from '@/types/resource';
import { useResourceStore } from '@/store/useResourceStore';
import { Filter, Search, Book, Package, Wrench, Code, Palette, Music, Languages, Briefcase, ChefHat } from 'lucide-react';

const FeaturedResources: React.FC = () => {
  const { resources, fetchResources, isLoading } = useResourceStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  useEffect(() => {
    fetchResources();
  }, [fetchResources]);

  // 技能选项
  const skillOptions = [
    { value: 'all', label: '全部技能', icon: <Book className="w-4 h-4" /> },
    { value: 'programming', label: '编程开发', icon: <Code className="w-4 h-4" /> },
    { value: 'design', label: '艺术设计', icon: <Palette className="w-4 h-4" /> },
    { value: 'music', label: '音乐演奏', icon: <Music className="w-4 h-4" /> },
    { value: 'language', label: '语言学习', icon: <Languages className="w-4 h-4" /> },
    { value: 'business', label: '商业技能', icon: <Briefcase className="w-4 h-4" /> },
    { value: 'cooking', label: '烹饪美食', icon: <ChefHat className="w-4 h-4" /> },
  ];

  // 类型选项
  const typeOptions = [
    { value: 'all', label: '全部类型' },
    { value: 'course', label: '课程' },
    { value: 'book', label: '书籍' },
    { value: 'material', label: '资料' },
    { value: 'tool', label: '工具' },
  ];

  // 难度选项
  const levelOptions = [
    { value: 'all', label: '全部难度' },
    { value: 'beginner', label: '入门' },
    { value: 'intermediate', label: '进阶' },
    { value: 'advanced', label: '高级' },
  ];

  // 过滤资源
  const filteredResources = useMemo(() => {
    return resources.filter((resource: Resource) => {
      const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesSkill = selectedSkill === 'all' || resource.skill === selectedSkill;
      const matchesType = selectedType === 'all' || resource.type === selectedType;
      const matchesLevel = selectedLevel === 'all' || resource.level === selectedLevel;

      return matchesSearch && matchesSkill && matchesType && matchesLevel;
    });
  }, [searchTerm, selectedSkill, selectedType, selectedLevel]);

  // 统计数据
  const stats = useMemo(() => {
    const stats = {
      total: filteredResources.length,
      courses: filteredResources.filter(r => r.type === 'course').length,
      books: filteredResources.filter(r => r.type === 'book').length,
      materials: filteredResources.filter(r => r.type === 'material').length,
      tools: filteredResources.filter(r => r.type === 'tool').length,
    };
    return stats;
  }, [filteredResources]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">精选学习资源</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              精选优质学习资源，涵盖八大技能领域，助你快速成长
            </p>
          </div>
        </div>
      </div>

      {/* 搜索和筛选 */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          {/* 搜索框 */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="搜索课程、书籍、工具、资料..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* 筛选选项 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {/* 技能筛选 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">技能领域</label>
              <div className="grid grid-cols-2 gap-2">
                {skillOptions.map((skill) => (
                  <button
                    key={skill.value}
                    onClick={() => setSelectedSkill(skill.value)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors ${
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

            {/* 类型筛选 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">资源类型</label>
              <div className="grid grid-cols-2 gap-2">
                {typeOptions.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setSelectedType(type.value)}
                    className={`px-3 py-2 rounded-lg border text-sm transition-colors ${
                      selectedType === type.value
                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                        : 'bg-white border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 难度筛选 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">难度等级</label>
              <div className="grid grid-cols-2 gap-2">
                {levelOptions.map((level) => (
                  <button
                    key={level.value}
                    onClick={() => setSelectedLevel(level.value)}
                    className={`px-3 py-2 rounded-lg border text-sm transition-colors ${
                      selectedLevel === level.value
                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                        : 'bg-white border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 统计信息 */}
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div className="flex items-center gap-6">
              <span>找到 <strong>{stats.total}</strong> 个资源</span>
              <div className="flex items-center gap-4">
                <span>课程: {stats.courses}</span>
                <span>书籍: {stats.books}</span>
                <span>资料: {stats.materials}</span>
                <span>工具: {stats.tools}</span>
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
                className="text-blue-600 hover:text-blue-700"
              >
                清除筛选
              </button>
            )}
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
          <div className="text-center py-16">
            <Filter className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">没有找到匹配的资源</h3>
            <p className="text-gray-600 mb-4">尝试调整搜索条件或筛选选项</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedSkill('all');
                setSelectedType('all');
                setSelectedLevel('all');
              }}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              重置筛选
            </button>
          </div>
        )}
      </div>

      {/* 购物车 - 固定在右上角 */}
      <Cart />
    </div>
  );
};

export default FeaturedResources;