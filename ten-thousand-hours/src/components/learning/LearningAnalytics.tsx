"use client";

import { useState, useEffect } from "react";
import {
  Brain,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Clock,
  Target,
  Zap,
  Award,
  Calendar,
  BookOpen,
  Code,
  Palette,
  Music,
  ChefHat,
  Globe,
  Lightbulb,
  AlertTriangle,
  CheckCircle,
  Star,
  Activity,
  PieChart,
  LineChart,
  Eye,
  Heart,
  HandMetal,
  Utensils,
  Camera,
  PenTool,
  Guitar,
  Piano
} from "lucide-react";
import { Progress } from "@radix-ui/react-progress";

import { 
  UserLearningProfile, 
  LearningAnalysisResult, 
  PerformanceMetrics,
  LearningPattern,
  SkillCategory,
  LearningSession,
  AILearningRecommendation
} from "@/types/learning";

interface LearningAnalyticsProps {
  userProfile: UserLearningProfile | null;
  currentSkillCategory: SkillCategory | null;
  onAnalyze: () => void;
}

// 技能类型配置
const SKILL_CATEGORIES = {
  [SkillCategory.PROGRAMMING]: {
    name: "编程开发",
    icon: Code,
    color: "blue",
    bgColor: "from-blue-500 to-blue-600",
    metrics: ["代码质量", "算法思维", "调试能力", "项目实践", "知识应用"],
    unit: "行代码"
  },
  [SkillCategory.DESIGN]: {
    name: "设计创作", 
    icon: Palette,
    color: "purple",
    bgColor: "from-purple-500 to-purple-600",
    metrics: ["色彩搭配", "构图能力", "创意思维", "软件操作", "审美水平"],
    unit: "个作品"
  },
  [SkillCategory.MUSIC]: {
    name: "音乐演奏",
    icon: Music,
    color: "pink",
    bgColor: "from-pink-500 to-pink-600", 
    metrics: ["节奏感", "音准", "技巧", "表现力", "乐理知识"],
    unit: "分钟练习"
  },
  [SkillCategory.LANGUAGE]: {
    name: "语言学习",
    icon: Globe,
    color: "green",
    bgColor: "from-green-500 to-green-600",
    metrics: ["词汇量", "语法", "发音", "听力", "口语"],
    unit: "个单词"
  },
  [SkillCategory.BUSINESS]: {
    name: "商业技能",
    icon: Award,
    color: "orange",
    bgColor: "from-orange-500 to-orange-600",
    metrics: ["市场分析", "策略制定", "团队管理", "沟通能力", "执行能力"],
    unit: "个案例"
  },
  [SkillCategory.LIFE_SKILLS]: {
    name: "生活技能",
    icon: ChefHat,
    color: "yellow",
    bgColor: "from-yellow-500 to-yellow-600",
    metrics: ["基础知识", "操作技巧", "创新能力", "时间管理", "成本控制"],
    unit: "次实践"
  }
};

export default function LearningAnalytics({ userProfile, currentSkillCategory, onAnalyze }: LearningAnalyticsProps) {
  const [analysisResult, setAnalysisResult] = useState<LearningAnalysisResult | null>(null);
  const [selectedTimeRange, setSelectedTimeRange] = useState<'week' | 'month' | 'quarter' | 'year'>('month');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<SkillCategory>(currentSkillCategory || SkillCategory.PROGRAMMING);

  // 模拟AI分析
  const performAIAnalysis = async () => {
    if (!userProfile) return;
    
    setIsAnalyzing(true);
    try {
      // 模拟不同技能类型的分析结果
      const mockAnalysis = generateMockAnalysis(userProfile, selectedSkillCategory);
      setAnalysisResult(mockAnalysis);
    } catch (error) {
      console.error('分析失败:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const generateMockAnalysis = (profile: UserLearningProfile, category: SkillCategory): LearningAnalysisResult => {
    const skillConfig = SKILL_CATEGORIES[category];
    
    // 生成性能指标
    const performanceMetrics: PerformanceMetrics = {
      averageAccuracy: 75 + Math.random() * 20,
      completionRate: 65 + Math.random() * 30,
      timeEfficiency: 70 + Math.random() * 25,
      retentionRate: 80 + Math.random() * 15,
      engagementScore: 60 + Math.random() * 35,
      overallProgress: 40 + Math.random() * 50
    };

    // 生成学习模式
    const learningPatterns: LearningPattern[] = [
      {
        pattern: "最佳学习时间",
        description: category === SkillCategory.PROGRAMMING 
          ? "您在上午9-11点的编程效率最高"
          : category === SkillCategory.DESIGN
          ? "创意思维在下午2-4点最为活跃"
          : category === SkillCategory.MUSIC
          ? "晚上7-9点是练习乐器的黄金时间"
          : "您在学习时表现出高度专注",
        confidence: 85 + Math.random() * 10,
        impact: "positive"
      },
      {
        pattern: "学习节奏",
        description: "45分钟的学习单元最适合您的注意力集中度",
        confidence: 75 + Math.random() * 15,
        impact: "positive"
      },
      {
        pattern: "薄弱环节",
        description: category === SkillCategory.PROGRAMMING
          ? "需要加强算法和数据结构的学习"
          : category === SkillCategory.DESIGN
          ? "色彩理论知识需要补充"
          : category === SkillCategory.MUSIC
          ? "节奏练习需要加强"
          : "基础知识掌握不够扎实",
        confidence: 70 + Math.random() * 20,
        impact: "negative"
      }
    ];

    // 生成AI建议
    const recommendations: AILearningRecommendation[] = [
      {
        id: "rec_001",
        userId: profile.userId,
        type: "resource_recommendation" as any,
        title: "针对性训练建议",
        description: category === SkillCategory.PROGRAMMING
          ? "建议增加LeetCode算法练习，每天2-3道题目"
          : category === SkillCategory.DESIGN
          ? "多参与设计挑战，练习色彩搭配技巧"
          : category === SkillCategory.MUSIC
          ? "制定每日音阶和琶音练习计划"
          : "制定系统性的学习计划，重点突破薄弱环节",
        reasoning: "基于您的学习表现和技能特点分析",
        priority: "high",
        actionRequired: true,
        metadata: { category, difficulty: "medium" },
        createdAt: new Date(),
        isRead: false,
        isActioned: false
      },
      {
        id: "rec_002", 
        userId: profile.userId,
        type: "pace_adjustment" as any,
        title: "学习节奏优化",
        description: "建议将每次学习时间调整为45分钟，中间休息10分钟",
        reasoning: "您的注意力在45分钟后开始下降",
        priority: "medium",
        actionRequired: false,
        metadata: { optimalDuration: 45 },
        createdAt: new Date(),
        isRead: false,
        isActioned: false
      }
    ];

    return {
      userId: profile.userId,
      currentPerformance: performanceMetrics,
      learningPatterns,
      recommendations,
      nextOptimalSession: {
        recommendedDuration: 45,
        optimalTimeOfDay: "09:00-11:00",
        suggestedModuleId: "module_advanced",
        suggestedDifficulty: "medium",
        focusAreas: skillConfig.metrics.slice(0, 2)
      },
      difficultyAdjustment: {
        currentDifficulty: "medium",
        recommendedDifficulty: "medium",
        reason: "当前难度适合您的学习水平",
        confidence: 85,
        adjustmentType: "maintain"
      }
    };
  };

  useEffect(() => {
    if (userProfile) {
      performAIAnalysis();
    }
  }, [userProfile, selectedSkillCategory]);

  useEffect(() => {
    if (currentSkillCategory) {
      setSelectedSkillCategory(currentSkillCategory);
    }
  }, [currentSkillCategory]);

  const getSkillIcon = (category: SkillCategory) => {
    const iconMap = {
      [SkillCategory.PROGRAMMING]: Code,
      [SkillCategory.DESIGN]: Palette,
      [SkillCategory.MUSIC]: Music,
      [SkillCategory.LANGUAGE]: Globe,
      [SkillCategory.BUSINESS]: Award,
      [SkillCategory.LIFE_SKILLS]: ChefHat
    };
    return iconMap[category] || Brain;
  };

  const getMetricIcon = (metricName: string) => {
    const iconMap: Record<string, any> = {
      "代码质量": PenTool,
      "算法思维": Brain,
      "调试能力": Zap,
      "色彩搭配": Palette,
      "构图能力": Camera,
      "创意思维": Lightbulb,
      "节奏感": Music,
      "音准": Music,
      "技巧": Zap,
      "表现力": Heart,
      "乐理知识": BookOpen,
      "词汇量": BookOpen,
      "发音": Globe,
      "市场分析": BarChart3,
      "沟通能力": Heart,
      "基础知识": BookOpen,
      "操作技巧": HandMetal
    };
    return iconMap[metricName] || Target;
  };

  // 获取编程技能详细分析内容
  const getProgrammingSkillDetails = (metric: string, progress: number) => {
    const programmingDetails: Record<string, any> = {
      "代码质量": {
        description: "代码规范性和可维护性",
        currentLevel: progress >= 80 ? "代码优雅规范" : progress >= 60 ? "基本遵循规范" : "需要改善代码风格",
        nextStep: progress >= 80 ? "学习设计模式和架构" : progress >= 60 ? "重构现有代码" : "学习编码规范",
        practiceTips: "使用代码审查工具，遵循Clean Code原则"
      },
      "算法思维": {
        description: "问题分析和算法设计能力",
        currentLevel: progress >= 80 ? "算法思维敏捷" : progress >= 60 ? "掌握基础算法" : "需要算法训练",
        nextStep: progress >= 80 ? "学习高级算法" : progress >= 60 ? "练习复杂问题" : "从基础算法开始",
        practiceTips: "每日一题，注重解题思路"
      },
      "调试能力": {
        description: "问题定位和解决能力",
        currentLevel: progress >= 80 ? "调试技巧娴熟" : progress >= 60 ? "基本调试能力" : "调试经验不足",
        nextStep: progress >= 80 ? "学习高级调试技巧" : progress >= 60 ? "提高调试效率" : "掌握基本调试方法",
        practiceTips: "多使用断点调试，分析错误日志"
      },
      "项目实践": {
        description: "实际项目开发和工程能力",
        currentLevel: progress >= 80 ? "项目经验丰富" : progress >= 60 ? "参与过项目" : "缺乏实战经验",
        nextStep: progress >= 80 ? "带领大型项目" : progress >= 60 ? "独立负责模块" : "参与开源项目",
        practiceTips: "多做完整项目，注重工程化思维"
      },
      "知识应用": {
        description: "理论知识在实际中的应用",
        currentLevel: progress >= 80 ? "理论实践结合好" : progress >= 60 ? "基本能应用" : "理论与实践脱节",
        nextStep: progress >= 80 ? "探索新技术应用" : progress >= 60 ? "深入理解原理" : "加强实践练习",
        practiceTips: "学以致用，多思考应用场景"
      }
    };
    
    return programmingDetails[metric] || {
      description: "技能掌握程度",
      currentLevel: progress >= 80 ? "优秀" : progress >= 60 ? "良好" : "需提高",
      nextStep: "继续练习",
      practiceTips: "保持学习习惯"
    };
  };

  // 获取设计技能详细分析内容
  const getDesignSkillDetails = (metric: string, progress: number) => {
    const designDetails: Record<string, any> = {
      "色彩搭配": {
        description: "色彩理论和应用能力",
        currentLevel: progress >= 80 ? "色彩感觉敏锐" : progress >= 60 ? "色彩基础良好" : "需要色彩理论训练",
        nextStep: progress >= 80 ? "探索个人色彩风格" : progress >= 60 ? "学习高级配色" : "掌握基础色彩理论",
        practiceTips: "多分析优秀作品的配色，建立色板库"
      },
      "构图能力": {
        description: "视觉元素组织和布局能力",
        currentLevel: progress >= 80 ? "构图水平专业" : progress >= 60 ? "构图基础扎实" : "需要构图训练",
        nextStep: progress >= 80 ? "探索创新构图" : progress >= 60 ? "学习复杂构图" : "掌握基础构图原理",
        practiceTips: "大量练习速写，研究经典作品构图"
      },
      "创意思维": {
        description: "创新思维和想法表达能力",
        currentLevel: progress >= 80 ? "创意丰富独特" : progress >= 60 ? "有创意思维" : "创意思维待开发",
        nextStep: progress >= 80 ? "形成个人风格" : progress >= 60 ? "提升创意质量" : "激发创意思维",
        practiceTips: "多观察生活，收集灵感，勤于脑暴"
      },
      "软件操作": {
        description: "设计软件的熟练程度",
        currentLevel: progress >= 80 ? "软件操作精通" : progress >= 60 ? "操作熟练" : "需要加强软件学习",
        nextStep: progress >= 80 ? "学习高级技巧" : progress >= 60 ? "提高效率" : "掌握基础操作",
        practiceTips: "系统学习软件功能，多练习快捷键"
      },
      "审美水平": {
        description: "美学素养和鉴赏能力",
        currentLevel: progress >= 80 ? "审美水平很高" : progress >= 60 ? "审美基础良好" : "需要审美培养",
        nextStep: progress >= 80 ? "形成审美体系" : progress >= 60 ? "提升鉴赏能力" : "培养基础审美",
        practiceTips: "多欣赏优秀作品，学习设计史和理论"
      }
    };
    
    return designDetails[metric] || {
      description: "技能掌握程度",
      currentLevel: progress >= 80 ? "优秀" : progress >= 60 ? "良好" : "需提高",
      nextStep: "继续练习",
      practiceTips: "保持学习习惯"
    };
  };

  // 获取语言技能详细分析内容
  const getLanguageSkillDetails = (metric: string, progress: number) => {
    const languageDetails: Record<string, any> = {
      "词汇量": {
        description: "词汇掌握和运用能力",
        currentLevel: progress >= 80 ? "词汇量丰富" : progress >= 60 ? "词汇基础良好" : "需要扩大词汇量",
        nextStep: progress >= 80 ? "学习高级词汇" : progress >= 60 ? "扩展专业词汇" : "掌握基础词汇",
        practiceTips: "大量阅读，使用单词卡片记忆"
      },
      "语法": {
        description: "语法规则掌握和运用",
        currentLevel: progress >= 80 ? "语法精通" : progress >= 60 ? "语法基础扎实" : "需要加强语法学习",
        nextStep: progress >= 80 ? "掌握复杂语法" : progress >= 60 ? "提高语法准确性" : "学习基础语法",
        practiceTips: "系统学习语法，多做语法练习"
      },
      "发音": {
        description: "语音发音准确性",
        currentLevel: progress >= 80 ? "发音标准" : progress >= 60 ? "发音基本正确" : "需要发音训练",
        nextStep: progress >= 80 ? "模仿母语者" : progress >= 60 ? "改进发音细节" : "从音标开始",
        practiceTips: "多听多说，使用语音识别工具"
      },
      "听力": {
        description: "听力理解能力",
        currentLevel: progress >= 80 ? "听力理解能力强" : progress >= 60 ? "基本听懂" : "听力需要提高",
        nextStep: progress >= 80 ? "听懂快速对话" : progress >= 60 ? "提高听力细节" : "从慢速听力开始",
        practiceTips: "多听原声材料，练习听写"
      },
      "口语": {
        description: "口头表达能力",
        currentLevel: progress >= 80 ? "口语流利" : progress >= 60 ? "基本交流无障碍" : "需要口语练习",
        nextStep: progress >= 80 ? "提高表达地道性" : progress >= 60 ? "增强口语流利度" : "从基础对话开始",
        practiceTips: "多说多练，找语伴交流"
      }
    };
    
    return languageDetails[metric] || {
      description: "技能掌握程度",
      currentLevel: progress >= 80 ? "优秀" : progress >= 60 ? "良好" : "需提高",
      nextStep: "继续练习",
      practiceTips: "保持学习习惯"
    };
  };

  // 获取商业技能详细分析内容
  const getBusinessSkillDetails = (metric: string, progress: number) => {
    const businessDetails: Record<string, any> = {
      "市场分析": {
        description: "市场调研和分析能力",
        currentLevel: progress >= 80 ? "市场洞察敏锐" : progress >= 60 ? "分析能力良好" : "需要分析方法训练",
        nextStep: progress >= 80 ? "预测市场趋势" : progress >= 60 ? "提升分析深度" : "学习基础分析方法",
        practiceTips: "多分析行业报告，关注市场动态"
      },
      "策略制定": {
        description: "商业策略规划和执行",
        currentLevel: progress >= 80 ? "战略思维强" : progress >= 60 ? "基本策略能力" : "需要策略思维训练",
        nextStep: progress >= 80 ? "制定长期战略" : progress >= 60 ? "提高策略执行" : "学习战略规划基础",
        practiceTips: "研究成功案例，培养战略思维"
      },
      "团队管理": {
        description: "团队领导和协调能力",
        currentLevel: progress >= 80 ? "领导力强" : progress >= 60 ? "基本管理能力" : "需要管理技能训练",
        nextStep: progress >= 80 ? "培养高级领导力" : progress >= 60 ? "提升管理效率" : "学习基础管理理论",
        practiceTips: "多实践管理，学习沟通技巧"
      },
      "沟通能力": {
        description: "商务沟通和表达能力",
        currentLevel: progress >= 80 ? "沟通能力出色" : progress >= 60 ? "沟通基本良好" : "需要沟通技巧训练",
        nextStep: progress >= 80 ? "高级商务谈判" : progress >= 60 ? "提升沟通效果" : "学习基础沟通技巧",
        practiceTips: "多练习演讲，学习谈判技巧"
      },
      "执行能力": {
        description: "项目执行和落地能力",
        currentLevel: progress >= 80 ? "执行力强" : progress >= 60 ? "基本执行能力" : "需要执行技巧提升",
        nextStep: progress >= 80 ? "管理复杂项目" : progress >= 60 ? "提高执行效率" : "掌握项目管理基础",
        practiceTips: "制定详细计划，注重时间管理"
      }
    };
    
    return businessDetails[metric] || {
      description: "技能掌握程度",
      currentLevel: progress >= 80 ? "优秀" : progress >= 60 ? "良好" : "需提高",
      nextStep: "继续练习",
      practiceTips: "保持学习习惯"
    };
  };

  // 获取生活技能详细分析内容
  const getLifeSkillDetails = (metric: string, progress: number) => {
    const lifeDetails: Record<string, any> = {
      "基础知识": {
        description: "相关理论和知识储备",
        currentLevel: progress >= 80 ? "知识体系完整" : progress >= 60 ? "基础知识扎实" : "需要理论学习",
        nextStep: progress >= 80 ? "深入专业知识" : progress >= 60 ? "扩展知识面" : "掌握基础理论",
        practiceTips: "系统学习，多阅读相关书籍"
      },
      "操作技巧": {
        description: "实际操作和动手能力",
        currentLevel: progress >= 80 ? "技巧娴熟" : progress >= 60 ? "基本掌握" : "需要技巧训练",
        nextStep: progress >= 80 ? "精通高级技巧" : progress >= 60 ? "提升操作精度" : "从基础操作开始",
        practiceTips: "多动手实践，注重细节"
      },
      "创新能力": {
        description: "创新思维和变通能力",
        currentLevel: progress >= 80 ? "创新能力突出" : progress >= 60 ? "有一定创新" : "需要培养创新思维",
        nextStep: progress >= 80 ? "形成创新体系" : progress >= 60 ? "提升创新质量" : "激发创意思维",
        practiceTips: "多观察思考，尝试新方法"
      },
      "时间管理": {
        description: "时间规划和效率管理",
        currentLevel: progress >= 80 ? "时间管理高效" : progress >= 60 ? "基本时间管理" : "需要时间管理训练",
        nextStep: progress >= 80 ? "优化时间分配" : progress >= 60 ? "提高时间利用" : "学习时间管理方法",
        practiceTips: "制定计划，使用时间管理工具"
      },
      "成本控制": {
        description: "资源利用和成本优化",
        currentLevel: progress >= 80 ? "成本控制精准" : progress >= 60 ? "基本成本意识" : "需要成本管理学习",
        nextStep: progress >= 80 ? "高级成本优化" : progress >= 60 ? "提升效率降本" : "学习成本管理基础",
        practiceTips: "记录开支，寻找节约方法"
      }
    };
    
    return lifeDetails[metric] || {
      description: "技能掌握程度",
      currentLevel: progress >= 80 ? "优秀" : progress >= 60 ? "良好" : "需提高",
      nextStep: "继续练习",
      practiceTips: "保持学习习惯"
    };
  };

  // 获取技能详细分析内容的通用函数
  const getSkillDetails = (category: SkillCategory, metric: string, progress: number) => {
    switch (category) {
      case SkillCategory.PROGRAMMING:
        return getProgrammingSkillDetails(metric, progress);
      case SkillCategory.DESIGN:
        return getDesignSkillDetails(metric, progress);
      case SkillCategory.MUSIC:
        return getMusicSkillDetails(metric, progress);
      case SkillCategory.LANGUAGE:
        return getLanguageSkillDetails(metric, progress);
      case SkillCategory.BUSINESS:
        return getBusinessSkillDetails(metric, progress);
      case SkillCategory.LIFE_SKILLS:
        return getLifeSkillDetails(metric, progress);
      default:
        return {
          description: "技能掌握程度",
          currentLevel: progress >= 80 ? "优秀" : progress >= 60 ? "良好" : "需提高",
          nextStep: "继续练习",
          practiceTips: "保持学习习惯"
        };
    }
  };

  // 获取音乐技能详细分析内容
  const getMusicSkillDetails = (metric: string, progress: number) => {
    const musicDetails: Record<string, any> = {
      "节奏感": {
        description: "掌握复杂节奏模式的能力",
        currentLevel: progress >= 80 ? "精通复杂节奏" : progress >= 60 ? "能掌握基础节奏" : "需要加强基础训练",
        nextStep: progress >= 80 ? "尝试爵士乐即兴" : progress >= 60 ? "练习复合节奏" : "从简单节拍开始",
        practiceTips: "使用节拍器，每天练习15分钟"
      },
      "音准": {
        description: "音高识别和准确演奏能力",
        currentLevel: progress >= 80 ? "音准精准" : progress >= 60 ? "音准基本准确" : "需要听力训练",
        nextStep: progress >= 80 ? "挑战无伴奏演奏" : progress >= 60 ? "练习音程跳跃" : "加强听力训练",
        practiceTips: "使用调音器，多做音阶练习"
      },
      "技巧": {
        description: "乐器演奏技术和指法熟练度",
        currentLevel: progress >= 80 ? "技巧精湛" : progress >= 60 ? "基础扎实" : "需要基本功训练",
        nextStep: progress >= 80 ? "学习高级技巧" : progress >= 60 ? "提高演奏速度" : "掌握基本指法",
        practiceTips: "慢速练习，逐渐提高速度"
      },
      "表现力": {
        description: "音乐表达和情感传达能力",
        currentLevel: progress >= 80 ? "富有感染力" : progress >= 60 ? "有一定表现力" : "需要培养乐感",
        nextStep: progress >= 80 ? "探索个人风格" : progress >= 60 ? "注意强弱变化" : "多听优秀演奏",
        practiceTips: "理解乐曲背景，投入情感演奏"
      },
      "乐理知识": {
        description: "音乐理论理解和应用能力",
        currentLevel: progress >= 80 ? "理论扎实" : progress >= 60 ? "基础理论掌握" : "需要理论学习",
        nextStep: progress >= 80 ? "学习高级和声" : progress >= 60 ? "学习基础和声" : "学习基本音阶",
        practiceTips: "结合理论学习，多做练习"
      }
    };
    
    return musicDetails[metric] || {
      description: "技能掌握程度",
      currentLevel: progress >= 80 ? "优秀" : progress >= 60 ? "良好" : "需提高",
      nextStep: "继续练习",
      practiceTips: "保持练习习惯"
    };
  };

  // 获取技能特定的深度分析内容
  const getSkillSpecificAnalysis = (category: SkillCategory) => {
    const skillConfig = SKILL_CATEGORIES[category];
    const IconComponent = skillConfig.icon;

    switch (category) {
      case SkillCategory.PROGRAMMING:
        return (
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                <IconComponent className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">编程学习深度分析</h4>
                <p className="text-sm text-gray-600">基于您编程学习特点的AI分析</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Brain className="h-4 w-4 text-blue-500" />
                  编程模式分析
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>逻辑思维能力强，适合算法学习</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>在代码调试方面表现出色</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span>需要加强系统架构设计能力</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Target className="h-4 w-4 text-blue-500" />
                  技术栈建议
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-blue-600">1</div>
                    <span>深入学习JavaScript/TypeScript</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-blue-600">2</div>
                    <span>掌握React/Vue框架</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-blue-600">3</div>
                    <span>学习Node.js后端开发</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  职业发展路径
                </h5>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">前端开发</span>
                      <span className="font-medium text-blue-600">匹配度85%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">全栈开发</span>
                      <span className="font-medium text-blue-600">匹配度70%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '70%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">算法工程师</span>
                      <span className="font-medium text-blue-600">匹配度65%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-blue-500" />
                  AI推荐资源
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <BookOpen className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>《Clean Code》- 提升代码质量</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Code className="h-4 w-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                    <span>LeetCode - 算法练习平台</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span>GitHub - 开源项目实践</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        );

      case SkillCategory.DESIGN:
        return (
          <div className="mt-8 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <IconComponent className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">设计学习深度分析</h4>
                <p className="text-sm text-gray-600">基于您设计学习特点的AI分析</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Brain className="h-4 w-4 text-purple-500" />
                  创意模式分析
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>视觉敏感度高，色彩感知力强</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>创意思维活跃，想法丰富</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span>需要加强设计理论知识学习</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Target className="h-4 w-4 text-purple-500" />
                  设计方向建议
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-purple-600">1</div>
                    <span>UI/UX设计实践</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-purple-600">2</div>
                    <span>品牌视觉设计</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-purple-600">3</div>
                    <span>动效设计学习</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-purple-500" />
                  技能发展趋势
                </h5>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">界面设计</span>
                      <span className="font-medium text-purple-600">90%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">创意能力</span>
                      <span className="font-medium text-purple-600">75%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">技术实现</span>
                      <span className="font-medium text-purple-600">60%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-purple-500" />
                  设计资源推荐
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <BookOpen className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>《设计心理学》- 理解用户心理</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Palette className="h-4 w-4 text-pink-500 mt-0.5 flex-shrink-0" />
                    <span>Dribbble - 设计灵感平台</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span>Figma - 协作设计工具</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        );

      case SkillCategory.MUSIC:
        return (
          <div className="mt-8 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-6 border border-purple-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl flex items-center justify-center">
                <IconComponent className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">音乐学习深度分析</h4>
                <p className="text-sm text-gray-600">基于您音乐学习特点的AI分析</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Brain className="h-4 w-4 text-purple-500" />
                  学习模式分析
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>适合通过耳朵学习（听觉型学习者）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>在节奏训练方面表现突出</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span>乐理知识需要系统性加强</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Target className="h-4 w-4 text-purple-500" />
                  推荐练习计划
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-purple-600">1</div>
                    <span>每日音阶练习（15分钟）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-purple-600">2</div>
                    <span>节奏训练（10分钟）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-purple-600">3</div>
                    <span>乐曲练习（30分钟）</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-purple-500" />
                  进步轨迹预测
                </h5>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">3个月后</span>
                      <span className="font-medium text-purple-600">提升25%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">6个月后</span>
                      <span className="font-medium text-purple-600">提升50%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '50%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">1年后</span>
                      <span className="font-medium text-purple-600">提升80%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-purple-500" />
                  AI推荐资源
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <BookOpen className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>《音乐理论基础教程》- 系统学习乐理</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Music className="h-4 w-4 text-pink-500 mt-0.5 flex-shrink-0" />
                    <span>古典音乐大师作品集 - 提升音乐素养</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span>节拍器App - 节奏训练辅助工具</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        );

      case SkillCategory.LANGUAGE:
        return (
          <div className="mt-8 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <IconComponent className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">语言学习深度分析</h4>
                <p className="text-sm text-gray-600">基于您语言学习特点的AI分析</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Brain className="h-4 w-4 text-green-500" />
                  语言学习模式
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>语言模仿能力强，发音标准</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>词汇记忆效率高</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span>需要加强口语流利度训练</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Target className="h-4 w-4 text-green-500" />
                  学习方法建议
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-green-600">1</div>
                    <span>沉浸式听力训练（每日30分钟）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-green-600">2</div>
                    <span>词汇卡片记忆法</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-green-600">3</div>
                    <span>语言交换伙伴练习</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  语言能力预测
                </h5>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">日常交流</span>
                      <span className="font-medium text-green-600">3个月</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">商务沟通</span>
                      <span className="font-medium text-green-600">6个月</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">母语水平</span>
                      <span className="font-medium text-green-600">2年</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-green-500" />
                  语言学习资源
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <BookOpen className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>Anki - 间隔重复记忆软件</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Globe className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span>HelloTalk - 语言交换社区</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span>Netflix - 沉浸式听力训练</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        );

      case SkillCategory.BUSINESS:
        return (
          <div className="mt-8 bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-6 border border-orange-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl flex items-center justify-center">
                <IconComponent className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">商业技能深度分析</h4>
                <p className="text-sm text-gray-600">基于您商业学习特点的AI分析</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Brain className="h-4 w-4 text-orange-500" />
                  商业思维分析
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>市场洞察力敏锐，机会识别能力强</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>逻辑思维清晰，分析能力突出</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span>需要提升实际项目执行经验</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Target className="h-4 w-4 text-orange-500" />
                  能力发展建议
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-orange-600">1</div>
                    <span>参与实际商业项目</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-orange-600">2</div>
                    <span>建立行业人脉网络</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-orange-600">3</div>
                    <span>学习财务管理知识</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-orange-500" />
                  职业发展阶段
                </h5>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">商业分析师</span>
                      <span className="font-medium text-orange-600">匹配度80%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">项目经理</span>
                      <span className="font-medium text-orange-600">匹配度75%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">创业者</span>
                      <span className="font-medium text-orange-600">匹配度60%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-orange-500" />
                  商业学习资源
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <BookOpen className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>《商业模式新生代》- 构建商业模式</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span>HBR - 哈佛商业评论</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span>LinkedIn - 专业人脉平台</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        );

      case SkillCategory.LIFE_SKILLS:
        return (
          <div className="mt-8 bg-gradient-to-r from-yellow-50 to-lime-50 rounded-2xl p-6 border border-yellow-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-lime-500 rounded-xl flex items-center justify-center">
                <IconComponent className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">生活技能深度分析</h4>
                <p className="text-sm text-gray-600">基于您生活技能学习特点的AI分析</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Brain className="h-4 w-4 text-yellow-500" />
                  学习特点分析
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>动手能力强，实践学习效果好</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>创新意识强，善于变通</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span>需要加强系统化学习</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Target className="h-4 w-4 text-yellow-500" />
                  技能提升路径
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-yellow-600">1</div>
                    <span>掌握基础理论和安全知识</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-yellow-600">2</div>
                    <span>大量实践练习</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-yellow-600">3</div>
                    <span>创新应用和经验分享</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-yellow-500" />
                  实用性评估
                </h5>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">日常生活应用</span>
                      <span className="font-medium text-yellow-600">95%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">应急处理能力</span>
                      <span className="font-medium text-yellow-600">70%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '70%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">专业应用潜力</span>
                      <span className="font-medium text-yellow-600">50%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '50%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-yellow-500" />
                  学习资源推荐
                </h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <BookOpen className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>专业教程书籍</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChefHat className="h-4 w-4 text-lime-500 mt-0.5 flex-shrink-0" />
                    <span>实践工作坊</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span>在线视频教程</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">

      {/* 技能选择器 */}
      <div className="bg-gradient-to-r from-white to-blue-50 rounded-2xl shadow-lg p-6 border border-blue-100">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">选择技能类别</h3>
            <p className="text-gray-600">切换不同的技能类别查看专门的分析报告</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {Object.entries(SKILL_CATEGORIES).map(([key, config]) => {
              const IconComponent = config.icon;
              const isActive = selectedSkillCategory === key;
              
              return (
                <button
                  key={key}
                  onClick={() => setSelectedSkillCategory(key as SkillCategory)}
                  className={`relative px-4 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 border-2 ${
                    isActive
                      ? `bg-gradient-to-r ${config.bgColor} text-white border-transparent shadow-lg`
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <IconComponent className={`h-5 w-5 ${isActive ? 'text-white' : 'text-gray-600'}`} />
                    <span>{config.name}</span>
                  </div>
                  {isActive && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI分析触发按钮 */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-900">智能分析报告</h3>
          <p className="text-gray-600">
            基于<span className="font-bold text-blue-600">{SKILL_CATEGORIES[selectedSkillCategory].name}</span>的AI深度分析学习洞察和个性化建议
          </p>
        </div>
        <button
          onClick={performAIAnalysis}
          disabled={isAnalyzing}
          className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg ${
            isAnalyzing
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:from-blue-600 hover:to-indigo-600 shadow-blue-500/25'
          }`}
        >
          {isAnalyzing ? (
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>分析中...</span>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Brain className="h-5 w-5" />
              <span>重新分析</span>
            </div>
          )}
        </button>
      </div>

      {analysisResult && (
        <div className="space-y-8">
          {/* 性能指标概览 */}
          <div className="relative bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-xl p-8 border border-blue-100">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full blur-3xl opacity-60"></div>
            
            <div className="relative">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <BarChart3 className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">学习性能分析</h3>
                  <p className="text-gray-600">{SKILL_CATEGORIES[selectedSkillCategory].name} 综合表现评估</p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {/* 核心指标卡片 */}
                <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-2xl font-bold">
                      {analysisResult.currentPerformance.overallProgress.toFixed(0)}%
                    </div>
                  </div>
                  <div className="text-green-100 font-medium mb-1">总体进度</div>
                  <div className="text-sm text-green-200">相比上周提升 12%</div>
                </div>

                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <Target className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-2xl font-bold">
                      {analysisResult.currentPerformance.averageAccuracy.toFixed(0)}%
                    </div>
                  </div>
                  <div className="text-blue-100 font-medium mb-1">准确率</div>
                  <div className="text-sm text-blue-200">表现优异</div>
                </div>

                <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-2xl font-bold">
                      {analysisResult.currentPerformance.timeEfficiency.toFixed(0)}%
                    </div>
                  </div>
                  <div className="text-purple-100 font-medium mb-1">时间效率</div>
                  <div className="text-sm text-purple-200">学习节奏良好</div>
                </div>
              </div>

              {/* 详细性能指标 */}
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900">详细性能指标</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  {Object.entries(analysisResult.currentPerformance).map(([key, value]) => (
                    <div key={key} className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-blue-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 capitalize">
                          {key === 'averageAccuracy' ? '平均准确率' :
                           key === 'completionRate' ? '完成率' :
                           key === 'timeEfficiency' ? '时间效率' :
                           key === 'retentionRate' ? '知识保持率' :
                           key === 'engagementScore' ? '参与度' :
                           key === 'overallProgress' ? '总体进度' : key}
                        </span>
                        <span className="text-sm font-bold text-blue-600">{value.toFixed(0)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-500 ${
                            value >= 80 ? 'bg-green-500' :
                            value >= 60 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${value}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 技能细分分析 */}
          <div className="relative bg-gradient-to-br from-white to-purple-50 rounded-2xl shadow-xl p-8 border border-purple-100">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full blur-3xl opacity-60"></div>
            
            <div className="relative">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Activity className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">技能细分分析</h3>
                  <p className="text-gray-600">各项技能维度的详细评估</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SKILL_CATEGORIES[selectedSkillCategory].metrics.map((metric, index) => {
                  const IconComponent = getMetricIcon(metric);
                  const progress = 40 + Math.random() * 60; // 模拟进度数据
                  const skillDetails = getSkillDetails(selectedSkillCategory, metric, progress);
                  
                  return (
                    <div key={metric} className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-purple-100 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          progress >= 80 ? 'bg-green-100' :
                          progress >= 60 ? 'bg-yellow-100' :
                          'bg-red-100'
                        }`}>
                          <IconComponent className={`h-6 w-6 ${
                            progress >= 80 ? 'text-green-600' :
                            progress >= 60 ? 'text-yellow-600' :
                            'text-red-600'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">{metric}</div>
                          <div className="text-sm text-gray-600">
                            {skillDetails?.description || "熟练度评估"}
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">掌握程度</span>
                          <span className="text-sm font-bold text-purple-600">{progress.toFixed(0)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div 
                            className={`h-3 rounded-full transition-all duration-500 ${
                              progress >= 80 ? 'bg-gradient-to-r from-green-400 to-green-500' :
                              progress >= 60 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' :
                              'bg-gradient-to-r from-red-400 to-red-500'
                            }`}
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                        
                        {/* 技能的详细分析内容 */}
                        {skillDetails && (
                          <div className="space-y-2 pt-2 border-t border-purple-100">
                            <div className="text-xs text-gray-600">
                              <span className="font-medium">当前水平：</span>
                              <span className="ml-1">{skillDetails.currentLevel}</span>
                            </div>
                            <div className="text-xs text-gray-600">
                              <span className="font-medium">下一步：</span>
                              <span className="ml-1">{skillDetails.nextStep}</span>
                            </div>
                            <div className="text-xs text-blue-600 bg-blue-50 rounded p-2">
                              <span className="font-medium">💡 练习建议：</span>
                              <span className="ml-1">{skillDetails.practiceTips}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 技能深度分析区域 */}
              {getSkillSpecificAnalysis(selectedSkillCategory)}
            </div>
          </div>

          {/* 学习模式洞察 */}
          <div className="relative bg-gradient-to-br from-white to-green-50 rounded-2xl shadow-xl p-8 border border-green-100">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-100 to-blue-100 rounded-full blur-3xl opacity-60"></div>
            
            <div className="relative">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">AI学习洞察</h3>
                  <p className="text-gray-600">基于学习数据的深度分析和建议</p>
                </div>
              </div>

              <div className="grid md:grid-cols-1 gap-6">
                {analysisResult.learningPatterns.map((pattern, index) => {
                  const isPositive = pattern.impact === 'positive';
                  const isNegative = pattern.impact === 'negative';
                  
                  return (
                    <div key={index} className={`bg-white/80 backdrop-blur-sm rounded-2xl p-6 border ${
                      isPositive ? 'border-green-200 bg-green-50/50' :
                      isNegative ? 'border-red-200 bg-red-50/50' :
                      'border-gray-200'
                    } hover:shadow-lg transition-all duration-300`}>
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          isPositive ? 'bg-green-100' :
                          isNegative ? 'bg-red-100' :
                          'bg-blue-100'
                        } flex-shrink-0`}>
                          {isPositive ? (
                            <TrendingUp className="h-6 w-6 text-green-600" />
                          ) : isNegative ? (
                            <TrendingDown className="h-6 w-6 text-red-600" />
                          ) : (
                            <Activity className="h-6 w-6 text-blue-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="text-lg font-bold text-gray-900">{pattern.pattern}</h4>
                            <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                              isPositive ? 'bg-green-100 text-green-600' :
                              isNegative ? 'bg-red-100 text-red-600' :
                              'bg-blue-100 text-blue-600'
                            }`}>
                              {pattern.impact === 'positive' ? '积极模式' :
                               pattern.impact === 'negative' ? '需要改进' : '中性模式'}
                            </div>
                            <div className="flex items-center gap-1 text-sm text-gray-600">
                              <Star className="h-4 w-4 text-yellow-500 fill-current" />
                              <span>{pattern.confidence.toFixed(0)}% 可信度</span>
                            </div>
                          </div>
                          <p className="text-gray-700 leading-relaxed">{pattern.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>



          {/* AI个性化建议模块 */}
          <div className="relative bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            
            <div className="relative">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                  <Lightbulb className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">AI个性化学习建议</h3>
                  <p className="text-white/90">基于您的学习特点和进度定制的智能指导</p>
                </div>
              </div>

              <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6">
                {analysisResult.recommendations.map((rec, index) => (
                  <div key={rec.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        index === 0 ? 'bg-green-500/20' :
                        index === 1 ? 'bg-yellow-500/20' :
                        'bg-blue-500/20'
                      }`}>
                        {index === 0 ? (
                          <TrendingUp className="h-6 w-6 text-green-400" />
                        ) : index === 1 ? (
                          <Target className="h-6 w-6 text-yellow-400" />
                        ) : (
                          <Zap className="h-6 w-6 text-blue-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h4 className="text-lg font-bold text-white">{rec.title}</h4>
                          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                            rec.priority === 'high' ? 'bg-red-500/20 text-red-300' :
                            rec.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
                            'bg-green-500/20 text-green-300'
                          }`}>
                            {rec.priority === 'high' ? '高优先级' :
                             rec.priority === 'medium' ? '中优先级' : '低优先级'}
                          </div>
                        </div>
                        <p className="text-white/80 leading-relaxed mb-4">{rec.description}</p>
                        <div className="bg-white/5 rounded-lg p-3 mb-4">
                          <p className="text-sm text-white/70">
                            <span className="font-medium text-white/90">AI分析依据：</span>
                            {rec.reasoning}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${
                              rec.actionRequired ? 'bg-orange-400' : 'bg-green-400'
                            }`}></div>
                            <span className="text-sm text-white/70">
                              {rec.actionRequired ? '需要执行' : '建议参考'}
                            </span>
                          </div>
                          <button className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors text-sm font-medium text-white">
                            {rec.actionRequired ? '立即执行' : '查看详情'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 下次最佳学习会话 */}
          <div className="relative bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-8 text-white shadow-xl">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            
            <div className="relative">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                  <Calendar className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">下次最佳学习会话</h3>
                  <p className="text-white/90">AI推荐的最优学习安排</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="flex items-center gap-3 mb-3">
                    <Clock className="h-5 w-5 text-white/80" />
                    <span className="text-white/80 text-sm">建议时长</span>
                  </div>
                  <div className="text-2xl font-bold mb-1">{analysisResult.nextOptimalSession.recommendedDuration}分钟</div>
                  <div className="text-sm text-white/70">最佳学习时长</div>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="flex items-center gap-3 mb-3">
                    <Calendar className="h-5 w-5 text-white/80" />
                    <span className="text-white/80 text-sm">最佳时间</span>
                  </div>
                  <div className="text-2xl font-bold mb-1">{analysisResult.nextOptimalSession.optimalTimeOfDay}</div>
                  <div className="text-sm text-white/70">注意力最集中</div>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="flex items-center gap-3 mb-3">
                    <Target className="h-5 w-5 text-white/80" />
                    <span className="text-white/80 text-sm">难度级别</span>
                  </div>
                  <div className="text-2xl font-bold capitalize mb-1">{analysisResult.nextOptimalSession.suggestedDifficulty}</div>
                  <div className="text-sm text-white/70">适合当前水平</div>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="flex items-center gap-3 mb-3">
                    <Eye className="h-5 w-5 text-white/80" />
                    <span className="text-white/80 text-sm">重点领域</span>
                  </div>
                  <div className="space-y-1">
                    {analysisResult.nextOptimalSession.focusAreas.map((area, index) => (
                      <div key={index} className="text-sm text-white/90">• {area}</div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-center">
                <button className="px-8 py-3 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all duration-300 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-3">
                  <Target className="h-5 w-5" />
                  <span>开始最佳学习会话</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}