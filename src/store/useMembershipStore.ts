'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Membership, MembershipLevel } from '@/types/membership';
import { request } from '@/lib/request';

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
          // 这里可以调用 /api/usermemberships/add 或 update，先前端模拟并保存
          const { membership } = get();
          
          const payload = {
            userid: 'current_user',
            planid: newLevel,
            status: 'active'
          };
          
          await request('/usermemberships/add', {
            method: 'POST',
            body: JSON.stringify(payload)
          });
          
          const updatedMembership: Membership = {
            ...(membership || { id: 'mem_new', userId: 'current_user', autoRenewal: false }),
            level: newLevel,
            startDate: new Date(),
            endDate: new Date(Date.now() + duration * 30 * 24 * 60 * 60 * 1000),
            isActive: true,
          };
          set({ membership: updatedMembership });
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
          const { membership } = get();
          if (membership) {
            // 假设我们调用 update 接口
            await request('/usermemberships/update', {
              method: 'POST',
              body: JSON.stringify({ id: membership.id, status: 'cancelled' })
            }).catch(() => {}); // 忽略可能的报错，保证前端状态更新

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
          const res: any = await request('/usermemberships/list/page?current=1&size=1');
          if (res && res.records && res.records.length > 0) {
            const record = res.records[0];
            set({
              membership: {
                id: record.id,
                userId: record.userid,
                level: (record.planid as MembershipLevel) || 'normal',
                startDate: record.startdate ? new Date(record.startdate) : new Date(),
                endDate: record.enddate ? new Date(record.enddate) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
                autoRenewal: false,
                isActive: record.status !== 'cancelled'
              }
            });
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
        const endTime = new Date(membership.endDate).getTime();
        const remainingTime = endTime - now.getTime();
        return Math.max(0, Math.ceil(remainingTime / (1000 * 60 * 60 * 24)));
      },

      isExpired: () => {
        const { membership } = get();
        if (!membership) return true;
        return new Date() > new Date(membership.endDate);
      },
    }),
    {
      name: 'membership-storage',
      skipHydration: true,
    }
  )
);

// 初始化时检查会员状态
if (typeof window !== 'undefined') {
  // 延迟执行避免hydration mismatch
  setTimeout(() => {
    useMembershipStore.getState().checkMembershipStatus();
  }, 0);
}