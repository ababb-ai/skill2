'use client';

import React, { useState, useEffect } from 'react';
import { useMembershipStore } from '@/store/useMembershipStore';
import { membershipConfig } from '@/data/membershipData';
import { Calendar, Clock, Crown, Zap } from 'lucide-react';

const MembershipCard: React.FC = () => {
  const { membership, getRemainingDays, isExpired } = useMembershipStore();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      if (!membership) return;
      
      const now = new Date().getTime();
      const endTime = membership.endDate.getTime();
      const difference = endTime - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [membership]);

  if (!membership) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="text-center py-8">
          <Crown className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">暂无会员信息</h3>
          <p className="text-gray-600 mb-6">加入会员，享受更多学习权益</p>
        </div>
      </div>
    );
  }

  const config = membershipConfig[membership.level];
  const expired = isExpired();

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-lg">
      {/* 背景渐变 */}
      <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient} opacity-90`}></div>
      
      {/* 装饰图案 */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>

      {/* 内容 */}
      <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-3 rounded-xl ${config.bgColor} ${config.borderColor} border-2`}>
                <Crown className={`w-6 h-6`} style={{ color: config.color }} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{config.name}</h3>
                <p className={`text-sm ${expired ? 'text-red-500' : 'text-gray-600'}`}>
                  {expired ? '已过期' : membership.isActive ? '有效中' : '已取消'}
                </p>
              </div>
            </div>
          </div>
          
          {membership.level === 'gold' && (
            <div className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold rounded-full">
              VIP
            </div>
          )}
        </div>

        {/* 有效期信息 */}
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-600" />
              <div>
                <p className="text-sm text-gray-600">有效期</p>
                <p className="font-semibold text-gray-900">
                  {membership.startDate.toLocaleDateString()} - {membership.endDate.toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          {/* 倒计时 */}
          {!expired && (
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">剩余时间</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{timeLeft.days}</div>
                  <div className="text-xs text-gray-600">天</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{timeLeft.hours}</div>
                  <div className="text-xs text-gray-600">时</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{timeLeft.minutes}</div>
                  <div className="text-xs text-gray-600">分</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{timeLeft.seconds}</div>
                  <div className="text-xs text-gray-600">秒</div>
                </div>
              </div>
            </div>
          )}

          {/* 自动续费状态 */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span className="text-sm text-gray-700">自动续费</span>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${
              membership.autoRenewal 
                ? 'bg-green-100 text-green-700' 
                : 'bg-gray-100 text-gray-600'
            }`}>
              {membership.autoRenewal ? '已开启' : '已关闭'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MembershipCard;