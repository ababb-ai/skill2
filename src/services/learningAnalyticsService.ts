import { 
  UserLearningProfile, 
  LearningAnalysisResult, 
  PerformanceMetrics,
  LearningPattern,
  SkillCategory,
  LearningSession,
  AILearningRecommendation,
  LearningProgress,
  OptimalSession,
  DifficultyAdjustment
} from "@/types/learning";

// 技能类型特定的分析指标
const SKILL_ANALYSIS_CONFIG = {
  [SkillCategory.PROGRAMMING]: {
    primaryMetrics: ['codeQuality', 'algorithmThinking', 'debuggingAbility', 'projectPractice', 'knowledgeApplication'],
    secondaryMetrics: ['codeSpeed', 'documentation', 'codeReview', 'problemSolving', 'teamwork'],
    improvementAreas: {
      beginner: ['syntax', 'basicConcepts', 'simpleProblems'],
      intermediate: ['dataStructures', 'algorithms', 'designPatterns'],
      advanced: ['systemDesign', 'optimization', 'architecture']
    },
    practiceTypes: ['coding', 'codeReview', 'debugging', 'projectWork', 'pairProgramming']
  },
  [SkillCategory.DESIGN]: {
    primaryMetrics: ['colorTheory', 'composition', 'creativity', 'softwareSkills', 'aestheticSense'],
    secondaryMetrics: ['typography', 'visualHierarchy', 'userExperience', 'trendAwareness', 'originality'],
    improvementAreas: {
      beginner: ['basicPrinciples', 'toolUsage', 'colorBasics'],
      intermediate: ['layoutDesign', 'branding', 'webDesign'],
      advanced: ['motionDesign', 'creativeDirection', 'designSystems']
    },
    practiceTypes: ['drawing', 'digitalDesign', 'colorExercise', 'compositionStudy', 'critique']
  },
  [SkillCategory.MUSIC]: {
    primaryMetrics: ['rhythm', 'pitch', 'technique', 'expression', 'theory'],
    secondaryMetrics: ['sightReading', 'improvisation', 'performance', 'earTraining', 'ensemble'],
    improvementAreas: {
      beginner: ['basicTechnique', 'simpleMelodies', 'rhythmBasics'],
      intermediate: ['scales', 'chords', 'repertoire'],
      advanced: ['interpretation', 'complexPieces', 'performancePractice']
    },
    practiceTypes: ['scales', 'exercises', 'repertoire', 'sightReading', 'improvisation']
  },
  [SkillCategory.LANGUAGE]: {
    primaryMetrics: ['vocabulary', 'grammar', 'pronunciation', 'listening', 'speaking'],
    secondaryMetrics: ['reading', 'writing', 'comprehension', 'fluency', 'culturalUnderstanding'],
    improvementAreas: {
      beginner: ['basicVocabulary', 'simpleGrammar', 'basicPhrases'],
      intermediate: ['conversation', 'complexGrammar', 'readingComprehension'],
      advanced: ['nuances', 'idioms', 'professionalLanguage']
    },
    practiceTypes: ['vocabulary', 'conversation', 'reading', 'writing', 'listening']
  },
  [SkillCategory.BUSINESS]: {
    primaryMetrics: ['marketAnalysis', 'strategy', 'leadership', 'communication', 'execution'],
    secondaryMetrics: ['financialAcumen', 'negotiation', 'networking', 'innovation', 'adaptability'],
    improvementAreas: {
      beginner: ['basicConcepts', 'caseStudyAnalysis', 'presentationSkills'],
      intermediate: ['strategicThinking', 'projectManagement', 'teamBuilding'],
      advanced: ['changeManagement', 'businessDevelopment', 'entrepreneurship']
    },
    practiceTypes: ['caseStudy', 'presentation', 'networking', 'analysis', 'planning']
  },
  [SkillCategory.LIFE_SKILLS]: {
    primaryMetrics: ['knowledge', 'technique', 'creativity', 'timeManagement', 'consistency'],
    secondaryMetrics: ['adaptability', 'problemSolving', 'resourcefulness', 'quality', 'efficiency'],
    improvementAreas: {
      beginner: ['basicKnowledge', 'fundamentalTechniques', 'safety'],
      intermediate: ['efficiency', 'consistency', 'troubleshooting'],
      advanced: ['mastery', 'innovation', 'teachingOthers']
    },
    practiceTypes: ['practice', 'experimentation', 'research', 'troubleshooting', 'sharing']
  }
};

export class LearningAnalyticsService {
  private static instance: LearningAnalyticsService;

  public static getInstance(): LearningAnalyticsService {
    if (!LearningAnalyticsService.instance) {
      LearningAnalyticsService.instance = new LearningAnalyticsService();
    }
    return LearningAnalyticsService.instance;
  }

  /**
   * 执行全面的AI学习分析
   */
  async performComprehensiveAnalysis(
    userProfile: UserLearningProfile,
    sessions: LearningSession[],
    progress: LearningProgress
  ): Promise<LearningAnalysisResult> {
    const primarySkill = userProfile.learningGoals[0]?.skillCategory || SkillCategory.PROGRAMMING;
    const config = SKILL_ANALYSIS_CONFIG[primarySkill];

    // 分析性能指标
    const performanceMetrics = this.analyzePerformanceMetrics(sessions, progress, primarySkill);
    
    // 识别学习模式
    const learningPatterns = this.identifyLearningPatterns(sessions, userProfile, primarySkill);
    
    // 生成AI建议
    const recommendations = await this.generateAIRecommendations(
      userProfile, 
      performanceMetrics, 
      learningPatterns, 
      primarySkill
    );
    
    // 推荐下次最佳学习会话
    const nextOptimalSession = this.recommendNextOptimalSession(
      userProfile, 
      sessions, 
      performanceMetrics, 
      primarySkill
    );
    
    // 难度调整建议
    const difficultyAdjustment = this.analyzeDifficultyAdjustment(
      userProfile, 
      sessions, 
      performanceMetrics
    );

    return {
      userId: userProfile.userId,
      currentPerformance: performanceMetrics,
      learningPatterns,
      recommendations,
      nextOptimalSession,
      difficultyAdjustment
    };
  }

  /**
   * 分析性能指标
   */
  private analyzePerformanceMetrics(
    sessions: LearningSession[], 
    progress: LearningProgress,
    skillCategory: SkillCategory
  ): PerformanceMetrics {
    const recentSessions = sessions.filter(s => 
      new Date(s.startTime).getTime() > Date.now() - 30 * 24 * 60 * 60 * 1000
    );

    // 计算平均准确率
    const averageAccuracy = this.calculateAverageAccuracy(recentSessions, skillCategory);
    
    // 计算完成率
    const completionRate = progress.completionRate;
    
    // 计算时间效率
    const timeEfficiency = this.calculateTimeEfficiency(recentSessions);
    
    // 计算知识保持率
    const retentionRate = this.calculateRetentionRate(progress, skillCategory);
    
    // 计算参与度
    const engagementScore = this.calculateEngagementScore(recentSessions);
    
    // 总体进度 - 使用现有字段计算或设置默认值
    const overallProgress = progress.skillsProgress.length > 0 
      ? progress.skillsProgress.reduce((sum, skill) => sum + skill.level, 0) / progress.skillsProgress.length
      : 50;

    return {
      averageAccuracy,
      completionRate,
      timeEfficiency,
      retentionRate,
      engagementScore,
      overallProgress
    };
  }

  /**
   * 识别学习模式
   */
  private identifyLearningPatterns(
    sessions: LearningSession[], 
    userProfile: UserLearningProfile,
    skillCategory: SkillCategory
  ): LearningPattern[] {
    const patterns: LearningPattern[] = [];

    // 分析最佳学习时间模式
    const timePattern = this.analyzeBestLearningTime(sessions);
    if (timePattern) {
      patterns.push(timePattern);
    }

    // 分析学习节奏模式
    const rhythmPattern = this.analyzeLearningRhythm(sessions);
    if (rhythmPattern) {
      patterns.push(rhythmPattern);
    }

    // 分析困难模式
    const difficultyPattern = this.analyzeDifficultyPattern(sessions, skillCategory);
    if (difficultyPattern) {
      patterns.push(difficultyPattern);
    }

    // 分析学习风格偏好
    const stylePattern = this.analyzeLearningStylePattern(sessions, userProfile);
    if (stylePattern) {
      patterns.push(stylePattern);
    }

    return patterns;
  }

  /**
   * 生成AI建议
   */
  private async generateAIRecommendations(
    userProfile: UserLearningProfile,
    performanceMetrics: PerformanceMetrics,
    learningPatterns: LearningPattern[],
    skillCategory: SkillCategory
  ): Promise<AILearningRecommendation[]> {
    const recommendations: AILearningRecommendation[] = [];
    const config = SKILL_ANALYSIS_CONFIG[skillCategory];

    // 基于性能指标生成建议
    if (performanceMetrics.averageAccuracy < 70) {
      recommendations.push({
        id: `rec_accuracy_${Date.now()}`,
        userId: userProfile.userId,
        type: "resource_recommendation" as any,
        title: "提升准确率建议",
        description: skillCategory === SkillCategory.PROGRAMMING 
          ? "建议加强基础概念复习，增加练习题数量，重点关注错误类型"
          : skillCategory === SkillCategory.DESIGN
          ? "建议多观察优秀作品，练习基础技能，寻求反馈"
          : skillCategory === SkillCategory.MUSIC
          ? "建议放慢练习速度，重点关注音准和节奏准确性"
          : "建议从基础开始，循序渐进，不要急于求成",
        reasoning: `您的准确率为${performanceMetrics.averageAccuracy.toFixed(1)}%，低于理想水平`,
        priority: "high",
        actionRequired: true,
        metadata: { metric: "accuracy", target: 80 },
        createdAt: new Date(),
        isRead: false,
        isActioned: false
      });
    }

    // 基于学习模式生成建议
    const negativePattern = learningPatterns.find(p => p.impact === 'negative');
    if (negativePattern) {
      recommendations.push({
        id: `rec_pattern_${Date.now()}`,
        userId: userProfile.userId,
        type: "pace_adjustment" as any,
        title: "学习节奏优化",
        description: `根据您的学习模式分析：${negativePattern.description}`,
        reasoning: "AI识别出影响学习效果的模式",
        priority: "medium",
        actionRequired: true,
        metadata: { patternType: negativePattern.pattern },
        createdAt: new Date(),
        isRead: false,
        isActioned: false
      });
    }

    // 基于技能特点生成针对性建议
    const skillLevel = userProfile.currentLevel;
    const improvementAreas = config.improvementAreas[skillLevel] || config.improvementAreas.intermediate;
    
    recommendations.push({
      id: `rec_skill_${Date.now()}`,
      userId: userProfile.userId,
      type: "resource_recommendation" as any,
      title: `${this.getSkillCategoryName(skillCategory)}专项提升`,
      description: `建议重点加强：${improvementAreas.join('、')}`,
      reasoning: `基于您当前的${skillLevel}水平和技能特点分析`,
      priority: "medium",
      actionRequired: true,
      metadata: { 
        skillCategory, 
        improvementAreas,
        currentLevel: skillLevel
      },
      createdAt: new Date(),
      isRead: false,
      isActioned: false
    });

    // 生成复习建议
    if (performanceMetrics.retentionRate < 75) {
      recommendations.push({
        id: `rec_review_${Date.now()}`,
        userId: userProfile.userId,
        type: "review_session" as any,
        title: "知识巩固复习",
        description: "建议安排系统性复习，加强知识点的长期记忆",
        reasoning: `您的知识保持率为${performanceMetrics.retentionRate.toFixed(1)}%，需要加强巩固`,
        priority: "medium",
        actionRequired: false,
        metadata: { retentionRate: performanceMetrics.retentionRate },
        createdAt: new Date(),
        isRead: false,
        isActioned: false
      });
    }

    return recommendations;
  }

  /**
   * 推荐下次最佳学习会话
   */
  private recommendNextOptimalSession(
    userProfile: UserLearningProfile,
    sessions: LearningSession[],
    performanceMetrics: PerformanceMetrics,
    skillCategory: SkillCategory
  ): OptimalSession {
    const config = SKILL_ANALYSIS_CONFIG[skillCategory];
    
    // 基于用户学习习惯推荐最佳时长
    const averageSessionDuration = sessions.length > 0 
      ? sessions.reduce((sum, s) => sum + s.duration, 0) / sessions.length 
      : 45;
    
    const recommendedDuration = Math.min(
      Math.max(averageSessionDuration, 30),
      userProfile.availableTimePerDay
    );

    // 推荐最佳时间
    const optimalTimeOfDay = this.recommendOptimalTimeOfDay(sessions, userProfile);

    // 推荐难度级别
    const suggestedDifficulty = this.recommendDifficulty(
      performanceMetrics, 
      userProfile.currentLevel
    );

    // 推荐重点领域
    const focusAreas = this.recommendFocusAreas(
      performanceMetrics, 
      config, 
      userProfile.currentLevel
    );

    return {
      recommendedDuration,
      optimalTimeOfDay,
      suggestedModuleId: `next_${skillCategory}_${Date.now()}`,
      suggestedDifficulty,
      focusAreas
    };
  }

  /**
   * 分析难度调整
   */
  private analyzeDifficultyAdjustment(
    userProfile: UserLearningProfile,
    sessions: LearningSession[],
    performanceMetrics: PerformanceMetrics
  ): DifficultyAdjustment {
    const currentDifficulty = userProfile.preferredDifficulty;
    let recommendedDifficulty = currentDifficulty;
    let adjustmentType: 'increase' | 'decrease' | 'maintain' = 'maintain';
    let reason = '当前难度适合您的学习水平';
    let confidence = 75;

    // 基于准确率调整
    if (performanceMetrics.averageAccuracy > 85 && performanceMetrics.timeEfficiency > 80) {
      recommendedDifficulty = 'hard';
      adjustmentType = 'increase';
      reason = '您的表现优秀，建议挑战更高难度';
      confidence = 85;
    } else if (performanceMetrics.averageAccuracy < 60 || performanceMetrics.engagementScore < 50) {
      recommendedDifficulty = 'easy';
      adjustmentType = 'decrease';
      reason = '建议降低难度，建立信心后再逐步提升';
      confidence = 80;
    }

    return {
      currentDifficulty,
      recommendedDifficulty,
      reason,
      confidence,
      adjustmentType,
      createdAt: new Date()
    };
  }

  // 辅助方法
  private calculateAverageAccuracy(sessions: LearningSession[], skillCategory: SkillCategory): number {
    if (sessions.length === 0) return 75;
    
    // 基于技能类型的准确率计算
    const accuracyScores = sessions.map(session => {
      const satisfactionScore = session.satisfaction / 5 * 100;
      const difficultyBonus = session.difficulty === 'too_hard' ? -10 : 
                             session.difficulty === 'too_easy' ? -5 : 0;
      return Math.max(0, Math.min(100, satisfactionScore + difficultyBonus));
    });
    
    return accuracyScores.reduce((sum, score) => sum + score, 0) / accuracyScores.length;
  }

  private calculateTimeEfficiency(sessions: LearningSession[]): number {
    if (sessions.length === 0) return 75;
    
    const efficiencyScores = sessions.map(session => {
      const idealDuration = 45; // 理想学习时长
      const durationRatio = Math.min(session.duration / idealDuration, 2);
      const activityRatio = session.activities.filter(a => a.completed).length / session.activities.length;
      return (activityRatio * 100) / Math.max(durationRatio, 1);
    });
    
    return efficiencyScores.reduce((sum, score) => sum + score, 0) / efficiencyScores.length;
  }

  private calculateRetentionRate(progress: LearningProgress, skillCategory: SkillCategory): number {
    // 基于连续学习天数和技能表现计算
    const streakBonus = Math.min(progress.currentStreak * 2, 20);
    const baseRetention = 70 + streakBonus;
    
    // 根据技能特点调整
    const skillMultiplier = skillCategory === SkillCategory.LANGUAGE ? 0.9 :
                          skillCategory === SkillCategory.PROGRAMMING ? 1.1 :
                          skillCategory === SkillCategory.MUSIC ? 0.95 : 1.0;
    
    return Math.min(95, baseRetention * skillMultiplier);
  }

  private calculateEngagementScore(sessions: LearningSession[]): number {
    if (sessions.length === 0) return 75;
    
    const engagementScores = sessions.map(session => {
      const satisfactionScore = session.satisfaction / 5 * 100;
      const completionScore = (session.activities.filter(a => a.completed).length / session.activities.length) * 100;
      return (satisfactionScore + completionScore) / 2;
    });
    
    return engagementScores.reduce((sum, score) => sum + score, 0) / engagementScores.length;
  }

  private analyzeBestLearningTime(sessions: LearningSession[]): LearningPattern | null {
    if (sessions.length < 5) return null;
    
    const timeSlots = sessions.reduce((acc, session) => {
      const hour = new Date(session.startTime).getHours();
      const timeSlot = hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening';
      acc[timeSlot] = (acc[timeSlot] || 0) + session.satisfaction;
      return acc;
    }, {} as Record<string, number>);

    const bestTime = Object.entries(timeSlots).reduce((a, b) => 
      timeSlots[a[0] as string] > timeSlots[b[0] as string] ? a : b
    );

    return {
      pattern: "最佳学习时间",
      description: `您在${bestTime[0] === 'morning' ? '上午' : bestTime[0] === 'afternoon' ? '下午' : '晚上'}的学习效果最佳`,
      confidence: 75,
      impact: "positive"
    };
  }

  private analyzeLearningRhythm(sessions: LearningSession[]): LearningPattern | null {
    if (sessions.length < 3) return null;
    
    const averageDuration = sessions.reduce((sum, s) => sum + s.duration, 0) / sessions.length;
    
    if (averageDuration < 30) {
      return {
        pattern: "学习时间过短",
        description: "建议将每次学习时间延长到45-60分钟以获得更好的学习效果",
        confidence: 80,
        impact: "negative"
      };
    } else if (averageDuration > 90) {
      return {
        pattern: "学习时间过长",
        description: "建议将长时间学习分割成多个短时段，每45分钟休息10分钟",
        confidence: 75,
        impact: "negative"
      };
    } else {
      return {
        pattern: "学习节奏良好",
        description: "您的学习时长安排合理，保持这个节奏",
        confidence: 85,
        impact: "positive"
      };
    }
  }

  private analyzeDifficultyPattern(sessions: LearningSession[], skillCategory: SkillCategory): LearningPattern | null {
    const tooEasyCount = sessions.filter(s => s.difficulty === 'too_easy').length;
    const tooHardCount = sessions.filter(s => s.difficulty === 'too_hard').length;
    const totalCount = sessions.length;
    
    if (totalCount < 3) return null;
    
    if (tooEasyCount / totalCount > 0.5) {
      return {
        pattern: "难度偏低",
        description: "建议增加学习内容的挑战性，适当提升难度",
        confidence: 80,
        impact: "negative"
      };
    } else if (tooHardCount / totalCount > 0.5) {
      return {
        pattern: "难度偏高",
        description: "建议先巩固基础，循序渐进地提升难度",
        confidence: 80,
        impact: "negative"
      };
    }
    
    return null;
  }

  private analyzeLearningStylePattern(sessions: LearningSession[], userProfile: UserLearningProfile): LearningPattern | null {
    // 这里可以分析用户偏好的学习方式
    const preferredStyles = userProfile.preferredLearningStyle;
    
    return {
      pattern: "学习风格偏好",
      description: `您偏好的学习方式：${preferredStyles.join('、')}`,
      confidence: 70,
      impact: "neutral"
    };
  }

  private recommendOptimalTimeOfDay(sessions: LearningSession[], userProfile: UserLearningProfile): string {
    const timePattern = this.analyzeBestLearningTime(sessions);
    if (timePattern) {
      return timePattern.description.includes('上午') ? "09:00-11:00" :
             timePattern.description.includes('下午') ? "14:00-16:00" : "19:00-21:00";
    }
    
    // 默认推荐
    return "09:00-11:00";
  }

  private recommendDifficulty(
    performanceMetrics: PerformanceMetrics, 
    currentLevel: string
  ): string {
    if (performanceMetrics.averageAccuracy > 85) {
      return currentLevel === 'beginner' ? 'medium' : 
             currentLevel === 'intermediate' ? 'hard' : 'hard';
    } else if (performanceMetrics.averageAccuracy < 60) {
      return 'easy';
    }
    return 'medium';
  }

  private recommendFocusAreas(
    performanceMetrics: PerformanceMetrics,
    config: any,
    currentLevel: string
  ): string[] {
    const improvementAreas = config.improvementAreas[currentLevel] || config.improvementAreas.intermediate;
    
    // 基于性能指标选择重点关注领域
    if (performanceMetrics.timeEfficiency < 60) {
      return ["效率提升", ...improvementAreas.slice(0, 1)];
    }
    if (performanceMetrics.retentionRate < 70) {
      return ["知识巩固", ...improvementAreas.slice(0, 1)];
    }
    
    return improvementAreas.slice(0, 2);
  }

  private getSkillCategoryName(category: SkillCategory): string {
    const names = {
      [SkillCategory.PROGRAMMING]: "编程开发",
      [SkillCategory.DESIGN]: "设计创作",
      [SkillCategory.MUSIC]: "音乐演奏",
      [SkillCategory.LANGUAGE]: "语言学习",
      [SkillCategory.BUSINESS]: "商业技能",
      [SkillCategory.LIFE_SKILLS]: "生活技能"
    };
    return names[category] || "技能学习";
  }
}

export const learningAnalyticsService = LearningAnalyticsService.getInstance();