'use client';

import React, { useState } from 'react';
import { BookOpen, Lightbulb, Users, MessageSquare, X, ChevronRight } from 'lucide-react';

const CommunityGuide: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      icon: BookOpen,
      title: '分享作品',
      description: '发布你的学习成果，获得社区反馈',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Users,
      title: '互动交流',
      description: '评论点赞，与其他创作者交流心得',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Lightbulb,
      title: '参与活动',
      description: '加入挑战赛，赢取丰厚奖励',
      color: 'from-amber-500 to-orange-500',
    },
    {
      icon: MessageSquare,
      title: '结识同好',
      description: '关注感兴趣的创作者，建立联系',
      color: 'from-violet-500 to-purple-500',
    },
  ];

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-3xl border border-indigo-100 p-6 relative overflow-hidden">
      {/* 装饰 */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-200/30 rounded-full blur-2xl" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-pink-200/30 rounded-full blur-2xl" />

      <div className="relative">
        {/* 头部 */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              👋 欢迎来到技能社区！
            </h3>
            <p className="text-gray-600">
              这里是展示才华、交流学习的平台，4个步骤帮你快速融入
            </p>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="p-2 hover:bg-white/50 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* 步骤 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index <= currentStep;
            return (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`relative p-4 rounded-2xl text-left transition-all duration-300 ${
                  isActive
                    ? 'bg-white shadow-lg scale-105'
                    : 'bg-white/50 hover:bg-white/80'
                }`}
              >
                {/* 序号 */}
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold mb-3 ${
                    isActive
                      ? `bg-gradient-to-br ${step.color} text-white`
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {index + 1}
                </div>

                <h4 className="font-semibold text-gray-900 mb-1">{step.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {step.description}
                </p>

                {/* 连接线 */}
                {index < steps.length - 1 && (
                  <div
                    className={`hidden lg:block absolute top-8 -right-2 w-4 h-0.5 ${
                      index < currentStep ? 'bg-indigo-400' : 'bg-gray-200'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* 底部行动 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <div className="flex -space-x-2">
              {[
                'https://api.dicebear.com/7.x/avataaars/svg?seed=1',
                'https://api.dicebear.com/7.x/avataaars/svg?seed=2',
                'https://api.dicebear.com/7.x/avataaars/svg?seed=3',
              ].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className="w-8 h-8 rounded-full border-2 border-white"
                />
              ))}
            </div>
            <span>已有 12,580+ 创作者加入</span>
          </div>

          <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:shadow-lg hover:shadow-indigo-500/25 transition-all hover:scale-105">
            开始探索
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommunityGuide;
