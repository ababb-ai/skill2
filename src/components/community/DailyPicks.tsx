'use client';

import React from 'react';
import { Sparkles, Eye, Heart, ChevronRight, Star } from 'lucide-react';

interface Pick {
  id: string;
  title: string;
  author: string;
  authorAvatar: string;
  image: string;
  views: number;
  likes: number;
  reason: string;
}

const DailyPicks: React.FC = () => {
  const picks: Pick[] = [
    {
      id: '1',
      title: '从零开始的 React 进阶之路',
      author: '前端小达人',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop',
      views: 3421,
      likes: 286,
      reason: '内容详实，案例丰富',
    },
    {
      id: '2',
      title: '极简主义UI设计作品集',
      author: '设计狮阿明',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
      views: 2156,
      likes: 342,
      reason: '设计感强，细节精致',
    },
    {
      id: '3',
      title: '30天吉他速成指南',
      author: '音乐制作人',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Leo',
      image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=300&fit=crop',
      views: 4532,
      likes: 567,
      reason: '教程清晰，适合新手',
    },
    {
      id: '4',
      title: 'Python数据分析实战项目',
      author: '数据科学家小王',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Data',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
      views: 5678,
      likes: 723,
      reason: '实战性强，代码规范',
    },
    {
      id: '5',
      title: '商业摄影构图技巧全解析',
      author: '摄影师老李',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Photo',
      image: 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=400&h=300&fit=crop',
      views: 3890,
      likes: 445,
      reason: '技巧实用，案例精美',
    },
    {
      id: '6',
      title: '日语N1备考攻略与心得',
      author: '语言学习家',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lang',
      image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=400&h=300&fit=crop',
      views: 6234,
      likes: 892,
      reason: '方法科学，干货满满',
    },
    {
      id: '7',
      title: '家常菜烹饪秘籍100道',
      author: '美食博主小红',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Cook',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
      views: 8901,
      likes: 1234,
      reason: '步骤详细，味道正宗',
    },
    {
      id: '8',
      title: '健身入门：科学训练计划',
      author: '健身教练阿强',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Gym',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop',
      views: 4567,
      likes: 678,
      reason: '科学安全，效果显著',
    },
  ];

  return (
    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl shadow-xl shadow-indigo-500/25 p-6 text-white overflow-hidden relative">
      {/* 装饰背景 */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative">
        {/* 头部 */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-yellow-300" />
            </div>
            <div>
              <h3 className="font-bold text-lg">每日精选</h3>
              <p className="text-sm text-indigo-100">编辑精心挑选的优质内容</p>
            </div>
          </div>
          <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-sm">
            <Star className="w-4 h-4 text-yellow-300" />
            <span>今日更新</span>
          </div>
        </div>

        {/* 精选列表 */}
        <div className="space-y-4">
          {picks.map((pick, index) => (
            <div
              key={pick.id}
              className="group flex items-center gap-4 p-3 rounded-2xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all cursor-pointer"
            >
              {/* 排名 */}
              <div className={`
                w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold shrink-0
                ${index === 0 ? 'bg-yellow-400 text-yellow-900' :
                  index === 1 ? 'bg-gray-300 text-gray-700' :
                  index === 2 ? 'bg-amber-600 text-white' : 'bg-white/20 text-white'}
              `}>
                {index + 1}
              </div>

              {/* 图片 */}
              <div className="relative w-20 h-16 rounded-xl overflow-hidden shrink-0">
                <img
                  src={pick.image}
                  alt={pick.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              {/* 信息 */}
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-white truncate mb-1 group-hover:text-yellow-200 transition-colors">
                  {pick.title}
                </h4>
                <div className="flex items-center gap-2 mb-1">
                  <img
                    src={pick.authorAvatar}
                    alt={pick.author}
                    className="w-4 h-4 rounded-full"
                  />
                  <span className="text-xs text-indigo-200">{pick.author}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-indigo-200">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {pick.views}
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="w-3 h-3" />
                    {pick.likes}
                  </span>
                </div>
              </div>

              {/* 推荐理由 */}
              <div className="hidden sm:block shrink-0">
                <span className="px-3 py-1.5 rounded-full bg-white/20 text-xs font-medium">
                  {pick.reason}
                </span>
              </div>

              {/* 箭头 */}
              <ChevronRight className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
            </div>
          ))}
        </div>

        {/* 底部 CTA */}
        <button className="w-full mt-6 py-3 rounded-xl bg-white text-indigo-600 font-semibold hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2 shadow-lg">
          查看全部精选
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default DailyPicks;
