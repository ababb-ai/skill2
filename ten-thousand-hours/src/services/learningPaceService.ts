/**
 * 学习节奏管理服务
 * 智能管理学习节奏，防止学习中断和技能退化
 */

import { UserLearningProfile, LearningPath } from '@/types/learning';

export interface StudySchedule {
  dayOfWeek: number; // 0-6 (0=周日, 1=周一, ...)
  maxStudyMinutes: number;
  preferredSlots: TimeSlot[];
  activities: ScheduledActivity[];
  restDays: boolean;
}

export interface TimeSlot {
  startHour: number; // 0-23
  endHour: number; // 0-23
  effectiveness: number; // 0-1 学习效果评分
  type: 'morning' | 'afternoon' | 'evening' | 'night';
}

export interface ScheduledActivity {
  id: string;
  type: 'learning' | 'practice' | 'review' | 'rest';
  title: string;
  estimatedMinutes: number;
  priority: 'high' | 'medium' | 'low';
  moodDependency?: boolean; // 是否依赖心情状态
}

export interface LearningSession {
  id: string;
  userId: string;
  scheduledTime: Date;
  plannedDuration: number;
  actualDuration?: number;
  type: 'learning' | 'practice' | 'review';
  status: 'scheduled' | 'completed' | 'skipped' | 'interrupted';
  difficulty: 'easy' | 'medium' | 'hard';
  effectiveness?: number; // 1-5 学习效果评分
  mood?: 'focused' | 'tired' | 'motivated' | 'distracted';
  notes?: string;
}

export interface PaceRecommendation {
  id: string;
  type: 'increase' | 'decrease' | 'maintain' | 'rest';
  title: string;
  description: string;
  reasoning: string;
  priority: 'high' | 'medium' | 'low';
  actionItems: string[];
  estimatedImpact: string;
}

export interface ReminderAlert {
  id: string;
  type: 'study_time' | 'break' | 'review' | 'goal_deadline' | 'skill_decay';
  title: string;
  message: string;
  urgency: 'low' | 'medium' | 'high';
  scheduledTime: Date;
  actions: {
    primary?: string;
    secondary?: string;
  };
}

class LearningPaceService {
  private readonly FORGETTING_CURVE_DAYS = [1, 3, 7, 14, 30]; // 遗忘曲线关键时间点
  private readonly SKILL_DECAY_THRESHOLD = 7; // 7天不练习开始技能退化
  private readonly OPTIMAL_SESSION_LENGTH = 60; // 最佳学习时长(分钟)
  private readonly MAX_DAILY_STUDY_MINUTES = 180; // 每日最大学习时长

  /**
   * 生成个性化周学习计划
   */
  generateStudySchedule(
    userProfile: UserLearningProfile,
    learningPath: LearningPath,
    startDate: Date = new Date()
  ): StudySchedule[] {
    const schedule: StudySchedule[] = [];
    
    // 基于用户可用时间和学习风格生成计划
    const dailyTargetMinutes = Math.min(
      userProfile.availableTimePerDay,
      this.OPTIMAL_SESSION_LENGTH
    );
    
    // 计算每周最适合的学习日
    const optimalStudyDays = this.calculateOptimalStudyDays(userProfile, dailyTargetMinutes);
    
    for (let day = 0; day < 7; day++) {
      const isStudyDay = optimalStudyDays.includes(day);
      const timeSlots = isStudyDay ? this.generateOptimalTimeSlots(userProfile, dailyTargetMinutes) : [];
      
      schedule.push({
        dayOfWeek: day,
        maxStudyMinutes: isStudyDay ? dailyTargetMinutes : 0,
        preferredSlots: timeSlots,
        activities: isStudyDay ? this.generateDailyActivities(learningPath, dailyTargetMinutes) : [],
        restDays: !isStudyDay
      });
    }
    
    return schedule;
  }

  /**
   * 计算最适合的学习日
   */
  private calculateOptimalStudyDays(userProfile: UserLearningProfile, dailyMinutes: number): number[] {
    // 基于用户时间可用性和学习频率需求计算
    const weeklyCapacity = userProfile.availableTimePerDay * 7;
    const requiredWeeklyMinutes = dailyMinutes * 5; // 建议每周学习5天
    
    if (weeklyCapacity >= requiredWeeklyMinutes) {
      // 时间充足，安排工作日学习
      return [1, 2, 3, 4, 5]; // 周一到周五
    } else {
      // 时间有限，分散安排
      return [1, 3, 5, 6]; // 周一、三、五、六
    }
  }

  /**
   * 生成最佳学习时间段
   */
  private generateOptimalTimeSlots(userProfile: UserLearningProfile, dailyMinutes: number): TimeSlot[] {
    const slots: TimeSlot[] = [];
    
    // 根据学习风格偏好和认知科学原理生成时间段
    // 假设早晨是大多数学习者的最佳学习时间
    slots.push({
      startHour: 9,
      endHour: 10,
      effectiveness: 0.9,
      type: 'morning'
    });
    
    if (dailyMinutes > 60) {
      slots.push({
        startHour: 14,
        endHour: 15,
        effectiveness: 0.7,
        type: 'afternoon'
      });
    }
    
    slots.push({
      startHour: 19,
      endHour: 20,
      effectiveness: 0.8,
      type: 'evening'
    });
    
    return slots;
  }

  /**
   * 生成每日学习活动
   */
  private generateDailyActivities(learningPath: LearningPath, dailyMinutes: number): ScheduledActivity[] {
    const activities: ScheduledActivity[] = [];
    
    // 主要学习活动
    activities.push({
      id: 'main_learning',
      type: 'learning',
      title: '核心内容学习',
      estimatedMinutes: Math.min(dailyMinutes * 0.6, 45),
      priority: 'high'
    });
    
    // 实践练习
    if (dailyMinutes > 30) {
      activities.push({
        id: 'practice',
        type: 'practice',
        title: '实践练习',
        estimatedMinutes: Math.min(dailyMinutes * 0.3, 20),
        priority: 'medium'
      });
    }
    
    // 复习巩固
    activities.push({
      id: 'review',
      type: 'review',
      title: '复习巩固',
      estimatedMinutes: Math.min(dailyMinutes * 0.1, 10),
      priority: 'low'
    });
    
    return activities;
  }

  /**
   * 分析学习节奏并提供建议
   */
  analyzeLearningPace(
    userId: string,
    sessions: LearningSession[],
    userProfile: UserLearningProfile
  ): PaceRecommendation[] {
    const recommendations: PaceRecommendation[] = [];
    
    // 分析最近7天的学习情况
    const recentSessions = sessions.filter(session => 
      new Date(session.scheduledTime).getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000
    );
    
    const averageDailyMinutes = recentSessions.reduce((sum, session) => 
      sum + (session.actualDuration || session.plannedDuration), 0
    ) / 7;
    
    // 检测学习节奏问题
    if (averageDailyMinutes < userProfile.availableTimePerDay * 0.5) {
      recommendations.push({
        id: 'increase_pace',
        type: 'increase',
        title: '建议增加学习强度',
        description: `您最近7天的日均学习时长为${Math.round(averageDailyMinutes)}分钟，低于您设定的${userProfile.availableTimePerDay}分钟目标。`,
        reasoning: '持续的学习强度对技能形成至关重要，建议逐步增加学习时间以达到最佳学习效果。',
        priority: 'medium',
        actionItems: [
          '设置学习提醒，确保每日至少完成30分钟学习',
          '利用碎片时间进行知识巩固',
          '调整学习计划，将大块学习分解为小块单元'
        ],
        estimatedImpact: '提升学习效率30%，加速技能掌握'
      });
    }
    
    // 检测过度学习风险
    if (averageDailyMinutes > userProfile.availableTimePerDay * 1.2) {
      recommendations.push({
        id: 'prevent_burnout',
        type: 'rest',
        title: '注意学习疲劳',
        description: `您最近的学习强度较高，日均${Math.round(averageDailyMinutes)}分钟，建议适当休息。`,
        reasoning: '过度学习可能导致学习效率下降和倦怠感，适当的休息有助于知识巩固。',
        priority: 'high',
        actionItems: [
          '每周安排1-2天完全休息',
          '在学习中穿插更多休息时间',
          '尝试轻松的复习或趣味练习'
        ],
        estimatedImpact: '保持长期学习动力，提升知识保留率'
      });
    }
    
    // 分析学习效果趋势
    const effectivenessTrend = this.analyzeEffectivenessTrend(recentSessions);
    if (effectivenessTrend < 0.7) {
      recommendations.push({
        id: 'improve_effectiveness',
        type: 'maintain',
        title: '优化学习方法',
        description: '您的学习效果评分呈下降趋势，建议调整学习策略。',
        reasoning: '学习效果下降可能由学习方法不当、疲劳或内容难度不适配引起。',
        priority: 'high',
        actionItems: [
          '调整学习内容难度',
          '尝试不同的学习方法和工具',
          '确保良好的学习环境和状态'
        ],
        estimatedImpact: '提升学习效果40%，增强学习成就感'
      });
    }
    
    return recommendations;
  }

  /**
   * 分析学习效果趋势
   */
  private analyzeEffectivenessTrend(sessions: LearningSession[]): number {
    if (sessions.length < 3) return 0.8; // 数据不足，返回默认值
    
    const recentEffectiveness = sessions
      .filter(s => s.effectiveness)
      .slice(-5)
      .map(s => s.effectiveness!);
    
    if (recentEffectiveness.length === 0) return 0.8;
    
    const average = recentEffectiveness.reduce((sum, val) => sum + val, 0) / recentEffectiveness.length;
    return average / 5; // 转换为0-1范围
  }

  /**
   * 检查是否需要提醒
   */
  checkRemindersNeeded(
    userId: string,
    lastActivityDate: Date,
    userProfile: UserLearningProfile,
    recentSessions: LearningSession[]
  ): ReminderAlert[] {
    const alerts: ReminderAlert[] = [];
    const now = new Date();
    const daysSinceLastActivity = Math.floor(
      (now.getTime() - lastActivityDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    
    // 技能退化提醒
    if (daysSinceLastActivity >= this.SKILL_DECAY_THRESHOLD) {
      alerts.push({
        id: 'skill_decay_alert',
        type: 'skill_decay',
        title: '技能退化警告',
        message: `您已经${daysSinceLastActivity}天没有学习了！技能正在退化，建议立即恢复练习。`,
        urgency: 'high',
        scheduledTime: now,
        actions: {
          primary: '立即开始学习',
          secondary: '查看学习计划'
        }
      });
    }
    
    // 遗忘曲线复习提醒
    const reviewAlerts = this.generateForgettingCurveAlerts(recentSessions, now);
    alerts.push(...reviewAlerts);
    
    // 学习节奏提醒
    const expectedDailyMinutes = userProfile.availableTimePerDay;
    const todaySessions = recentSessions.filter(s => 
      new Date(s.scheduledTime).toDateString() === now.toDateString()
    );
    
    const todayStudyMinutes = todaySessions.reduce((sum, session) => 
      sum + (session.actualDuration || session.plannedDuration), 0
    );
    
    if (todayStudyMinutes < expectedDailyMinutes * 0.5 && now.getHours() >= 20) {
      alerts.push({
        id: 'daily_goal_reminder',
        type: 'study_time',
        title: '今日学习目标未完成',
        message: `您今天只学习了${todayStudyMinutes}分钟，距离目标还差${expectedDailyMinutes - todayStudyMinutes}分钟。`,
        urgency: 'medium',
        scheduledTime: now,
        actions: {
          primary: '继续学习',
          secondary: '调整计划'
        }
      });
    }
    
    return alerts;
  }

  /**
   * 根据遗忘曲线生成复习提醒
   */
  private generateForgettingCurveAlerts(sessions: LearningSession[], now: Date): ReminderAlert[] {
    const alerts: ReminderAlert[] = [];
    
    // 按学习内容分组，计算应该复习的时间点
    const contentGroups = this.groupSessionsByContent(sessions);
    
    for (const [contentId, contentSessions] of contentGroups) {
      const lastStudy = contentSessions[contentSessions.length - 1];
      const daysSinceStudy = Math.floor(
        (now.getTime() - new Date(lastStudy.scheduledTime).getTime()) / (1000 * 60 * 60 * 24)
      );
      
      // 检查是否到达遗忘曲线的关键时间点
      for (const reviewDay of this.FORGETTING_CURVE_DAYS) {
        if (daysSinceStudy === reviewDay) {
          alerts.push({
            id: `review_${contentId}_${reviewDay}`,
            type: 'review',
            title: '最佳复习时间',
            message: `根据遗忘曲线，现在是复习${lastStudy.type}内容的最佳时机！`,
            urgency: reviewDay <= 3 ? 'high' : 'medium',
            scheduledTime: now,
            actions: {
              primary: '开始复习',
              secondary: '稍后提醒'
            }
          });
          break; // 每个内容只提醒一次最近的复习时间点
        }
      }
    }
    
    return alerts;
  }

  /**
   * 按学习内容分组会话
   */
  private groupSessionsByContent(sessions: LearningSession[]): Map<string, LearningSession[]> {
    const groups = new Map<string, LearningSession[]>();
    
    // 简化处理：按学习类型和日期分组
    sessions.forEach(session => {
      const key = `${session.type}_${new Date(session.scheduledTime).toDateString()}`;
      if (!groups.has(key)) {
        groups.set(key, []);
      }
      groups.get(key)!.push(session);
    });
    
    return groups;
  }

  /**
   * 智能调整学习计划
   */
  adjustLearningPlan(
    userProfile: UserLearningProfile,
    currentPlan: LearningPath,
    recentPerformance: {
      averageEffectiveness: number;
      completionRate: number;
      timeOnTask: number;
      difficultyPreference: string;
    }
  ): Partial<LearningPath> {
    const adjustments: Partial<LearningPath> = {};
    
    // 基于学习效果调整难度
    if (recentPerformance.averageEffectiveness < 0.6) {
      // 效果不佳，降低难度
      adjustments.difficulty = 'easy';
      adjustments.learningStyle = ['visual', 'interactive'];
    } else if (recentPerformance.averageEffectiveness > 0.85) {
      // 效果很好，可以增加难度
      adjustments.difficulty = 'hard';
    }
    
    // 基于完成率调整学习节奏
    if (recentPerformance.completionRate < 0.5) {
      // 完成率低，减少每日学习量
      // 这里可以调整模块的估计时长等
    }
    
    return adjustments;
  }

  /**
   * 生成学习报告
   */
  generateLearningReport(
    userId: string,
    sessions: LearningSession[],
    userProfile: UserLearningProfile
  ): {
    summary: {
      totalStudyDays: number;
      totalHours: number;
      averageDailyMinutes: number;
      streakDays: number;
      effectivenessScore: number;
    };
    insights: string[];
    recommendations: string[];
  } {
    const completedSessions = sessions.filter(s => s.status === 'completed');
    
    // 计算基础统计数据
    const totalStudyDays = new Set(completedSessions.map(s => 
      new Date(s.scheduledTime).toDateString()
    )).size;
    
    const totalHours = completedSessions.reduce((sum, session) => 
      sum + (session.actualDuration || session.plannedDuration), 0
    ) / 60;
    
    const averageDailyMinutes = totalStudyDays > 0 ? 
      (completedSessions.reduce((sum, session) => 
        sum + (session.actualDuration || session.plannedDuration), 0
      ) / totalStudyDays) : 0;
    
    // 计算连续学习天数
    const streakDays = this.calculateStreakDays(completedSessions);
    
    // 计算学习效果分数
    const effectivenessScores = completedSessions
      .filter(s => s.effectiveness)
      .map(s => s.effectiveness!);
    const effectivenessScore = effectivenessScores.length > 0 ?
      effectivenessScores.reduce((sum, score) => sum + score, 0) / effectivenessScores.length : 0;
    
    return {
      summary: {
        totalStudyDays,
        totalHours,
        averageDailyMinutes,
        streakDays,
        effectivenessScore
      },
      insights: this.generateLearningInsights(completedSessions, userProfile),
      recommendations: this.generateLearningRecommendations(completedSessions, userProfile)
    };
  }

  /**
   * 计算连续学习天数
   */
  private calculateStreakDays(sessions: LearningSession[]): number {
    if (sessions.length === 0) return 0;
    
    const sortedDates = Array.from(new Set(
      sessions.map(s => new Date(s.scheduledTime).toDateString())
    )).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
    
    let streak = 0;
    const today = new Date().toDateString();
    
    for (let i = 0; i < sortedDates.length; i++) {
      const expectedDate = new Date();
      expectedDate.setDate(expectedDate.getDate() - i);
      
      if (sortedDates[i] === expectedDate.toDateString()) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  }

  /**
   * 生成学习洞察
   */
  private generateLearningInsights(sessions: LearningSession[], userProfile: UserLearningProfile): string[] {
    const insights: string[] = [];
    
    // 分析最佳学习时间
    const timeSlotAnalysis = this.analyzeBestTimeSlots(sessions);
    if (timeSlotAnalysis.bestTime) {
      insights.push(`您在${timeSlotAnalysis.bestTime}的学习效果最好，建议重点安排这段时间学习。`);
    }
    
    // 分析学习模式
    const patternAnalysis = this.analyzeLearningPattern(sessions);
    if (patternAnalysis.pattern) {
      insights.push(patternAnalysis.pattern);
    }
    
    return insights;
  }

  /**
   * 分析最佳学习时间段
   */
  private analyzeBestTimeSlots(sessions: LearningSession[]): { bestTime?: string; analysis: string } {
    const timeSlots = new Map<number, { totalEffectiveness: number; count: number }>();
    
    sessions.forEach(session => {
      if (session.effectiveness) {
        const hour = new Date(session.scheduledTime).getHours();
        const timeSlot = Math.floor(hour / 3) * 3; // 按3小时间隔分组
        
        if (!timeSlots.has(timeSlot)) {
          timeSlots.set(timeSlot, { totalEffectiveness: 0, count: 0 });
        }
        
        const slot = timeSlots.get(timeSlot)!;
        slot.totalEffectiveness += session.effectiveness;
        slot.count++;
      }
    });
    
    let bestTime: string | undefined;
    let maxAverage = 0;
    
    for (const [hour, data] of timeSlots) {
      const average = data.totalEffectiveness / data.count;
      if (average > maxAverage && data.count >= 3) { // 至少3次数据才可靠
        maxAverage = average;
        const timeNames = ['凌晨', '上午', '下午', '晚上', '深夜'];
        bestTime = timeNames[Math.floor(hour / 6)] || `${hour}:00-${hour + 3}:00`;
      }
    }
    
    return { bestTime, analysis: `基于${sessions.length}次学习记录分析` };
  }

  /**
   * 分析学习模式
   */
  private analyzeLearningPattern(sessions: LearningSession[]): { pattern?: string } {
    // 简化处理：分析学习时长分布
    const durations = sessions.map(s => s.actualDuration || s.plannedDuration);
    const averageDuration = durations.reduce((sum, d) => sum + d, 0) / durations.length;
    
    let pattern: string | undefined;
    
    if (averageDuration < 30) {
      pattern = '您倾向于短时间高频次学习，这种模式有利于知识巩固。';
    } else if (averageDuration > 90) {
      pattern = '您能够进行长时间深度学习，建议注意适当休息以提高效率。';
    } else {
      pattern = '您的学习时长适中，保持了良好的学习节奏。';
    }
    
    return { pattern };
  }

  /**
   * 生成学习建议
   */
  private generateLearningRecommendations(sessions: LearningSession[], userProfile: UserLearningProfile): string[] {
    const recommendations: string[] = [];
    
    // 基于学习效果的建议
    const lowEffectivenessSessions = sessions.filter(s => 
      s.effectiveness && s.effectiveness < 3
    );
    
    if (lowEffectivenessSessions.length > sessions.length * 0.3) {
      recommendations.push('建议调整学习环境或学习方法，提高学习效果。');
    }
    
    // 基于学习频率的建议
    const recentSessions = sessions.filter(s => 
      new Date(s.scheduledTime).getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000
    );
    
    if (recentSessions.length < 4) {
      recommendations.push('建议增加学习频率，保持学习的连续性。');
    }
    
    return recommendations;
  }
}

// 创建单例实例
export const learningPaceService = new LearningPaceService();
export default learningPaceService;