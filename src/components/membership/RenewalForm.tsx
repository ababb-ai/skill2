'use client';

import React, { useState } from 'react';
import { useMembershipStore } from '@/store/useMembershipStore';
import { membershipPlans } from '@/data/membershipData';
import { MembershipLevel } from '@/types/membership';
import { CreditCard, Shield, Star, Crown, Check, ArrowRight, Loader2 } from 'lucide-react';

const RenewalForm: React.FC = () => {
  const { membership, upgradeMembership, toggleAutoRenewal, isLoading } = useMembershipStore();
  const [selectedPlan, setSelectedPlan] = useState<string>('');
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'alipay' | 'wechat' | 'card'>('alipay');

  const currentLevel = membership?.level || 'normal';

  const handleUpgrade = async () => {
    if (!selectedPlan) return;

    try {
      const plan = membershipPlans.find(p => p.id === selectedPlan);
      if (plan) {
        await upgradeMembership(plan.level as MembershipLevel, plan.duration);
        setShowPayment(false);
        setSelectedPlan('');
      }
    } catch (error) {
      console.error('升级失败:', error);
    }
  };

  const handleToggleAutoRenewal = async () => {
    try {
      await toggleAutoRenewal();
    } catch (error) {
      console.error('切换自动续费失败:', error);
    }
  };

  const getUpgradePlans = () => {
    return membershipPlans.filter(plan => plan.level !== currentLevel);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">续费升级</h3>
        {membership && (
          <button
            onClick={handleToggleAutoRenewal}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50"
          >
            <Shield className="w-4 h-4" />
            <span className="text-sm font-medium">
              自动续费: {membership.autoRenewal ? '已开启' : '已关闭'}
            </span>
          </button>
        )}
      </div>

      {!showPayment ? (
        <div className="space-y-4">
          <div className="grid gap-4">
            {getUpgradePlans().map((plan) => {
              const isUpgrade = 
                (currentLevel === 'normal' && plan.level !== 'normal') ||
                (currentLevel === 'silver' && plan.level === 'gold');

              const getIcon = () => {
                switch (plan.level) {
                  case 'silver': return <Star className="w-6 h-6" />;
                  case 'gold': return <Crown className="w-6 h-6" />;
                  default: return <CreditCard className="w-6 h-6" />;
                }
              };

              const getGradient = () => {
                switch (plan.level) {
                  case 'silver': return 'from-gray-400 to-gray-600';
                  case 'gold': return 'from-yellow-400 to-orange-500';
                  default: return 'from-blue-500 to-purple-600';
                }
              };

              return (
                <div
                  key={plan.id}
                  className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-200 ${
                    selectedPlan === plan.id
                      ? 'border-blue-500 bg-blue-50'
                      : plan.recommended
                      ? 'border-yellow-400 bg-yellow-50 hover:bg-yellow-100'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${getGradient()} text-white`}>
                        {getIcon()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-gray-900">{plan.name}</h4>
                          {plan.recommended && (
                            <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                              推荐
                            </span>
                          )}
                          {isUpgrade && (
                            <span className="px-2 py-0.5 bg-green-500 text-white text-xs rounded-full">
                              升级
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          {plan.duration}个月有效期
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-gray-900">¥{plan.price}</span>
                        {plan.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">¥{plan.originalPrice}</span>
                        )}
                      </div>
                      {plan.originalPrice && (
                        <p className="text-xs text-green-600">
                          省¥{plan.originalPrice - plan.price}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 功能列表 */}
                  <div className="mt-4">
                    <div className="text-sm text-gray-600 mb-2">包含权益:</div>
                    <div className="grid grid-cols-1 gap-1">
                      {plan.features.slice(0, 3).map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <Check className="w-3 h-3 text-green-500" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                      {plan.features.length > 3 && (
                        <div className="text-sm text-gray-500">
                          等 {plan.features.length} 项权益...
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 选中标记 */}
                  {selectedPlan === plan.id && (
                    <div className="mt-4 flex items-center gap-2 text-blue-600">
                      <Check className="w-5 h-5" />
                      <span className="text-sm font-medium">已选择</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 操作按钮 */}
          <div className="pt-4">
            <button
              onClick={() => selectedPlan && setShowPayment(true)}
              disabled={!selectedPlan || isLoading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>立即{currentLevel === 'normal' ? '开通' : '升级'}</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* 选择计划确认 */}
          <div className="p-4 bg-blue-50 rounded-xl">
            <h4 className="font-semibold text-gray-900 mb-2">确认选择</h4>
            {selectedPlan && (() => {
              const plan = membershipPlans.find(p => p.id === selectedPlan);
              return plan ? (
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">套餐名称:</span>
                    <span className="font-medium">{plan.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">有效期:</span>
                    <span className="font-medium">{plan.duration}个月</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">价格:</span>
                    <span className="font-bold text-lg text-blue-600">¥{plan.price}</span>
                  </div>
                </div>
              ) : null;
            })()}
          </div>

          {/* 支付方式选择 */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">选择支付方式</h4>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setPaymentMethod('alipay')}
                className={`p-4 border-2 rounded-lg transition-all duration-200 ${
                  paymentMethod === 'alipay'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl mb-2">💰</div>
                <div className="text-sm font-medium">支付宝</div>
              </button>
              
              <button
                onClick={() => setPaymentMethod('wechat')}
                className={`p-4 border-2 rounded-lg transition-all duration-200 ${
                  paymentMethod === 'wechat'
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl mb-2">💚</div>
                <div className="text-sm font-medium">微信支付</div>
              </button>
              
              <button
                onClick={() => setPaymentMethod('card')}
                className={`p-4 border-2 rounded-lg transition-all duration-200 ${
                  paymentMethod === 'card'
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <CreditCard className="w-8 h-8 mx-auto mb-2" />
                <div className="text-sm font-medium">银行卡</div>
              </button>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setShowPayment(false)}
              className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              返回修改
            </button>
            
            <button
              onClick={handleUpgrade}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white font-medium rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-200 disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>确认支付</span>
                  <CreditCard className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RenewalForm;