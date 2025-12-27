export type MembershipLevel = 'normal' | 'silver' | 'gold';

export interface Membership {
  id: string;
  userId: string;
  level: MembershipLevel;
  startDate: Date;
  endDate: Date;
  autoRenewal: boolean;
  isActive: boolean;
}

export interface MembershipBenefit {
  id: string;
  title: string;
  description: string;
  icon: string;
  availableFor: MembershipLevel[];
  highlighted?: boolean;
}

export interface MembershipPlan {
  id: string;
  name: string;
  level: MembershipLevel;
  price: number;
  duration: number; // 月份
  features: string[];
  recommended?: boolean;
  originalPrice?: number;
}