import {
  LearningPath,
  LearningModule,
  LearningSession,
  Exercise,
  UserLearningProfile,
  DifficultyAdjustment,
  AILearningRecommendation,
  RecommendationType,
  LearningProgress
} from '@/types/learning';
import { aiLearningService } from './aiLearningService';

/**
 * 学习难度动态调整服务
 * 基于用户表现智能调整学习难度，确保在"最近发展区"有效学习
 */
export class DifficultyAdjustmentService {
  
  /**
   * 分析并调整学习难度
   */
  async adjustLearningDifficulty(
    userId: string,
    userProfile: UserLearningProfile,
    currentPath: LearningPath,
    recentSessions: LearningSession[],
    completedExercises: Exercise[],
    learningProgress: LearningProgress
  ): Promise<{
    adjustment: DifficultyAdjustment;
    recommendations: AILearningRecommendation[];
    updatedModules?: LearningModule[];
    rationale: string;
  }> {
    // 1. 使用AI分析用户表现
    const aiAnalysis = await aiLearningService.analyzeLearningProgress(
      userId,
      recentSessions,
      userProfile
    );

    // 2. 计算难度调整建议
    const adjustment = this.calculateDifficultyAdjustment(
      userProfile,
      currentPath,
      recentSessions,
      completedExercises,
      learningProgress,
      aiAnalysis
    );

    // 3. 生成相关建议
    const recommendations = this.generateDifficultyRecommendations(adjustment, userProfile);

    // 4. 更新模块难度（如果需要）
    const updatedModules = this.updateModuleDifficulties(currentPath, adjustment);

    // 5. 生成调整理由
    const rationale = this.generateAdjustmentRationale(adjustment, recentSessions, completedExercises);

    return {
      adjustment,
      recommendations,
      updatedModules,
      rationale
    };
  }

  /**
   * 实时监控学习表现并建议调整
   */
  monitorPerformanceAndAdjust(
    currentModule: LearningModule,
    currentSession: LearningSession,
    userProfile: UserLearningProfile,
    sessionNumber: number
  ): {
    shouldAdjust: boolean;
    suggestedDifficulty: string;
    adjustmentReason: string;
    immediateActions: string[];
  } {
    // 计算实时表现指标
    const performanceMetrics = this.calculateRealtimePerformance(currentSession, sessionNumber);
    
    // 判断是否需要调整
    const shouldAdjust = this.shouldAdjustDifficulty(performanceMetrics, userProfile, currentModule);
    
    // 建议新难度
    const suggestedDifficulty = this.suggestNewDifficulty(
      performanceMetrics,
      currentModule.difficulty,
      userProfile
    );
    
    // 生成调整理由
    const adjustmentReason = this.generateRealtimeAdjustmentReason(
      performanceMetrics,
      currentModule.difficulty,
      suggestedDifficulty
    );
    
    // 建议立即采取的行动
    const immediateActions = this.suggestImmediateActions(
      performanceMetrics,
      suggestedDifficulty,
      currentModule
    );

    return {
      shouldAdjust,
      suggestedDifficulty,
      adjustmentReason,
      immediateActions
    };
  }

  /**
   * 预测最佳难度曲线
   */
  predictOptimalDifficultyCurve(
    userProfile: UserLearningProfile,
    learningPath: LearningPath,
    historicalPerformance: any[]
  ): {
    recommendedCurve: DifficultyPoint[];
    confidence: number;
    adjustmentFrequency: number; // 建议调整频率（天数）
  } {
    // 分析用户的学习速度和能力提升曲线
    const learningVelocity = this.analyzeLearningVelocity(historicalPerformance);
    
    // 生成难度曲线
    const recommendedCurve = this.generateDifficultyCurve(
      learningVelocity,
      userProfile.currentLevel,
      userProfile.learningGoals
    );
    
    // 计算置信度
    const confidence = this.calculatePredictionConfidence(historicalPerformance);
    
    // 建议调整频率
    const adjustmentFrequency = this.calculateOptimalAdjustmentFrequency(userProfile, learningVelocity);

    return {
      recommendedCurve,
      confidence,
      adjustmentFrequency
    };
  }

  /**
   * 为特定用户技能生成个性化难度
   */
  generatePersonalizedDifficulty(
    userId: string,
    userProfile: UserLearningProfile,
    targetSkill: string,
    currentSkillLevel: number,
    learningHistory: any[]
  ): {
    recommendedDifficulty: string;
    difficultyFactors: DifficultyFactor[];
    adaptiveParameters: AdaptiveParameter[];
    expectedChallengeLevel: number; // 0-100
  } {
    // 分析影响难度的各种因素
    const difficultyFactors = this.analyzeDifficultyFactors(
      userProfile,
      targetSkill,
      currentSkillLevel,
      learningHistory
    );

    // 计算推荐难度
    const recommendedDifficulty = this.calculatePersonalizedDifficulty(difficultyFactors);

    // 设置自适应参数
    const adaptiveParameters = this.setAdaptiveParameters(userProfile, difficultyFactors);

    // 预期挑战水平
    const expectedChallengeLevel = this.calculateExpectedChallengeLevel(
      recommendedDifficulty,
      difficultyFactors
    );

    return {
      recommendedDifficulty,
      difficultyFactors,
      adaptiveParameters,
      expectedChallengeLevel
    };
  }

  /**
   * 动态调整练习题难度
   */
  adjustExerciseDifficulty(
    exercise: Exercise,
    userPerformance: {
      accuracy: number;
      timeSpent: number;
      attempts: number;
      hintsUsed: number;
    },
    userProfile: UserLearningProfile
  ): {
    adjustedExercise: Exercise;
    difficultyChange: 'easier' | 'harder' | 'no_change';
    adjustmentReason: string;
  } {
    // 计算表现评分
    const performanceScore = this.calculateExercisePerformanceScore(userPerformance);
    
    // 确定调整方向
    const difficultyChange = this.determineExerciseDifficultyChange(
      performanceScore,
      exercise.difficulty,
      userProfile
    );
    
    // 调整练习题
    const adjustedExercise = this.adjustExercise(exercise, difficultyChange, userProfile);
    
    // 生成调整理由
    const adjustmentReason = this.generateExerciseAdjustmentReason(
      performanceScore,
      difficultyChange,
      userPerformance
    );

    return {
      adjustedExercise,
      difficultyChange,
      adjustmentReason
    };
  }

  /**
   * 生成难度调整报告
   */
  generateDifficultyAdjustmentReport(
    userId: string,
    adjustmentHistory: DifficultyAdjustment[],
    performanceData: any[],
    timeRange: { start: Date; end: Date }
  ): {
    summary: DifficultyAdjustmentSummary;
    adjustmentTimeline: TimelineEvent[];
    effectivenessAnalysis: EffectivenessAnalysis;
    futureRecommendations: string[];
  } {
    // 生成调整摘要
    const summary = this.generateAdjustmentSummary(adjustmentHistory, timeRange);
    
    // 生成调整时间线
    const adjustmentTimeline = this.generateAdjustmentTimeline(adjustmentHistory, performanceData);
    
    // 分析调整效果
    const effectivenessAnalysis = this.analyzeAdjustmentEffectiveness(
      adjustmentHistory,
      performanceData
    );
    
    // 未来建议
    const futureRecommendations = this.generateFutureDifficultyRecommendations(
      effectivenessAnalysis,
      performanceData
    );

    return {
      summary,
      adjustmentTimeline,
      effectivenessAnalysis,
      futureRecommendations
    };
  }

  private calculateDifficultyAdjustment(
    userProfile: UserLearningProfile,
    currentPath: LearningPath,
    recentSessions: LearningSession[],
    completedExercises: Exercise[],
    learningProgress: LearningProgress,
    aiAnalysis: any
  ): DifficultyAdjustment {
    // 计算各项指标
    const performanceMetrics = this.calculatePerformanceMetrics(recentSessions, completedExercises);
    const learningEfficiency = this.calculateLearningEfficiency(recentSessions, learningProgress);
    const engagementLevel = this.calculateEngagementLevel(recentSessions);
    
    // 综合评估当前难度是否合适
    const difficultyScore = this.evaluateCurrentDifficulty(
      currentPath.difficulty,
      performanceMetrics,
      learningEfficiency,
      engagementLevel,
      userProfile
    );

    // 确定调整类型
    const adjustmentType = this.determineAdjustmentType(difficultyScore);
    
    // 推荐新难度
    const recommendedDifficulty = this.recommendDifficulty(
      currentPath.difficulty,
      adjustmentType,
      userProfile
    );

    return {
      currentDifficulty: currentPath.difficulty,
      recommendedDifficulty,
      reason: this.generateAdjustmentReason(difficultyScore, adjustmentType),
      confidence: this.calculateAdjustmentConfidence(performanceMetrics, recentSessions.length),
      adjustmentType
    };
  }

  private calculatePerformanceMetrics(recentSessions: LearningSession[], completedExercises: Exercise[]): any {
    const sessionSatisfaction = recentSessions.reduce((sum, s) => sum + (s.satisfaction || 3), 0) / Math.max(1, recentSessions.length);
    const exerciseAccuracy = completedExercises.filter(e => e.score && e.score >= 80).length / Math.max(1, completedExercises.length);
    const averageCompletionTime = completedExercises.reduce((sum, e) => sum + e.estimatedTime, 0) / Math.max(1, completedExercises.length);
    const difficulty = recentSessions.reduce((sum, s) => {
      if (s.difficulty === 'too_easy') return sum + 1;
      if (s.difficulty === 'just_right') return sum + 2;
      if (s.difficulty === 'too_hard') return sum + 3;
      return sum + 2;
    }, 0) / Math.max(1, recentSessions.length);

    return {
      sessionSatisfaction,
      exerciseAccuracy,
      averageCompletionTime,
      difficulty,
      overallScore: (sessionSatisfaction * 0.3 + exerciseAccuracy * 100 * 0.4 + (4 - Math.abs(difficulty - 2)) * 25 * 0.3)
    };
  }

  private calculateLearningEfficiency(recentSessions: LearningSession[], learningProgress: LearningProgress): number {
    if (recentSessions.length === 0) return 50;
    
    const recentProgress = this.calculateRecentProgress(recentSessions);
    const totalTime = recentSessions.reduce((sum, s) => sum + s.duration, 0);
    
    return Math.min(100, (recentProgress / Math.max(1, totalTime)) * 10);
  }

  private calculateRecentProgress(recentSessions: LearningSession[]): number {
    // 简化的进度计算
    const completedActivities = recentSessions.reduce((sum, s) => 
      sum + s.activities.filter(a => a.completed).length, 0
    );
    const totalActivities = recentSessions.reduce((sum, s) => sum + s.activities.length, 0);
    
    return totalActivities > 0 ? (completedActivities / totalActivities) * 100 : 0;
  }

  private calculateEngagementLevel(recentSessions: LearningSession[]): number {
    if (recentSessions.length === 0) return 0;
    
    const averageDuration = recentSessions.reduce((sum, s) => sum + s.duration, 0) / recentSessions.length;
    const averageSatisfaction = recentSessions.reduce((sum, s) => sum + (s.satisfaction || 3), 0) / recentSessions.length;
    
    // 结合时长和满意度计算参与度
    return Math.min(100, (averageDuration / 60) * 20 + (averageSatisfaction / 5) * 80);
  }

  private evaluateCurrentDifficulty(
    currentDifficulty: string,
    performanceMetrics: any,
    learningEfficiency: number,
    engagementLevel: number,
    userProfile: UserLearningProfile
  ): number {
    let score = 50; // 基础分数

    // 基于表现指标调整
    if (performanceMetrics.overallScore >= 80) {
      score += 20; // 表现很好，可能需要增加难度
    } else if (performanceMetrics.overallScore <= 40) {
      score -= 20; // 表现较差，需要降低难度
    }

    // 基于学习效率调整
    if (learningEfficiency >= 80) {
      score += 15;
    } else if (learningEfficiency <= 40) {
      score -= 15;
    }

    // 基于参与度调整
    if (engagementLevel >= 80) {
      score += 10;
    } else if (engagementLevel <= 40) {
      score -= 10;
    }

    // 考虑用户偏好
    if (userProfile.preferredDifficulty === 'easy' && score > 60) {
      score = 60;
    } else if (userProfile.preferredDifficulty === 'hard' && score < 40) {
      score = 40;
    }

    return Math.min(100, Math.max(0, score));
  }

  private determineAdjustmentType(difficultyScore: number): 'increase' | 'decrease' | 'maintain' {
    if (difficultyScore >= 65) return 'increase';
    if (difficultyScore <= 35) return 'decrease';
    return 'maintain';
  }

  private recommendDifficulty(
    currentDifficulty: string,
    adjustmentType: 'increase' | 'decrease' | 'maintain',
    userProfile: UserLearningProfile
  ): string {
    if (adjustmentType === 'maintain') return currentDifficulty;

    const difficultyLevels = ['easy', 'medium', 'hard'];
    const currentIndex = difficultyLevels.indexOf(currentDifficulty);

    if (adjustmentType === 'increase') {
      const newIndex = Math.min(currentIndex + 1, difficultyLevels.length - 1);
      return difficultyLevels[newIndex];
    } else {
      const newIndex = Math.max(currentIndex - 1, 0);
      return difficultyLevels[newIndex];
    }
  }

  private generateAdjustmentReason(difficultyScore: number, adjustmentType: 'increase' | 'decrease' | 'maintain'): string {
    if (adjustmentType === 'increase') {
      return `基于优秀的学习表现(${difficultyScore.toFixed(0)}分)，建议提升挑战性以保持学习效果`;
    } else if (adjustmentType === 'decrease') {
      return `当前难度可能偏高(${difficultyScore.toFixed(0)}分)，适当降低有助于建立信心`;
    } else {
      return `当前难度设置合理(${difficultyScore.toFixed(0)}分)，继续保持`;
    }
  }

  private calculateAdjustmentConfidence(performanceMetrics: any, sessionCount: number): number {
    let confidence = 50; // 基础置信度

    // 基于数据量
    if (sessionCount >= 10) confidence += 20;
    else if (sessionCount >= 5) confidence += 10;
    else confidence -= 10;

    // 基于表现一致性
    if (performanceMetrics.overallScore >= 60) confidence += 10;

    return Math.min(100, Math.max(20, confidence));
  }

  private generateDifficultyRecommendations(
    adjustment: DifficultyAdjustment,
    userProfile: UserLearningProfile
  ): AILearningRecommendation[] {
    const recommendations: AILearningRecommendation[] = [];

    recommendations.push({
      id: `diff_adj_${Date.now()}`,
      userId: userProfile.userId,
      type: RecommendationType.DIFFICULTY_CHANGE,
      title: '学习难度调整',
      description: `建议将学习难度从"${adjustment.currentDifficulty}"调整为"${adjustment.recommendedDifficulty}"`,
      reasoning: adjustment.reason,
      priority: adjustment.confidence >= 70 ? 'high' : 'medium',
      actionRequired: true,
      metadata: {
        currentDifficulty: adjustment.currentDifficulty,
        recommendedDifficulty: adjustment.recommendedDifficulty,
        confidence: adjustment.confidence
      },
      createdAt: new Date(),
      isRead: false,
      isActioned: false
    });

    return recommendations;
  }

  private updateModuleDifficulties(
    currentPath: LearningPath,
    adjustment: DifficultyAdjustment
  ): LearningModule[] | undefined {
    if (adjustment.adjustmentType === 'maintain') return undefined;

    return currentPath.modules.map(module => {
      if (module.status === 'not_started') {
        return {
          ...module,
          difficulty: adjustment.recommendedDifficulty as 'easy' | 'medium' | 'hard'
        };
      }
      return module;
    });
  }

  private generateAdjustmentRationale(
    adjustment: DifficultyAdjustment,
    recentSessions: LearningSession[],
    completedExercises: Exercise[]
  ): string {
    const sessionCount = recentSessions.length;
    const averageSatisfaction = recentSessions.reduce((sum, s) => sum + (s.satisfaction || 3), 0) / Math.max(1, sessionCount);
    const exerciseSuccessRate = completedExercises.filter(e => e.score && e.score >= 70).length / Math.max(1, completedExercises.length);

    return `基于最近${sessionCount}次学习会话的分析：平均满意度${averageSatisfaction.toFixed(1)}/5，练习成功率${(exerciseSuccessRate * 100).toFixed(0)}%。${adjustment.reason}`;
  }

  private calculateRealtimePerformance(currentSession: LearningSession, sessionNumber: number): any {
    const completedActivities = currentSession.activities.filter(a => a.completed);
    const completionRate = currentSession.activities.length > 0 ? completedActivities.length / currentSession.activities.length : 0;
    
    return {
      completionRate,
      satisfaction: currentSession.satisfaction || 3,
      sessionProgress: sessionNumber,
      timeEfficiency: currentSession.duration > 0 ? completionRate / (currentSession.duration / 60) : 0
    };
  }

  private shouldAdjustDifficulty(performanceMetrics: any, userProfile: UserLearningProfile, currentModule: LearningModule): boolean {
    // 如果表现极好或极差，立即调整
    if (performanceMetrics.completionRate >= 90 && performanceMetrics.satisfaction >= 4) return true;
    if (performanceMetrics.completionRate <= 30 || performanceMetrics.satisfaction <= 2) return true;
    
    return false;
  }

  private suggestNewDifficulty(
    performanceMetrics: any,
    currentDifficulty: string,
    userProfile: UserLearningProfile
  ): string {
    if (performanceMetrics.completionRate >= 90 && performanceMetrics.satisfaction >= 4) {
      return 'hard';
    } else if (performanceMetrics.completionRate <= 30 || performanceMetrics.satisfaction <= 2) {
      return 'easy';
    }
    return currentDifficulty;
  }

  private generateRealtimeAdjustmentReason(
    performanceMetrics: any,
    currentDifficulty: string,
    suggestedDifficulty: string
  ): string {
    if (suggestedDifficulty === 'hard') {
      return `当前表现优秀(完成率${(performanceMetrics.completionRate * 100).toFixed(0)}%)，建议提升挑战性`;
    } else if (suggestedDifficulty === 'easy') {
      return `当前难度较高(完成率${(performanceMetrics.completionRate * 100).toFixed(0)}%)，建议降低难度`;
    }
    return '当前难度设置合理';
  }

  private suggestImmediateActions(
    performanceMetrics: any,
    suggestedDifficulty: string,
    currentModule: LearningModule
  ): string[] {
    const actions: string[] = [];

    if (suggestedDifficulty === 'hard') {
      actions.push('增加练习的复杂度');
      actions.push('引入更高级的概念');
      actions.push('减少提示和指导');
    } else if (suggestedDifficulty === 'easy') {
      actions.push('提供更详细的解释');
      actions.push('增加练习和指导');
      actions.push('分解复杂任务');
    } else {
      actions.push('继续保持当前学习节奏');
      actions.push('关注学习深度而非速度');
    }

    return actions;
  }

  private analyzeLearningVelocity(historicalPerformance: any[]): number {
    if (historicalPerformance.length < 2) return 1;

    // 计算学习速度（简化版）
    const recentPerformance = historicalPerformance.slice(-5);
    const averageScore = recentPerformance.reduce((sum, p) => sum + p.score, 0) / recentPerformance.length;
    
    return averageScore / 50; // 标准化到0-2的范围
  }

  private generateDifficultyCurve(
    learningVelocity: number,
    currentLevel: string,
    learningGoals: any[]
  ): DifficultyPoint[] {
    const curve: DifficultyPoint[] = [];
    const totalWeeks = 12; // 假设12周的学习周期
    
    for (let week = 0; week < totalWeeks; week++) {
      const progressRatio = week / totalWeeks;
      const difficultyValue = this.calculateDifficultyAtWeek(progressRatio, learningVelocity, currentLevel);
      
      curve.push({
        week,
        difficultyValue,
        recommendedDifficulty: this.mapDifficultyValue(difficultyValue),
        confidence: Math.max(0.5, 1 - progressRatio * 0.3) // 置信度随时间递减
      });
    }

    return curve;
  }

  private calculateDifficultyAtWeek(progressRatio: number, learningVelocity: number, currentLevel: string): number {
    let baseDifficulty = 1; // 默认中等难度

    if (currentLevel === 'beginner') baseDifficulty = 0.5;
    if (currentLevel === 'advanced') baseDifficulty = 1.5;

    // 考虑学习速度
    const velocityAdjustment = (learningVelocity - 1) * 0.3;
    
    // 考虑进度（随时间逐渐增加难度）
    const progressAdjustment = progressRatio * 0.5;

    return Math.max(0, Math.min(2, baseDifficulty + velocityAdjustment + progressAdjustment));
  }

  private mapDifficultyValue(value: number): string {
    if (value < 0.6) return 'easy';
    if (value < 1.4) return 'medium';
    return 'hard';
  }

  private calculatePredictionConfidence(historicalPerformance: any[]): number {
    if (historicalPerformance.length === 0) return 0.3;
    if (historicalPerformance.length < 5) return 0.5;
    if (historicalPerformance.length < 10) return 0.7;
    return 0.9;
  }

  private calculateOptimalAdjustmentFrequency(userProfile: UserLearningProfile, learningVelocity: number): number {
    let baseFrequency = 7; // 默认每周调整一次

    // 根据学习速度调整
    if (learningVelocity > 1.5) baseFrequency = 5; // 学得快，调整更频繁
    if (learningVelocity < 0.7) baseFrequency = 10; // 学得慢，调整较少

    // 根据学习风格调整
    if (userProfile.preferredLearningStyle.includes('interactive')) {
      baseFrequency -= 1; // 互动学习者适应更快
    }

    return Math.max(3, Math.min(14, baseFrequency));
  }

  private analyzeDifficultyFactors(
    userProfile: UserLearningProfile,
    targetSkill: string,
    currentSkillLevel: number,
    learningHistory: any[]
  ): DifficultyFactor[] {
    const factors: DifficultyFactor[] = [];

    // 基础能力因素
    factors.push({
      name: '基础能力',
      value: currentSkillLevel / 100,
      weight: 0.3,
      description: '当前技能水平'
    });

    // 学习速度因素
    const learningSpeed = this.calculateLearningSpeed(learningHistory);
    factors.push({
      name: '学习速度',
      value: learningSpeed,
      weight: 0.25,
      description: '历史学习表现'
    });

    // 兴趣水平因素
    const interestLevel = userProfile.interests.includes(targetSkill) ? 0.8 : 0.5;
    factors.push({
      name: '兴趣水平',
      value: interestLevel,
      weight: 0.2,
      description: '对该技能的兴趣程度'
    });

    // 时间投入因素
    const timeCommitment = userProfile.availableTimePerDay / 120; // 标准化到0-1
    factors.push({
      name: '时间投入',
      value: Math.min(1, timeCommitment),
      weight: 0.15,
      description: '每日可投入的学习时间'
    });

    // 学习风格适配因素
    const styleMatch = this.calculateStyleMatch(targetSkill, userProfile.preferredLearningStyle);
    factors.push({
      name: '学习风格适配',
      value: styleMatch,
      weight: 0.1,
      description: '学习风格与技能的匹配度'
    });

    return factors;
  }

  private calculateLearningSpeed(learningHistory: any[]): number {
    if (learningHistory.length === 0) return 0.5;
    
    // 简化的学习速度计算
    const recentPerformance = learningHistory.slice(-5);
    const averageProgress = recentPerformance.reduce((sum, h) => sum + h.progressGain, 0) / recentPerformance.length;
    
    return Math.min(1, averageProgress / 10);
  }

  private calculateStyleMatch(targetSkill: string, learningStyles: string[]): number {
    // 简化的学习风格匹配度计算
    const skillStyleMap: Record<string, string[]> = {
      'programming': ['visual', 'interactive'],
      'design': ['visual', 'kinesthetic'],
      'language': ['auditory', 'reading'],
      'music': ['auditory', 'kinesthetic']
    };

    const matchingStyles = skillStyleMap[targetSkill] || [];
    const matchCount = matchingStyles.filter(style => learningStyles.includes(style)).length;
    
    return matchCount / Math.max(1, matchingStyles.length);
  }

  private calculatePersonalizedDifficulty(difficultyFactors: DifficultyFactor[]): string {
    const weightedScore = difficultyFactors.reduce((sum, factor) => sum + factor.value * factor.weight, 0);
    
    if (weightedScore < 0.4) return 'easy';
    if (weightedScore < 0.7) return 'medium';
    return 'hard';
  }

  private setAdaptiveParameters(userProfile: UserLearningProfile, difficultyFactors: DifficultyFactor[]): AdaptiveParameter[] {
    return [
      {
        name: 'hintFrequency',
        value: this.calculateHintFrequency(difficultyFactors),
        description: '提示频率',
        adjustable: true
      },
      {
        name: 'exerciseComplexity',
        value: this.calculateExerciseComplexity(difficultyFactors),
        description: '练习复杂度',
        adjustable: true
      },
      {
        name: 'contentDepth',
        value: this.calculateContentDepth(difficultyFactors),
        description: '内容深度',
        adjustable: false
      }
    ];
  }

  private calculateHintFrequency(difficultyFactors: DifficultyFactor[]): number {
    const skillLevel = difficultyFactors.find(f => f.name === '基础能力')?.value || 0.5;
    return Math.max(0.1, 1 - skillLevel); // 技能水平越低，提示越频繁
  }

  private calculateExerciseComplexity(difficultyFactors: DifficultyFactor[]): number {
    const learningSpeed = difficultyFactors.find(f => f.name === '学习速度')?.value || 0.5;
    return Math.min(1, 0.5 + learningSpeed); // 学习速度越快，练习越复杂
  }

  private calculateContentDepth(difficultyFactors: DifficultyFactor[]): number {
    const interestLevel = difficultyFactors.find(f => f.name === '兴趣水平')?.value || 0.5;
    return Math.min(1, 0.7 + interestLevel * 0.3); // 兴趣越高，内容越深入
  }

  private calculateExpectedChallengeLevel(
    recommendedDifficulty: string,
    difficultyFactors: DifficultyFactor[]
  ): number {
    let baseChallenge = 50; // 基础挑战水平

    if (recommendedDifficulty === 'easy') baseChallenge = 30;
    if (recommendedDifficulty === 'hard') baseChallenge = 70;

    // 根据因素调整
    const skillLevel = difficultyFactors.find(f => f.name === '基础能力')?.value || 0.5;
    const adjustment = (skillLevel - 0.5) * 20;

    return Math.max(10, Math.min(90, baseChallenge + adjustment));
  }

  private calculateExercisePerformanceScore(userPerformance: any): number {
    const accuracyWeight = 0.4;
    const timeWeight = 0.3;
    const attemptsWeight = 0.2;
    const hintsWeight = 0.1;

    const accuracyScore = userPerformance.accuracy;
    const timeScore = Math.max(0, 1 - (userPerformance.timeSpent - userPerformance.estimatedTime) / userPerformance.estimatedTime);
    const attemptsScore = Math.max(0, 1 - (userPerformance.attempts - 1) / 3); // 假设3次尝试为正常
    const hintsScore = Math.max(0, 1 - userPerformance.hintsUsed / 3); // 假设3次提示为正常

    return accuracyScore * accuracyWeight + timeScore * timeWeight + 
           attemptsScore * attemptsWeight + hintsScore * hintsWeight;
  }

  private determineExerciseDifficultyChange(
    performanceScore: number,
    currentDifficulty: string,
    userProfile: UserLearningProfile
  ): 'easier' | 'harder' | 'no_change' {
    if (performanceScore >= 0.8) return 'harder';
    if (performanceScore <= 0.4) return 'easier';
    return 'no_change';
  }

  private adjustExercise(
    exercise: Exercise,
    difficultyChange: 'easier' | 'harder' | 'no_change',
    userProfile: UserLearningProfile
  ): Exercise {
    if (difficultyChange === 'no_change') return exercise;

    const adjustedExercise = { ...exercise };

    if (difficultyChange === 'easier') {
      adjustedExercise.estimatedTime = Math.max(15, exercise.estimatedTime * 0.8);
      adjustedExercise.hints = [...exercise.hints, '额外提示：仔细阅读题目要求'];
      if (exercise.difficulty === 'hard') adjustedExercise.difficulty = 'medium';
      else if (exercise.difficulty === 'medium') adjustedExercise.difficulty = 'easy';
    } else {
      adjustedExercise.estimatedTime = exercise.estimatedTime * 1.2;
      if (exercise.difficulty === 'easy') adjustedExercise.difficulty = 'medium';
      else if (exercise.difficulty === 'medium') adjustedExercise.difficulty = 'hard';
    }

    return adjustedExercise;
  }

  private generateExerciseAdjustmentReason(
    performanceScore: number,
    difficultyChange: 'easier' | 'harder' | 'no_change',
    userPerformance: any
  ): string {
    if (difficultyChange === 'harder') {
      return `表现优秀(得分${(performanceScore * 100).toFixed(0)}%)，增加挑战性`;
    } else if (difficultyChange === 'easier') {
      return `表现有待提高(得分${(performanceScore * 100).toFixed(0)}%)，降低难度`;
    }
    return '表现良好，维持当前难度';
  }

  // 报告生成相关方法
  private generateAdjustmentSummary(adjustmentHistory: DifficultyAdjustment[], timeRange: { start: Date; end: Date }): DifficultyAdjustmentSummary {
    const filteredAdjustments = adjustmentHistory.filter(adj => 
      (adj.createdAt || new Date()) >= timeRange.start && (adj.createdAt || new Date()) <= timeRange.end
    );

    const increaseCount = filteredAdjustments.filter(adj => adj.adjustmentType === 'increase').length;
    const decreaseCount = filteredAdjustments.filter(adj => adj.adjustmentType === 'decrease').length;
    const maintainCount = filteredAdjustments.filter(adj => adj.adjustmentType === 'maintain').length;

    const averageConfidence = filteredAdjustments.reduce((sum, adj) => sum + adj.confidence, 0) / Math.max(1, filteredAdjustments.length);

    return {
      totalAdjustments: filteredAdjustments.length,
      increaseCount,
      decreaseCount,
      maintainCount,
      averageConfidence: Math.round(averageConfidence),
      mostCommonDifficulty: this.findMostCommonDifficulty(filteredAdjustments)
    };
  }

  private generateAdjustmentTimeline(adjustmentHistory: DifficultyAdjustment[], performanceData: any[]): TimelineEvent[] {
    // 简化的时间线生成
    return adjustmentHistory.slice(-10).map(adj => ({
      date: adj.createdAt || new Date(),
      type: 'difficulty_adjustment',
      description: `难度调整：${adj.currentDifficulty} → ${adj.recommendedDifficulty}`,
      confidence: adj.confidence,
      impact: this.calculateAdjustmentImpact(adj, performanceData)
    }));
  }

  private analyzeAdjustmentEffectiveness(adjustmentHistory: DifficultyAdjustment[], performanceData: any[]): EffectivenessAnalysis {
    // 简化的效果分析
    const successfulAdjustments = adjustmentHistory.filter(adj => adj.confidence >= 70).length;
    const successRate = adjustmentHistory.length > 0 ? successfulAdjustments / adjustmentHistory.length : 0;

    return {
      overallSuccessRate: Math.round(successRate * 100),
      performanceImprovement: this.calculatePerformanceImprovement(adjustmentHistory, performanceData),
      userSatisfaction: this.calculateUserSatisfactionAdjustment(adjustmentHistory),
      optimalAdjustmentFrequency: this.calculateOptimalFrequency(adjustmentHistory)
    };
  }

  private generateFutureDifficultyRecommendations(effectivenessAnalysis: EffectivenessAnalysis, performanceData: any[]): string[] {
    const recommendations: string[] = [];

    if (effectivenessAnalysis.overallSuccessRate < 60) {
      recommendations.push('建议增加数据收集量以提高调整准确性');
    }

    if (effectivenessAnalysis.performanceImprovement < 20) {
      recommendations.push('考虑调整算法以更好地适应用户学习模式');
    }

    recommendations.push('保持当前的调整频率，表现良好');

    return recommendations;
  }

  private findMostCommonDifficulty(adjustments: DifficultyAdjustment[]): string {
    const difficultyCount: Record<string, number> = {};
    adjustments.forEach(adj => {
      difficultyCount[adj.recommendedDifficulty] = (difficultyCount[adj.recommendedDifficulty] || 0) + 1;
    });

    return Object.entries(difficultyCount).sort(([, a], [, b]) => b - a)[0]?.[0] || 'medium';
  }

  private calculateAdjustmentImpact(adjustment: DifficultyAdjustment, performanceData: any[]): number {
    // 简化的影响计算
    return Math.random() * 20 + 60; // 60-80的随机影响分数
  }

  private calculatePerformanceImprovement(adjustmentHistory: DifficultyAdjustment[], performanceData: any[]): number {
    // 简化的改进计算
    return Math.min(50, adjustmentHistory.length * 3);
  }

  private calculateUserSatisfactionAdjustment(adjustmentHistory: DifficultyAdjustment[]): number {
    // 基于调整置信度计算用户满意度
    const averageConfidence = adjustmentHistory.reduce((sum, adj) => sum + adj.confidence, 0) / Math.max(1, adjustmentHistory.length);
    return Math.min(100, averageConfidence * 1.2);
  }

  private calculateOptimalFrequency(adjustmentHistory: DifficultyAdjustment[]): number {
    // 计算最佳调整频率（天数）
    if (adjustmentHistory.length === 0) return 7;
    
    const intervals: number[] = [];
    const sortedAdjustments = adjustmentHistory.sort((a, b) => (a.createdAt?.getTime() || 0) - (b.createdAt?.getTime() || 0));
    
    for (let i = 1; i < sortedAdjustments.length; i++) {
      const interval = ((sortedAdjustments[i].createdAt?.getTime() || 0) - (sortedAdjustments[i-1].createdAt?.getTime() || 0)) / (1000 * 60 * 60 * 24);
      intervals.push(interval);
    }

    return intervals.length > 0 ? Math.round(intervals.reduce((sum, interval) => sum + interval, 0) / intervals.length) : 7;
  }
}

// 辅助类型定义
interface DifficultyPoint {
  week: number;
  difficultyValue: number;
  recommendedDifficulty: string;
  confidence: number;
}

interface DifficultyFactor {
  name: string;
  value: number;
  weight: number;
  description: string;
}

interface AdaptiveParameter {
  name: string;
  value: number;
  description: string;
  adjustable: boolean;
}

interface DifficultyAdjustmentSummary {
  totalAdjustments: number;
  increaseCount: number;
  decreaseCount: number;
  maintainCount: number;
  averageConfidence: number;
  mostCommonDifficulty: string;
}

interface TimelineEvent {
  date: Date;
  type: string;
  description: string;
  confidence: number;
  impact: number;
}

interface EffectivenessAnalysis {
  overallSuccessRate: number;
  performanceImprovement: number;
  userSatisfaction: number;
  optimalAdjustmentFrequency: number;
}

export const difficultyAdjustmentService = new DifficultyAdjustmentService();