import { 
  UserLearningProfile, 
  LearningPath, 
  LearningModule, 
  LearningContent, 
  Exercise,
  LearningGoal,
  SkillCategory,
  LearningStyle,
  ContentType,
  ExerciseType,
  LearningAnalysisResult,
  AILearningRecommendation,
  RecommendationType,
  OptimalSession,
  DifficultyAdjustment,
  PerformanceMetrics,
  LearningPattern
} from '@/types/learning';
import { ChatOpenAI } from "@langchain/openai";
import {
  SystemMessage,
  HumanMessage,
  BaseMessage,
  AIMessageChunk,
} from "@langchain/core/messages";

interface ModelConfig {
  model: string;
  temperature?: number;
  max_tokens?: number;
}

// LLM 配置接口
interface ModelConfig {
  model: string; // 必选
  thinking?: "enabled" | "disabled"; // 可选
  caching?: "enabled" | "disabled"; // 可选
  temperature?: number;
  frequency_penalty?: number;
  top_p?: number;
  max_tokens?: number;
  max_completion_tokens?: number;
}

/**
 * 调用大语言模型流式输出
 */
export async function* callLLM(
  messages: BaseMessage[],
  config: ModelConfig
): AsyncGenerator<AIMessageChunk> {
  const apiKey = process.env.COZE_WORKLOAD_IDENTITY_API_KEY;
  const baseURL = process.env.COZE_INTEGRATION_MODEL_BASE_URL;
  
  if (!baseURL || !apiKey) {
    throw new Error("Missing environment variables: COZE_INTEGRATION_BASE_URL or COZE_WORKLOAD_IDENTITY_API_KEY");
  }
  
  const streaming = true;

  const llm = new ChatOpenAI({
    modelName: "doubao-seed-1-6-251015",
    apiKey: apiKey,
    configuration: {
      baseURL: baseURL,
    },
    streaming: streaming,
    temperature: config.temperature,
    frequencyPenalty: config.frequency_penalty,
    topP: config.top_p,
    maxTokens: config.max_tokens,
    modelKwargs: {
      thinking: {
        type: config.thinking,
      },
      ...(config.max_completion_tokens && {
        max_completion_tokens: config.max_completion_tokens,
      }),
    },
  });

  // 模型名称已在构造函数中设置，这里不需要额外设置

  const stream = await llm.stream(messages);

  for await (const chunk of stream) {
    yield chunk;
  }
}

/**
 * AI学习路径生成服务
 */
export class AILearningService {
  
  /**
   * 根据用户档案生成个性化学习路径
   */
  async generateLearningPath(userProfile: UserLearningProfile): Promise<LearningPath> {
    const prompt = this.buildLearningPathPrompt(userProfile);
    
    const messages: BaseMessage[] = [
      new SystemMessage(`
你是一位经验丰富的教育专家和学习路径设计师。你的任务是根据用户的学习档案，为其生成个性化的学习路径。

请基于以下要求生成学习路径：
1. 考虑用户的当前水平、学习目标和偏好
2. 确保难度递进合理，符合"最近发展区"理论
3. 结合用户的学习风格偏好
4. 考虑用户的可用时间安排
5. 确保内容实用性和趣味性

请以JSON格式返回学习路径，包含以下字段：
{
  "title": "学习路径标题",
  "description": "详细描述",
  "modules": [
    {
      "title": "模块标题",
      "description": "模块描述",
      "objectives": ["学习目标1", "学习目标2"],
      "estimatedHours": 预估小时数,
      "difficulty": "easy|medium|hard",
      "order": 模块顺序
    }
  ],
  "estimatedTotalHours": 总预估小时数,
  "difficulty": "整体难度"
}
      `),
      new HumanMessage(prompt)
    ];

    try {
      let fullResponse = "";
      for await (const chunk of callLLM(messages, { 
        model: "doubao-seed-1-6-251015",
        temperature: 0.7,
        max_tokens: 2000 
      })) {
        fullResponse += chunk.content;
      }

      const aiResponse = JSON.parse(fullResponse);
      return this.convertToLearningPath(aiResponse, userProfile);
    } catch (error) {
      console.error('生成学习路径失败:', error);
      throw new Error('AI学习路径生成失败');
    }
  }

  /**
   * 分析用户学习表现并提供调整建议
   */
  async analyzeLearningProgress(
    userId: string,
    recentSessions: any[],
    userProfile: UserLearningProfile
  ): Promise<LearningAnalysisResult> {
    const prompt = this.buildAnalysisPrompt(userId, recentSessions, userProfile);
    
    const messages: BaseMessage[] = [
      new SystemMessage(`
你是一位学习分析专家。分析用户的学习数据，提供个性化建议。

请分析以下方面：
1. 学习表现和进步情况
2. 学习模式识别
3. 困难点和优势
4. 下一步学习建议
5. 难度调整建议

请以JSON格式返回分析结果：
{
  "currentPerformance": {
    "averageAccuracy": 0-100,
    "completionRate": 0-100,
    "timeEfficiency": 0-100,
    "retentionRate": 0-100,
    "engagementScore": 0-100,
    "overallProgress": 0-100
  },
  "learningPatterns": [
    {
      "pattern": "模式描述",
      "description": "详细说明",
      "confidence": 0-100,
      "impact": "positive|negative|neutral"
    }
  ],
  "recommendations": [
    {
      "type": "模块调整|难度调整|节奏调整|资源推荐",
      "title": "建议标题",
      "description": "详细描述",
      "reasoning": "建议理由",
      "priority": "high|medium|low"
    }
  ],
  "nextOptimalSession": {
    "recommendedDuration": 分钟数,
    "optimalTimeOfDay": "最佳学习时间",
    "suggestedDifficulty": "建议难度",
    "focusAreas": ["重点1", "重点2"]
  },
  "difficultyAdjustment": {
    "recommendedDifficulty": "建议难度",
    "reason": "调整原因",
    "confidence": 0-100,
    "adjustmentType": "increase|decrease|maintain"
  }
}
      `),
      new HumanMessage(prompt)
    ];

    try {
      let fullResponse = "";
      for await (const chunk of callLLM(messages, { 
        model: "doubao-seed-1-6-251015",
        temperature: 0.3,
        max_tokens: 3000 
      })) {
        fullResponse += chunk.content;
      }

      const aiResponse = JSON.parse(fullResponse);
      return this.convertToAnalysisResult(aiResponse, userId);
    } catch (error) {
      console.error('学习分析失败:', error);
      throw new Error('AI学习分析失败');
    }
  }

  /**
   * 生成个性化学习资源推荐
   */
  async recommendLearningResources(
    userProfile: UserLearningProfile,
    currentModule: LearningModule,
    userProgress: any
  ): Promise<any[]> {
    const prompt = this.buildResourceRecommendationPrompt(userProfile, currentModule, userProgress);
    
    const messages: BaseMessage[] = [
      new SystemMessage(`
你是一个教育资源推荐专家。根据用户的学习进度和偏好，推荐合适的学习资源。

推荐标准：
1. 匹配用户的学习风格
2. 适合当前难度水平
3. 补充当前模块的不足
4. 提供多样化内容类型
5. 优先高质量和免费资源

请以JSON格式返回推荐资源列表：
{
  "resources": [
    {
      "title": "资源标题",
      "description": "详细描述",
      "type": "教程|文档|视频|文章|互动|工具",
      "url": "链接地址",
      "difficulty": "beginner|intermediate|advanced",
      "estimatedTime": 分钟数,
      "learningStyles": ["视觉", "听觉", "动手"],
      "isFree": true,
      "reason": "推荐理由"
    }
  ]
}
      `),
      new HumanMessage(prompt)
    ];

    try {
      let fullResponse = "";
      for await (const chunk of callLLM(messages, { 
        model: "doubao-seed-1-6-251015",
        temperature: 0.5,
        max_tokens: 2000 
      })) {
        fullResponse += chunk.content;
      }

      const aiResponse = JSON.parse(fullResponse);
      return aiResponse.resources || [];
    } catch (error) {
      console.error('资源推荐失败:', error);
      throw new Error('AI资源推荐失败');
    }
  }

  /**
   * 生成智能学习提醒
   */
  async generateSmartReminder(
    userId: string,
    userProfile: UserLearningProfile,
    lastActivity: Date
  ): Promise<string> {
    const daysSinceLastActivity = Math.floor((Date.now() - lastActivity.getTime()) / (1000 * 60 * 60 * 24));
    
    const messages: BaseMessage[] = [
      new SystemMessage(`
你是一个学习激励专家。根据用户的学习情况和个性，生成个性化的学习提醒。

提醒应该：
1. 语气亲切鼓励
2. 根据离开时间长短调整内容
3. 考虑用户的学习目标和进度
4. 提供具体可行的下一步建议
5. 保持简洁有力

请直接返回提醒文本，不需要JSON格式。
      `),
      new HumanMessage(`
用户信息：
- 离开学习已经${daysSinceLastActivity}天
- 学习目标：${userProfile.learningGoals.map(g => g.targetSkill).join(', ')}
- 当前水平：${userProfile.currentLevel}
- 学习风格：${userProfile.preferredLearningStyle.join(', ')}
- 每天可用时间：${userProfile.availableTimePerDay}分钟

请生成一个个性化的学习提醒。
      `)
    ];

    try {
      let fullResponse = "";
      for await (const chunk of callLLM(messages, { 
        model: "doubao-seed-1-6-251015",
        temperature: 0.8,
        max_tokens: 500 
      })) {
        fullResponse += chunk.content;
      }

      return fullResponse.trim();
    } catch (error) {
      console.error('生成提醒失败:', error);
      return "学习是一个循序渐进的过程，继续加油！";
    }
  }

  private buildLearningPathPrompt(userProfile: UserLearningProfile): string {
    return `
用户学习档案：
- 当前水平：${userProfile.currentLevel}
- 学习目标：${userProfile.learningGoals.map(g => `${g.targetSkill} (${g.targetLevel})`).join(', ')}
- 学习风格：${userProfile.preferredLearningStyle.join(', ')}
- 每天可用时间：${userProfile.availableTimePerDay}分钟
- 偏好难度：${userProfile.preferredDifficulty}
- 优势：${userProfile.strengths.join(', ')}
- 待提升：${userProfile.weaknesses.join(', ')}
- 兴趣领域：${userProfile.interests.join(', ')}

请为该用户设计一个完整的学习路径。
    `;
  }

  private buildAnalysisPrompt(
    userId: string, 
    recentSessions: any[], 
    userProfile: UserLearningProfile
  ): string {
    return `
用户ID：${userId}
用户档案：
- 当前水平：${userProfile.currentLevel}
- 学习目标：${userProfile.learningGoals.map(g => g.targetSkill).join(', ')}
- 学习风格：${userProfile.preferredLearningStyle.join(', ')}

最近学习会话数据：
${JSON.stringify(recentSessions.slice(0, 10), null, 2)}

请分析该用户的学习表现并提供改进建议。
    `;
  }

  private buildResourceRecommendationPrompt(
    userProfile: UserLearningProfile,
    currentModule: LearningModule,
    userProgress: any
  ): string {
    return `
用户档案：
- 学习风格：${userProfile.preferredLearningStyle.join(', ')}
- 当前水平：${userProfile.currentLevel}
- 偏好难度：${userProfile.preferredDifficulty}

当前学习模块：
- 模块名：${currentModule.title}
- 描述：${currentModule.description}
- 难度：${currentModule.difficulty}
- 进度：${currentModule.progress}%

学习进度：
${JSON.stringify(userProgress, null, 2)}

请为用户推荐合适的学习资源。
    `;
  }

  private convertToLearningPath(aiResponse: any, userProfile: UserLearningProfile): LearningPath {
    return {
      id: `path_${Date.now()}`,
      userId: userProfile.userId,
      title: aiResponse.title,
      description: aiResponse.description,
      skillCategory: userProfile.learningGoals[0]?.skillCategory || SkillCategory.PROGRAMMING,
      targetSkill: userProfile.learningGoals[0]?.targetSkill || '综合技能',
      currentLevel: userProfile.currentLevel,
      targetLevel: userProfile.learningGoals[0]?.targetLevel || 'intermediate',
      modules: (aiResponse.modules || []).map((module: any, index: number) => ({
        id: `module_${Date.now()}_${index}`,
        title: module.title,
        description: module.description,
        objectives: module.objectives || [],
        content: [],
        exercises: [],
        estimatedHours: module.estimatedHours || 10,
        difficulty: module.difficulty || 'medium',
        prerequisites: [],
        status: index === 0 ? 'not_started' : 'not_started',
        progress: 0,
        order: index
      })),
      estimatedTotalHours: aiResponse.estimatedTotalHours || 100,
      currentModuleIndex: 0,
      progress: 0,
      difficulty: aiResponse.difficulty || 'medium',
      learningStyle: userProfile.preferredLearningStyle,
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true
    };
  }

  private convertToAnalysisResult(aiResponse: any, userId: string): LearningAnalysisResult {
    return {
      userId,
      currentPerformance: aiResponse.currentPerformance || {
        averageAccuracy: 0,
        completionRate: 0,
        timeEfficiency: 0,
        retentionRate: 0,
        engagementScore: 0,
        overallProgress: 0
      },
      learningPatterns: (aiResponse.learningPatterns || []).map((pattern: any) => ({
        pattern: pattern.pattern,
        description: pattern.description,
        confidence: pattern.confidence || 50,
        impact: pattern.impact || 'neutral'
      })),
      recommendations: (aiResponse.recommendations || []).map((rec: any, index: number) => ({
        id: `rec_${Date.now()}_${index}`,
        userId,
        type: this.mapRecommendationType(rec.type),
        title: rec.title,
        description: rec.description,
        reasoning: rec.reasoning,
        priority: rec.priority || 'medium',
        actionRequired: true,
        metadata: {},
        createdAt: new Date(),
        isRead: false,
        isActioned: false
      })),
      nextOptimalSession: aiResponse.nextOptimalSession || {
        recommendedDuration: 60,
        optimalTimeOfDay: 'morning',
        suggestedModuleId: '',
        suggestedDifficulty: 'medium',
        focusAreas: []
      },
      difficultyAdjustment: aiResponse.difficultyAdjustment || {
        currentDifficulty: 'medium',
        recommendedDifficulty: 'medium',
        reason: '维持当前难度',
        confidence: 50,
        adjustmentType: 'maintain'
      }
    };
  }

  private mapRecommendationType(type: string): RecommendationType {
    const typeMap: Record<string, RecommendationType> = {
      '模块调整': RecommendationType.MODULE_ADJUSTMENT,
      '难度调整': RecommendationType.DIFFICULTY_CHANGE,
      '节奏调整': RecommendationType.PACE_ADJUSTMENT,
      '资源推荐': RecommendationType.RESOURCE_RECOMMENDATION,
      'break_reminder': RecommendationType.BREAK_REMINDER,
      'review_session': RecommendationType.REVIEW_SESSION,
      'goal_update': RecommendationType.GOAL_UPDATE
    };
    return typeMap[type] || RecommendationType.RESOURCE_RECOMMENDATION;
  }
}

export const aiLearningService = new AILearningService();