'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Membership, MembershipLevel } from '@/types/membership';

interface MembershipStore {
  membership: Membership | null;
  isLoading: boolean;
  
  setMembership: (membership: Membership) => void;
  upgradeMembership: (newLevel: MembershipLevel, duration: number) => Promise<void>;
  cancelMembership: () => Promise<void>;
  toggleAutoRenewal: () => Promise<void>;
  checkMembershipStatus: () => Promise<void>;
  getRemainingDays: () => number;
  isExpired: () => boolean;
}

// 模拟的会员数据
const mockMembership: Membership = {
  id: 'mem_001',
  userId: 'user_001',
  level: 'normal',
  startDate: new Date('2024-01-01'),
  endDate: new Date('2025-12-31'),
  autoRenewal: false,
  isActive: true,
};

export const useMembershipStore = create<MembershipStore>()(
  persist(
    (set, get) => ({
      membership: null,
      isLoading: false,

      setMembership: (membership: Membership) => {
        set({ membership });
      },

      upgradeMembership: async (newLevel: MembershipLevel, duration: number) => {
        set({ isLoading: true });
        try {
          // 模拟API调用
          await new Promise(resolve => setTimeout(resolve, 1500));
          
          const { membership } = get();
          if (membership) {
            const updatedMembership: Membership = {
              ...membership,
              level: newLevel,
              startDate: new Date(),
              endDate: new Date(Date.now() + duration * 30 * 24 * 60 * 60 * 1000),
              isActive: true,
            };
            set({ membership: updatedMembership });
          }
        } catch (error) {
          console.error('升级会员失败:', error);
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      cancelMembership: async () => {
        set({ isLoading: true });
        try {
          await new Promise(resolve => setTimeout(resolve, 1000));
          const { membership } = get();
          if (membership) {
            const updatedMembership: Membership = {
              ...membership,
              isActive: false,
              autoRenewal: false,
            };
            set({ membership: updatedMembership });
          }
        } catch (error) {
          console.error('取消会员失败:', error);
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      toggleAutoRenewal: async () => {
        set({ isLoading: true });
        try {
          await new Promise(resolve => setTimeout(resolve, 500));
          const { membership } = get();
          if (membership) {
            const updatedMembership: Membership = {
              ...membership,
              autoRenewal: !membership.autoRenewal,
            };
            set({ membership: updatedMembership });
          }
        } catch (error) {
          console.error('切换自动续费失败:', error);
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      checkMembershipStatus: async () => {
        set({ isLoading: true });
        try {
          await new Promise(resolve => setTimeout(resolve, 500));
          // 模拟检查会员状态
          const { membership } = get();
          if (!membership) {
            set({ membership: mockMembership });
          }
        } catch (error) {
          console.error('检查会员状态失败:', error);
        } finally {
          set({ isLoading: false });
        }
      },

      getRemainingDays: () => {
        const { membership } = get();
        if (!membership) return 0;
        
        const now = new Date();
        const endTime = membership.endDate.getTime();
        const remainingTime = endTime - now.getTime();
        return Math.max(0, Math.ceil(remainingTime / (1000 * 60 * 60 * 24)));
      },

      isExpired: () => {
        const { membership } = get();
        if (!membership) return true;
        return new Date() > membership.endDate;
      },
    }),
    {
      name: 'membership-storage',
      partialize: (state) => ({ membership: state.membership }),
    }
  )
);

// 初始化时检查会员状态
if (typeof window !== 'undefined') {
  const { checkMembershipStatus } = useMembershipStore.getState();
  checkMembershipStatus();
}