'use client';

import React from 'react';
import { Crown, TrendingUp, Award, Star } from 'lucide-react';

interface Creator {
  id: string;
  name: string;
  avatar: string;
  skill: string;
  works: number;
  followers: number;
  isTop?: boolean;
}

const HotCreators: React.FC = () => {
  const creators: Creator[] = [
    {
      id: '1',
      name: '设计达人小王',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
      skill: '艺术设计',
      works: 28,
      followers: 1250,
      isTop: true,
    },
    {
      id: '2',
      name: '程序猿阿明',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
      skill: '编程开发',
      works: 45,
      followers: 980,
    },
    {
      id: '3',
      name: '音乐制作人',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zack',
      skill: '音乐演奏',
      works: 16,
      followers: 756,
    },
    {
      id: '4',
      name: '美食博主小红',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bella',
      skill: '烹饪美食',
      works: 32,
      followers: 2100,
      isTop: true,
    },
    {
      id: '5',
      name: '语言学习家',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Leo',
      skill: '语言学习',
      works: 22,
      followers: 645,
    },
    {
      id: '6',
      name: '数据分析师阿伟',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DataWei',
      skill: '数据分析',
      works: 38,
      followers: 1890,
      isTop: true,
    },
    {
      id: '7',
      name: '健身教练小李',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=FitLi',
      skill: '运动健身',
      works: 45,
      followers: 2340,
    },
    {
      id: '8',
      name: '摄影师大刘',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=PhotoLiu',
      skill: '摄影摄像',
      works: 52,
      followers: 1567,
    },
    {
      id: '9',
      name: '烘焙达人小美',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=BakeMei',
      skill: '烘焙烹饪',
      works: 33,
      followers: 1123,
    },
    {
      id: '10',
      name: '写作教练老陈',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=WriteChen',
      skill: '写作创作',
      works: 41,
      followers: 876,
    },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg shadow-gray-200/50 border border-white/60 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/25">
            <Crown className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">热门创作者</h3>
            <p className="text-xs text-gray-500">本周最受关注的达人</p>
          </div>
        </div>
        <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors">
          查看全部
        </button>
      </div>

      <div className="space-y-4">
        {creators.map((creator, index) => (
          <div
            key={creator.id}
            className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-gray-50 transition-all duration-300 cursor-pointer"
          >
            {/* 排名 */}
            <div className={`
              w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold
              ${index < 3
                ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-500'
              }
            `}>
              {index + 1}
            </div>

            {/* 头像 */}
            <div className="relative">
              <img
                src={creator.avatar}
                alt={creator.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md group-hover:scale-105 transition-transform"
              />
              {creator.isTop && (
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-sm">
                  <Award className="w-3 h-3 text-white" />
                </div>
              )}
            </div>

            {/* 信息 */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-900 truncate">{creator.name}</span>
                {index < 2 && (
                  <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700 text-xs font-medium">
                    热门
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
                <span>{creator.skill}</span>
                <span className="w-1 h-1 rounded-full bg-gray-300" />
                <span>{creator.works} 作品</span>
              </div>
            </div>

            {/* 关注数 */}
            <div className="text-right">
              <div className="flex items-center gap-1 text-sm font-bold text-gray-900">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                {creator.followers >= 1000
                  ? (creator.followers / 1000).toFixed(1) + 'k'
                  : creator.followers
                }
              </div>
              <div className="text-xs text-gray-400">关注者</div>
            </div>
          </div>
        ))}
      </div>

      {/* 成为创作者 CTA */}
      <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-indigo-500/5 to-purple-500/5 border border-indigo-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Star className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 text-sm">成为创作者</h4>
            <p className="text-xs text-gray-500">分享作品，获得更多曝光</p>
          </div>
          <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-medium hover:shadow-lg hover:shadow-indigo-500/25 transition-all hover:scale-105">
            立即加入
          </button>
        </div>
      </div>
    </div>
  );
};

export default HotCreators;
