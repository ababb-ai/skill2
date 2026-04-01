'use client';

import React from 'react';
import { Hash, TrendingUp, Flame, Sparkles } from 'lucide-react';

interface Tag {
  id: string;
  name: string;
  count: number;
  trend: 'up' | 'hot' | 'new';
  color: string;
}

const TrendingTags: React.FC = () => {
  const tags: Tag[] = [
    { id: '1', name: 'React', count: 2341, trend: 'hot', color: 'from-blue-500 to-cyan-500' },
    { id: '2', name: 'UI设计', count: 1856, trend: 'up', color: 'from-pink-500 to-rose-500' },
    { id: '3', name: '吉他入门', count: 1243, trend: 'up', color: 'from-violet-500 to-purple-500' },
    { id: '4', name: '英语口语', count: 987, trend: 'new', color: 'from-emerald-500 to-teal-500' },
    { id: '5', name: 'Python', count: 2156, trend: 'hot', color: 'from-amber-500 to-orange-500' },
    { id: '6', name: '美食摄影', count: 756, trend: 'up', color: 'from-red-500 to-pink-500' },
    { id: '7', name: '商务演讲', count: 543, trend: 'new', color: 'from-indigo-500 to-blue-500' },
    { id: '8', name: '插画创作', count: 1123, trend: 'hot', color: 'from-fuchsia-500 to-purple-500' },
    { id: '9', name: '机器学习', count: 1876, trend: 'hot', color: 'from-green-500 to-emerald-500' },
    { id: '10', name: '摄影后期', count: 923, trend: 'up', color: 'from-cyan-500 to-blue-500' },
    { id: '11', name: '日语学习', count: 1456, trend: 'up', color: 'from-red-500 to-orange-500' },
    { id: '12', name: '健身打卡', count: 2134, trend: 'hot', color: 'from-lime-500 to-green-500' },
    { id: '13', name: '烘焙教程', count: 678, trend: 'new', color: 'from-yellow-500 to-amber-500' },
    { id: '14', name: '视频剪辑', count: 1567, trend: 'up', color: 'from-purple-500 to-indigo-500' },
    { id: '15', name: '写作技巧', count: 834, trend: 'new', color: 'from-teal-500 to-cyan-500' },
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'hot':
        return <Flame className="w-3 h-3 text-orange-500" />;
      case 'up':
        return <TrendingUp className="w-3 h-3 text-emerald-500" />;
      case 'new':
        return <Sparkles className="w-3 h-3 text-blue-500" />;
      default:
        return null;
    }
  };

  const getTrendLabel = (trend: string) => {
    switch (trend) {
      case 'hot':
        return '热门';
      case 'up':
        return '上升';
      case 'new':
        return '新话题';
      default:
        return '';
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg shadow-gray-200/50 border border-white/60 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center shadow-lg shadow-pink-500/25">
            <Hash className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">热门话题</h3>
            <p className="text-xs text-gray-500">发现 trending 内容</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag.id}
            className="group flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-50 hover:bg-gradient-to-r hover:from-gray-800 hover:to-gray-900 transition-all duration-300 border border-transparent hover:border-gray-700"
          >
            <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${tag.color}`} />
            <span className="font-medium text-gray-700 group-hover:text-white transition-colors text-sm">
              {tag.name}
            </span>
            <span className="flex items-center gap-1 text-xs text-gray-400 group-hover:text-gray-300">
              {getTrendIcon(tag.trend)}
              {(tag.count / 1000).toFixed(1)}k
            </span>
          </button>
        ))}
      </div>

      {/* 趋势说明 */}
      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Flame className="w-3 h-3 text-orange-500" />
            <span>热门</span>
          </div>
          <div className="flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-emerald-500" />
            <span>上升</span>
          </div>
          <div className="flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-blue-500" />
            <span>新话题</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendingTags;
