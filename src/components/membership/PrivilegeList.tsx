'use client';

import React, { useState } from 'react';
import { membershipBenefits } from '@/data/membershipData';
import { useMembershipStore } from '@/store/useMembershipStore';
import { Info, Check, X, Lock } from 'lucide-react';

const PrivilegeList: React.FC = () => {
  const { membership } = useMembershipStore();
  const [selectedBenefit, setSelectedBenefit] = useState<string | null>(null);

  const getBenefitStatus = (availableFor: string[]) => {
    if (!membership) return { available: false, locked: true };
    
    const isAvailable = availableFor.includes(membership.level);
    return { available: isAvailable, locked: !isAvailable };
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-6">会员权益</h3>
      
      <div className="space-y-3">
        {membershipBenefits.map((benefit) => {
          const { available, locked } = getBenefitStatus(benefit.availableFor);
          
          return (
            <div
              key={benefit.id}
              className={`border rounded-xl p-4 transition-all duration-200 ${
                available 
                  ? 'border-green-200 bg-green-50 hover:bg-green-100' 
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div className={`text-2xl ${locked ? 'grayscale opacity-50' : ''}`}>
                    {benefit.icon}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={`font-semibold ${
                        available ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {benefit.title}
                      </h4>
                      
                      {benefit.highlighted && (
                        <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                          热门
                        </span>
                      )}
                    </div>
                    
                    <p className={`text-sm ${
                      available ? 'text-gray-600' : 'text-gray-400'
                    }`}>
                      {benefit.description}
                    </p>

                    {/* 可用等级标签 */}
                    <div className="flex items-center gap-2 mt-2">
                      {benefit.availableFor.map((level) => (
                        <span
                          key={level}
                          className={`px-2 py-1 text-xs rounded-full ${
                            level === 'normal' ? 'bg-gray-100 text-gray-600' :
                            level === 'silver' ? 'bg-gray-200 text-gray-700' :
                            level === 'gold' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {level === 'normal' ? '普通' : level === 'silver' ? '白银' : level === 'gold' ? '黄金' : level}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {available ? (
                    <div className="flex items-center gap-1 text-green-600">
                      <Check className="w-5 h-5" />
                      <span className="text-sm font-medium">已享</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-gray-400">
                      <Lock className="w-4 h-4" />
                      <span className="text-sm">未开通</span>
                    </div>
                  )}
                  
                  <button
                    onClick={() => setSelectedBenefit(
                      selectedBenefit === benefit.id ? null : benefit.id
                    )}
                    className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    <Info className={`w-4 h-4 ${
                      available ? 'text-green-600' : 'text-gray-400'
                    }`} />
                  </button>
                </div>
              </div>

              {/* 详细信息展开 */}
              {selectedBenefit === benefit.id && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-semibold text-gray-900 mb-2">权益详情</h5>
                    <p className="text-sm text-gray-600 mb-3">
                      {benefit.description}
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-700">适用会员：</span>
                        <div className="flex gap-1">
                          {benefit.availableFor.map((level) => (
                            <span
                              key={level}
                              className={`px-2 py-1 text-xs rounded ${
                                level === 'normal' ? 'bg-gray-100 text-gray-600' :
                                level === 'silver' ? 'bg-gray-200 text-gray-700' :
                                level === 'gold' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {level === 'normal' ? '普通' : level === 'silver' ? '白银' : level === 'gold' ? '黄金' : level}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-700">当前状态：</span>
                        <span className={`text-sm font-medium ${
                          available ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {available ? '✅ 可享受' : '❌ 不可享受'}
                        </span>
                      </div>
                      
                      {!available && membership && (
                        <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                          <p className="text-sm text-blue-700">
                            💡 升级到更高会员等级即可享受此权益
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 底部提示 */}
      {membership && membership.level === 'normal' && (
        <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              💎
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">升级会员，解锁更多权益</p>
              <p className="text-sm text-gray-600">白银和黄金会员可享受更多专属权益</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrivilegeList;