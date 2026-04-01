'use client';

import React from 'react';
import { Trophy, Clock, Users, ChevronRight, Flame, Target, Star } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  description: string;
  type: 'challenge' | 'activity' | 'contest';
  participants: number;
  daysLeft: number;
  reward: string;
  cover: string;
}

const CommunityEvents: React.FC = () => {
  const events: Event[] = [
    {
      id: '1',
      title: '30天编程打卡挑战',
      description: '每天坚持编程，记录学习笔记，赢取精美礼品',
      type: 'challenge',
      participants: 1256,
      daysLeft: 12,
      reward: '¥500 课程代金券',
      cover: 'from-indigo-500 to-purple-600',
    },
    {
      id: '2',
      title: '设计作品征集赛',
      description: '展示你的创意设计，优秀作品将获得首页推荐',
      type: 'contest',
      participants: 892,
      daysLeft: 5,
      reward: 'Pro 会员年卡',
      cover: 'from-pink-500 to-rose-600',
    },
    {
      id: '3',
      title: '新年摄影大赛',
      description: '用镜头记录新年美好瞬间',
      type: 'activity',
      participants: 2341,
      daysLeft: 18,
      reward: '专业相机一台',
      cover: 'from-amber-500 to-orange-600',
    },
    {
      id: '4',
      title: 'Python数据分析实战营',
      description: '7天掌握数据分析核心技能，完成实战项目',
      type: 'challenge',
      participants: 2156,
      daysLeft: 8,
      reward: '数据分析证书',
      cover: 'from-blue-500 to-cyan-600',
    },
    {
      id: '5',
      title: '吉他弹唱大赛',
      description: '展示你的音乐才华，赢取专业吉他设备',
      type: 'contest',
      participants: 1567,
      daysLeft: 15,
      reward: '品牌吉他一把',
      cover: 'from-violet-500 to-purple-600',
    },
    {
      id: '6',
      title: '日语能力考冲刺班',
      description: 'N1/N2备考经验分享，高分学员心得交流',
      type: 'activity',
      participants: 987,
      daysLeft: 22,
      reward: '日语学习资料包',
      cover: 'from-red-500 to-pink-600',
    },
    {
      id: '7',
      title: '21天健身蜕变计划',
      description: '科学训练+饮食指导，见证身体变化',
      type: 'challenge',
      participants: 3421,
      daysLeft: 3,
      reward: '健身装备套装',
      cover: 'from-lime-500 to-green-600',
    },
    {
      id: '8',
      title: '美食摄影挑战赛',
      description: '用镜头记录美食，分享烹饪与摄影技巧',
      type: 'contest',
      participants: 1234,
      daysLeft: 10,
      reward: '美食摄影课程',
      cover: 'from-orange-500 to-red-600',
    },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'challenge':
        return <Target className="w-4 h-4" />;
      case 'contest':
        return <Trophy className="w-4 h-4" />;
      case 'activity':
        return <Star className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'challenge':
        return '挑战赛';
      case 'contest':
        return '比赛';
      case 'activity':
        return '活动';
      default:
        return '';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'challenge':
        return 'bg-indigo-100 text-indigo-700';
      case 'contest':
        return 'bg-amber-100 text-amber-700';
      case 'activity':
        return 'bg-emerald-100 text-emerald-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg shadow-gray-200/50 border border-white/60 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/25">
            <Trophy className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">社区活动</h3>
            <p className="text-xs text-gray-500">参与活动赢取奖励</p>
          </div>
        </div>
        <button className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors">
          全部活动
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-4">
        {events.map((event) => (
          <div
            key={event.id}
            className="group relative overflow-hidden rounded-2xl cursor-pointer"
          >
            {/* 背景渐变 */}
            <div className={`absolute inset-0 bg-gradient-to-r ${event.cover} opacity-10 group-hover:opacity-20 transition-opacity`} />

            {/* 内容 */}
            <div className="relative p-5 border border-gray-100 rounded-2xl hover:border-gray-200 transition-colors bg-white/50">
              <div className="flex items-start gap-4">
                {/* 左侧图标 */}
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${event.cover} flex items-center justify-center text-white shadow-lg shrink-0`}>
                  {getTypeIcon(event.type)}
                </div>

                {/* 信息 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-gray-900 truncate">{event.title}</h4>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getTypeColor(event.type)}`}>
                      {getTypeLabel(event.type)}
                    </span>
                    {event.daysLeft <= 7 && (
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-100 text-red-600 text-xs font-medium">
                        <Flame className="w-3 h-3" />
                        即将截止
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-gray-500 mb-3 line-clamp-1">
                    {event.description}
                  </p>

                  {/* 统计 */}
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      {event.participants} 人参与
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      剩余 {event.daysLeft} 天
                    </span>
                  </div>
                </div>

                {/* 奖励 */}
                <div className="hidden sm:block text-right shrink-0">
                  <div className="text-xs text-gray-400 mb-1">奖励</div>
                  <div className="text-sm font-bold text-amber-600">{event.reward}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 发起活动 CTA */}
      <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-bold mb-1">有想法？来发起活动！</h4>
            <p className="text-sm text-indigo-100">创建属于你的社区活动，聚集志同道合的伙伴</p>
          </div>
          <button className="px-5 py-2.5 rounded-xl bg-white text-indigo-600 font-semibold hover:bg-indigo-50 transition-colors shadow-lg">
            发起活动
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommunityEvents;
