import { MembershipBenefit, MembershipPlan } from '@/types/membership';

export const membershipBenefits: MembershipBenefit[] = [
  {
    id: 'benefit_001',
    title: '无限学习资源',
    description: '访问所有精选课程、书籍、资料和工具，不限次数下载使用',
    icon: '📚',
    availableFor: ['silver', 'gold'],
    highlighted: true,
  },
  {
    id: 'benefit_002',
    title: 'AI智能学习助手',
    description: '24/7 AI导师陪伴，个性化学习计划制定，实时答疑解惑',
    icon: '🤖',
    availableFor: ['gold'],
    highlighted: true,
  },
  {
    id: 'benefit_003',
    title: '专属学习社群',
    description: '加入VIP学习群，与行业专家和优秀学员交流互动',
    icon: '👥',
    availableFor: ['silver', 'gold'],
  },
  {
    id: 'benefit_004',
    title: '优先技术支持',
    description: '7×24小时专属客服，技术问题优先响应和解决',
    icon: '🛠️',
    availableFor: ['silver', 'gold'],
  },
  {
    id: 'benefit_005',
    title: '学习进度分析',
    description: '详细的学习数据报告，智能推荐学习路径和优化建议',
    icon: '📊',
    availableFor: ['silver', 'gold'],
  },
  {
    id: 'benefit_006',
    title: '证书认证',
    description: '完成课程获得官方认证证书，提升职业竞争力',
    icon: '🏆',
    availableFor: ['gold'],
  },
  {
    id: 'benefit_007',
    title: '线下活动优先参与',
    description: '优先参与线下沙龙、研讨会和行业交流活动',
    icon: '🎯',
    availableFor: ['gold'],
  },
  {
    id: 'benefit_008',
    title: '学习资料备份',
    description: '学习记录和资料云端永久保存，随时查看复习',
    icon: '☁️',
    availableFor: ['normal', 'silver', 'gold'],
  },
  {
    id: 'benefit_009',
    title: '基础课程访问',
    description: '免费学习所有入门级课程，掌握基础技能',
    icon: '🎓',
    availableFor: ['normal', 'silver', 'gold'],
  },
  {
    id: 'benefit_010',
    title: '社区基本权限',
    description: '在社区发帖、评论、点赞，参与讨论交流',
    icon: '💬',
    availableFor: ['normal', 'silver', 'gold'],
  },
];

export const membershipPlans: MembershipPlan[] = [
  {
    id: 'plan_normal',
    name: '普通会员',
    level: 'normal',
    price: 0,
    duration: 12,
    features: [
      '基础课程访问',
      '学习资料备份',
      '社区基本权限',
      '基础学习分析',
    ],
  },
  {
    id: 'plan_silver',
    name: '白银会员',
    level: 'silver',
    price: 298,
    originalPrice: 398,
    duration: 12,
    features: [
      '普通会员全部权益',
      '无限学习资源',
      '专属学习社群',
      '优先技术支持',
      '学习进度分析',
      '专属会员标识',
    ],
    recommended: true,
  },
  {
    id: 'plan_gold',
    name: '黄金会员',
    level: 'gold',
    price: 598,
    originalPrice: 798,
    duration: 12,
    features: [
      '白银会员全部权益',
      'AI智能学习助手',
      '证书认证',
      '线下活动优先参与',
      '1对1学习指导',
      '专属客服经理',
      '学习成果认证',
    ],
  },
];

// 会员等级配置
export const membershipConfig = {
  normal: {
    name: '普通会员',
    color: '#6B7280',
    bgColor: '#F3F4F6',
    borderColor: '#D1D5DB',
    gradient: 'from-gray-500 to-gray-600',
  },
  silver: {
    name: '白银会员',
    color: '#9CA3AF',
    bgColor: '#F9FAFB',
    borderColor: '#D1D5DB',
    gradient: 'from-gray-400 to-gray-600',
  },
  gold: {
    name: '黄金会员',
    color: '#F59E0B',
    bgColor: '#FEF3C7',
    borderColor: '#F59E0B',
    gradient: 'from-yellow-400 to-orange-500',
  },
};