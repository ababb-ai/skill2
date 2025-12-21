"use client";

import { useState } from "react";
import {
  Brain,
  Target,
  BookOpen,
  Clock,
  Zap,
  Star,
  MessageCircle,
  Send,
  X,
  Code,
  Palette,
  Music,
  ChefHat,
  Globe,
  Award,
  Lightbulb,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Calendar,
  Users,
  Sparkles,
  Rocket,
  Heart,
  Gift,
  Crown,
  ChevronRight
} from "lucide-react";
import { SkillCategory } from "@/types/learning";

interface AISmartPlanDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onGeneratePlan: (skillData: SkillRequest) => void;
}

interface SkillRequest {
  skillName: string;
  category: SkillCategory;
  currentLevel: string;
  targetLevel: string;
  timeAvailable: number;
  learningGoals: string[];
  preferredStyle: string[];
  specificRequirements?: string;
}

interface AIPlanResponse {
  personalizedPlan: {
    title: string;
    description: string;
    estimatedDuration: string;
    keyMilestones: string[];
  };
  recommendedResources: {
    primaryResources: Array<{
      title: string;
      type: string;
      description: string;
      estimatedTime: string;
      difficulty: string;
    }>;
    practiceResources: Array<{
      title: string;
      type: string;
      description: string;
      estimatedTime: string;
    }>;
  };
  learningSchedule: {
    weeklyHours: number;
    optimalTimeSlots: string[];
    breakFrequency: string;
  };
  difficultyAdjustment: {
    currentLevel: string;
    recommendedStartLevel: string;
    progressionPath: string[];
  };
}

const SKILL_CATEGORIES = {
  [SkillCategory.PROGRAMMING]: {
    name: "编程开发",
    icon: Code,
    color: "blue",
    bgColor: "from-blue-500 to-blue-600",
    examples: ["React开发", "Python编程", "数据结构", "算法设计", "前端开发", "后端开发", "移动开发"]
  },
  [SkillCategory.DESIGN]: {
    name: "设计创作",
    icon: Palette,
    color: "purple",
    bgColor: "from-purple-500 to-purple-600",
    examples: ["UI设计", "平面设计", "品牌设计", "动效设计", "插画设计", "3D设计", "产品设计"]
  },
  [SkillCategory.MUSIC]: {
    name: "音乐演奏",
    icon: Music,
    color: "pink",
    bgColor: "from-pink-500 to-pink-600",
    examples: ["吉他演奏", "钢琴演奏", "小提琴", "声乐训练", "音乐制作", "作曲", "音乐理论"]
  },
  [SkillCategory.LANGUAGE]: {
    name: "语言学习",
    icon: Globe,
    color: "green",
    bgColor: "from-green-500 to-green-600",
    examples: ["英语口语", "商务英语", "日语N1", "法语入门", "德语B2", "西班牙语", "韩语TOPIK"]
  },
  [SkillCategory.BUSINESS]: {
    name: "商业技能",
    icon: Award,
    color: "orange",
    bgColor: "from-orange-500 to-orange-600",
    examples: ["项目管理", "市场营销", "数据分析", "商业分析", "创业指导", "投资理财", "领导力"]
  },
  [SkillCategory.LIFE_SKILLS]: {
    name: "生活技能",
    icon: ChefHat,
    color: "yellow",
    bgColor: "from-yellow-500 to-yellow-600",
    examples: ["烹饪技巧", "摄影技术", "园艺种植", "手工制作", "收纳整理", "时间管理", "健身训练"]
  }
};

// 计算学习水平差距的辅助函数
const getLevelGap = (current: string, target: string): number => {
  const levels = ['beginner', 'intermediate', 'advanced', 'expert'];
  const currentIndex = levels.indexOf(current);
  const targetIndex = levels.indexOf(target);
  return Math.max(0, targetIndex - currentIndex);
};

// 生成阶段性学习目标
const generatePhaseGoals = (skillName: string, currentLevel: string, targetLevel: string, difficultyLevel: number): string[] => {
  const baseGoals = [
    `建立${skillName}的核心知识框架`,
    `掌握${skillName}的基本操作和方法`,
    `完成${skillName}的基础实践项目`,
    `理解${skillName}的高级概念和技巧`,
    `能够独立完成复杂的${skillName}项目`
  ];
  
  const levelGap = getLevelGap(currentLevel, targetLevel);
  const phases = [];
  
  if (levelGap >= 1) phases.push(`${skillName}基础入门与概念理解`);
  if (levelGap >= 2) phases.push(`${skillName}核心技能掌握与实践`);
  if (levelGap >= 3) phases.push(`${skillName}高级技巧与应用`);
  
  if (difficultyLevel > 66) {
    phases.push(`${skillName}深度研究与创新应用`);
  }
  
  return phases.length > 0 ? phases : baseGoals;
};

export default function AISmartPlanDialog({ isOpen, onClose, onGeneratePlan }: AISmartPlanDialogProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [step, setStep] = useState(1);
  const [skillRequest, setSkillRequest] = useState<SkillRequest>({
    skillName: "",
    category: SkillCategory.PROGRAMMING,
    currentLevel: "beginner",
    targetLevel: "intermediate",
    timeAvailable: 30,
    learningGoals: [],
    preferredStyle: [],
    specificRequirements: ""
  });

  const [aiResponse, setAiResponse] = useState<AIPlanResponse | null>(null);
  const [difficultyLevel, setDifficultyLevel] = useState(50); // 难度滑动条，范围0-100

  const handleCategorySelect = (category: SkillCategory) => {
    setSkillRequest(prev => ({ ...prev, category }));
    setStep(2);
  };

  const handleSkillNameSelect = (skillName: string) => {
    setSkillRequest(prev => ({ ...prev, skillName }));
  };

  const handleGeneratePlan = async () => {
    setIsGenerating(true);
    try {
      // 模拟AI生成计划的延迟
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // 根据难度等级调整计划内容
      const difficultyMode = difficultyLevel <= 33 ? '轻松' : difficultyLevel <= 66 ? '标准' : '挑战';
      const difficultyMultiplier = difficultyLevel <= 33 ? 0.8 : difficultyLevel <= 66 ? 1.0 : 1.3;
      
      // 基于用户水平和目标智能调整学习路径
      const levelGap = getLevelGap(skillRequest.currentLevel, skillRequest.targetLevel);
      const estimatedWeeks = Math.ceil((8 + levelGap * 4) * difficultyMultiplier);
      
      // 生成阶段性的学习里程碑
      const phaseGoals = generatePhaseGoals(skillRequest.skillName, skillRequest.currentLevel, skillRequest.targetLevel, difficultyLevel);
      const keyMilestones = phaseGoals.map((goal, index) => {
        const weekStart = Math.ceil((index * 3 + 1) * difficultyMultiplier);
        const weekEnd = Math.ceil((index * 3 + 3) * difficultyMultiplier);
        return `第${weekStart}-${weekEnd}周：${goal}`;
      });

      // 生成模拟的AI响应
      const mockResponse: AIPlanResponse = {
        personalizedPlan: {
          title: `${skillRequest.skillName}定制学习计划 (${difficultyMode}模式)`,
          description: `基于您的${skillRequest.currentLevel}水平和每日${skillRequest.timeAvailable}分钟的学习时间，AI为您智能定制了从${skillRequest.currentLevel}到${skillRequest.targetLevel}的${difficultyMode}学习路径。计划采用阶段性进阶设计，确保在每个学习阶段都能在"最近发展区"内高效学习。`,
          estimatedDuration: `预计需要${estimatedWeeks}周达成目标（每周学习${Math.ceil(skillRequest.timeAvailable * 7 / 60)}小时）`,
          keyMilestones: keyMilestones
        },
        recommendedResources: {
          primaryResources: [
            {
              title: `${skillRequest.skillName}基础教程`,
              type: "视频课程",
              description: difficultyLevel > 66 ? "高密度学习基础理论和核心概念" : "系统学习基础理论和概念",
              estimatedTime: `${Math.ceil(8 * difficultyMultiplier)}小时`,
              difficulty: difficultyLevel <= 33 ? "初级" : difficultyLevel <= 66 ? "初级-中级" : "中级"
            },
            {
              title: `${skillRequest.skillName}实践指南`,
              type: "互动教程",
              description: difficultyLevel > 66 ? "高强度通过实际案例学习应用技能" : "通过实际案例学习应用技能",
              estimatedTime: `${Math.ceil(12 * difficultyMultiplier)}小时`,
              difficulty: difficultyLevel <= 33 ? "初级-中级" : difficultyLevel <= 66 ? "中级" : "中-高级"
            },
            {
              title: `${skillRequest.skillName}高级进阶`,
              type: "专业课程",
              description: difficultyLevel > 66 ? "深入学习高级技巧、最佳实践和前沿技术" : "深入学习高级技巧和最佳实践",
              estimatedTime: `${Math.ceil(16 * difficultyMultiplier)}小时`,
              difficulty: difficultyLevel <= 33 ? "中级" : difficultyLevel <= 66 ? "中-高级" : "高级"
            }
          ],
          practiceResources: [
            {
              title: `${skillRequest.skillName}练习项目`,
              type: "实践项目",
              description: difficultyLevel > 66 ? "高强度挑战性实际项目巩固所学知识" : "通过实际项目巩固所学知识",
              estimatedTime: `${Math.ceil(20 * difficultyMultiplier)}小时`
            },
            {
              title: `${skillRequest.skillName}案例分析`,
              type: "案例研究",
              description: difficultyLevel > 66 ? "深度学习真实复杂案例中的应用方法" : "学习真实案例中的应用方法",
              estimatedTime: `${Math.ceil(10 * difficultyMultiplier)}小时`
            }
          ]
        },
        learningSchedule: {
          weeklyHours: Math.ceil(skillRequest.timeAvailable * 7 / 60 * difficultyMultiplier),
          optimalTimeSlots: skillRequest.timeAvailable >= 60 ? 
            ["上午9:00-11:00", "下午14:00-16:00", "晚上19:00-21:00"] :
            ["晚上19:00-20:30"],
          breakFrequency: difficultyLevel > 66 ? "每30分钟休息5分钟" : "每45分钟休息10分钟"
        },
        difficultyAdjustment: {
          currentLevel: skillRequest.currentLevel,
          recommendedStartLevel: skillRequest.currentLevel === "beginner" ? "基础入门" : 
                                skillRequest.currentLevel === "intermediate" ? "进阶提升" : "高级精通",
          progressionPath: difficultyLevel > 66 ? [
            "快速概念理解",
            "高强度技能训练", 
            "挑战性实践培养",
            "前沿技巧学习",
            "创新应用能力"
          ] : [
            "基础概念理解",
            "核心技能掌握", 
            "实践能力培养",
            "高级技巧学习",
            "综合应用能力"
          ]
        }
      };

      setAiResponse(mockResponse);
      setStep(3);
      onGeneratePlan(skillRequest);
    } catch (error) {
      console.error('生成计划失败:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const resetDialog = () => {
    setStep(1);
    setDifficultyLevel(50); // 重置难度等级
    setSkillRequest({
      skillName: "",
      category: SkillCategory.PROGRAMMING,
      currentLevel: "beginner",
      targetLevel: "intermediate",
      timeAvailable: 30,
      learningGoals: [],
      preferredStyle: [],
      specificRequirements: ""
    });
    setAiResponse(null);
  };

  const handleClose = () => {
    resetDialog();
    onClose();
  };

  if (!isOpen) return null;

  const selectedCategory = SKILL_CATEGORIES[skillRequest.category];
  const CategoryIcon = selectedCategory.icon;

  return (
    <>
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 28px;
          height: 28px;
          background: linear-gradient(135deg, #3b82f6, #6366f1);
          border-radius: 50%;
          cursor: pointer;
          border: 4px solid white;
          box-shadow: 0 4px 15px rgba(59, 130, 246, 0.6);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.15);
          box-shadow: 0 6px 25px rgba(59, 130, 246, 0.8);
        }
        
        .slider::-moz-range-thumb {
          width: 28px;
          height: 28px;
          background: linear-gradient(135deg, #3b82f6, #6366f1);
          border-radius: 50%;
          cursor: pointer;
          border: 4px solid white;
          box-shadow: 0 4px 15px rgba(59, 130, 246, 0.6);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .slider::-moz-range-thumb:hover {
          transform: scale(1.15);
          box-shadow: 0 6px 25px rgba(59, 130, 246, 0.8);
        }
        
        .slider {
          -webkit-appearance: none;
          appearance: none;
          height: 10px;
          border-radius: 8px;
          outline: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .slider:hover {
          transform: translateY(-2px);
          box-shadow: inset 0 4px 8px rgba(0, 0, 0, 0.15);
        }

        .slider-enhanced {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .slider-enhanced::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          background: linear-gradient(135deg, #3b82f6, #6366f1);
          border: 3px solid white;
          border-radius: 50%;
          cursor: pointer;
          height: 24px;
          width: 24px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 2px 8px rgba(59, 130, 246, 0.4);
        }

        .slider-enhanced::-webkit-slider-thumb:hover {
          transform: scale(1.2) rotate(10deg);
          box-shadow: 0 4px 20px rgba(59, 130, 246, 0.6);
        }

        .slider-enhanced::-moz-range-thumb {
          background: linear-gradient(135deg, #3b82f6, #6366f1);
          border: 3px solid white;
          border-radius: 50%;
          cursor: pointer;
          height: 24px;
          width: 24px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 2px 8px rgba(59, 130, 246, 0.4);
        }

        .slider-enhanced::-moz-range-thumb:hover {
          transform: scale(1.2) rotate(10deg);
          box-shadow: 0 4px 20px rgba(59, 130, 246, 0.6);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.4); }
          50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.8); }
        }

        .float-animation {
          animation: float 3s ease-in-out infinite;
        }

        .pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
      `}</style>
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-white to-blue-50/30 rounded-3xl shadow-2xl max-w-5xl w-full max-h-[95vh] overflow-hidden border border-white/20 backdrop-blur-sm">
        {/* Enhanced Header */}
        <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white overflow-hidden">
          {/* Background decorations */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-gradient-to-r from-yellow-300 to-orange-400/20 rounded-full blur-2xl float-animation"></div>
          
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="relative group">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 pulse-glow">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full border-2 border-white flex items-center justify-center animate-pulse">
                  <Sparkles className="h-3 w-3 text-white" />
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent mb-2">
                  AI智能学习计划生成器
                </h2>
                <p className="text-blue-100 text-lg leading-relaxed">
                  🤖 告诉我您想学习的技能，AI为您定制专属计划
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <div className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs border border-white/20">
                    <span className="text-blue-100">✨ 个性化定制</span>
                  </div>
                  <div className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs border border-white/20">
                    <span className="text-blue-100">🎯 智能匹配</span>
                  </div>
                  <div className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs border border-white/20">
                    <span className="text-blue-100">📊 数据驱动</span>
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110 shadow-lg"
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>
        </div>

        {/* Enhanced Content */}
        <div className="p-8 overflow-y-auto max-h-[calc(95vh-180px)]">
          {step === 1 && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 mb-4">
                  <Rocket className="h-6 w-6 text-blue-600" />
                  <h3 className="text-2xl font-bold text-gray-900">选择您想学习的技能领域</h3>
                </div>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                  🎯 选择您想要学习的技能类别，AI将为您提供针对性的学习计划
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(SKILL_CATEGORIES).map(([key, config]) => {
                  const IconComponent = config.icon;
                  const isSelected = skillRequest.category === key;
                  
                  return (
                    <button
                      key={key}
                      onClick={() => handleCategorySelect(key as SkillCategory)}
                      className={`relative group p-8 rounded-3xl border-2 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 ${
                        isSelected
                          ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-2xl ring-4 ring-blue-200 ring-opacity-50'
                          : 'border-gray-200 bg-gradient-to-br from-white to-gray-50 hover:border-blue-300 hover:shadow-xl hover:from-blue-50 hover:to-indigo-50'
                      }`}
                    >
                      {/* Background decoration */}
                      <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                        isSelected ? 'bg-gradient-to-br from-blue-400/10 to-indigo-400/10' : 'bg-gradient-to-br from-blue-100/20 to-indigo-100/20'
                      }`}></div>
                      <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>
                      
                      <div className="relative flex flex-col items-center text-center gap-5">
                        <div className={`relative w-20 h-20 rounded-3xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 ${
                          isSelected 
                            ? 'bg-gradient-to-r ' + config.bgColor + ' ring-4 ring-white ring-opacity-50' 
                            : 'bg-gradient-to-br from-gray-100 to-gray-200 group-hover:from-blue-100 group-hover:to-indigo-100'
                        }`}>
                          <IconComponent className={`h-10 w-10 ${isSelected ? 'text-white' : 'text-gray-600 group-hover:text-blue-600'} transition-colors duration-300`} />
                          {isSelected && (
                            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-green-400 to-green-500 rounded-full border-3 border-white flex items-center justify-center shadow-lg animate-bounce">
                              <CheckCircle className="h-5 w-5 text-white" />
                            </div>
                          )}
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                            {config.name}
                          </h4>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {config.examples.slice(0, 3).join("、")}
                          </p>
                        </div>
                        
                        {/* Hover effect decoration */}
                        <div className={`absolute inset-x-0 bottom-0 h-1 rounded-b-3xl transition-all duration-300 ${
                          isSelected 
                            ? 'bg-gradient-to-r ' + config.bgColor 
                            : 'bg-gradient-to-r from-gray-300 to-gray-400 group-hover:from-blue-400 group-hover:to-indigo-400'
                        }`}></div>
                        
                        {/* Floating particles for selected state */}
                        {isSelected && (
                          <>
                            <div className="absolute top-8 left-8 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
                            <div className="absolute bottom-8 right-8 w-2 h-2 bg-indigo-400 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
                            <div className="absolute top-1/2 left-4 w-2 h-2 bg-purple-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                          </>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                <div className="relative flex items-center gap-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 shadow-lg">
                  <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-r ${selectedCategory.bgColor} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                    <CategoryIcon className="h-8 w-8 text-white" />
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full border-2 border-white flex items-center justify-center">
                      <Star className="h-3 w-3 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">定制您的学习计划</h3>
                    <p className="text-gray-600 text-lg">
                      🎯 为您的{selectedCategory.name}学习提供详细信息
                    </p>
                  </div>
                  <div className="hidden md:flex items-center gap-2">
                    <Crown className="h-8 w-8 text-yellow-500" />
                    <span className="text-sm font-medium text-yellow-700">个性化定制</span>
                  </div>
                </div>
              </div>

              {/* Enhanced Skill Selection */}
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-lg font-bold text-gray-900">
                  <Target className="h-6 w-6 text-blue-500" />
                  具体技能名称
                </label>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  {selectedCategory.examples.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => handleSkillNameSelect(skill)}
                      className={`group relative p-4 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 ${
                        skillRequest.skillName === skill
                          ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg ring-2 ring-blue-200'
                          : 'border-gray-200 bg-white hover:border-blue-300 hover:from-blue-50 hover:to-indigo-50 hover:bg-gradient-to-br hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-base font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                          {skill}
                        </span>
                        {skillRequest.skillName === skill && (
                          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center animate-pulse">
                            <CheckCircle className="h-4 w-4 text-white" />
                          </div>
                        )}
                      </div>
                      <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${
                        skillRequest.skillName === skill ? 'bg-blue-500' : 'bg-blue-400'
                      }`}></div>
                    </button>
                  ))}
                </div>
                
                {/* Enhanced Custom Input */}
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl blur-lg opacity-50 group-hover:opacity-70 transition-opacity"></div>
                  <input
                    type="text"
                    placeholder="✏️ 或输入其他具体技能名称..."
                    value={skillRequest.skillName && !selectedCategory.examples.includes(skillRequest.skillName) ? skillRequest.skillName : ""}
                    onChange={(e) => handleSkillNameSelect(e.target.value)}
                    className="relative w-full p-4 border-2 border-gray-300 rounded-2xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-300 text-base bg-white/80 backdrop-blur-sm"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-lg font-bold text-gray-900">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                    </div>
                    当前水平
                  </label>
                  <select
                    value={skillRequest.currentLevel}
                    onChange={(e) => setSkillRequest(prev => ({ ...prev, currentLevel: e.target.value }))}
                    className="w-full p-4 border-2 border-gray-300 rounded-2xl focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all duration-300 text-base bg-white"
                  >
                    <option value="beginner">🌱 初学者</option>
                    <option value="intermediate">🌿 有基础</option>
                    <option value="advanced">🌳 进阶者</option>
                    <option value="expert">🌲 精通者</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-lg font-bold text-gray-900">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Award className="h-5 w-5 text-purple-600" />
                    </div>
                    目标水平
                  </label>
                  <select
                    value={skillRequest.targetLevel}
                    onChange={(e) => setSkillRequest(prev => ({ ...prev, targetLevel: e.target.value }))}
                    className="w-full p-4 border-2 border-gray-300 rounded-2xl focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300 text-base bg-white"
                  >
                    <option value="beginner">🌱 初学者</option>
                    <option value="intermediate">🌿 有基础</option>
                    <option value="advanced">🌳 进阶者</option>
                    <option value="expert">🌲 精通者</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <label className="flex items-center gap-2 text-lg font-bold text-gray-900">
                  <Clock className="h-6 w-6 text-orange-500" />
                  每日学习时间
                  <span className="px-4 py-2 bg-gradient-to-r from-orange-100 to-yellow-100 rounded-full text-base font-bold text-orange-700">
                    {skillRequest.timeAvailable}分钟
                  </span>
                </label>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl blur-xl opacity-50"></div>
                  <div className="relative p-6 bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-orange-200">
                    <input
                      type="range"
                      min="15"
                      max="180"
                      step="15"
                      value={skillRequest.timeAvailable}
                      onChange={(e) => setSkillRequest(prev => ({ ...prev, timeAvailable: parseInt(e.target.value) }))}
                      className="w-full slider-enhanced"
                      style={{
                        background: `linear-gradient(to right, #fb923c 0%, #fb923c ${((skillRequest.timeAvailable - 15) / 165) * 100}%, #e5e7eb ${((skillRequest.timeAvailable - 15) / 165) * 100}%, #e5e7eb 100%)`
                      }}
                    />
                    <div className="flex justify-between text-sm font-medium text-gray-700 mt-4">
                      <span className="flex flex-col items-center">
                        <span className="text-xs text-gray-500">轻松</span>
                        <span>15分钟</span>
                      </span>
                      <span className="flex flex-col items-center">
                        <span className="text-xs text-gray-500">适中</span>
                        <span>60分钟</span>
                      </span>
                      <span className="flex flex-col items-center">
                        <span className="text-xs text-gray-500">投入</span>
                        <span>120分钟</span>
                      </span>
                      <span className="flex flex-col items-center">
                        <span className="text-xs text-gray-500">密集</span>
                        <span>180分钟</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Difficulty System */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-red-50 via-yellow-50 to-green-50 rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 border-2 border-gray-200 shadow-xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative w-14 h-14 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 pulse-glow">
                      <TrendingUp className="h-7 w-7 text-white" />
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full border-2 border-white flex items-center justify-center animate-pulse">
                        <Zap className="h-3 w-3 text-white" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-gray-900">🎚️ 难度调整系统</h4>
                      <p className="text-gray-600">
                        🔥 根据您的学习偏好调整训练难度，让学习始终在最佳区域
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-lg font-bold text-gray-900">难度等级</label>
                        <span className={`px-6 py-3 rounded-full text-lg font-bold shadow-lg transition-all duration-300 ${
                          difficultyLevel <= 33 
                            ? 'bg-gradient-to-r from-green-400 to-green-500 text-white border-2 border-green-300' 
                            : difficultyLevel <= 66 
                            ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white border-2 border-yellow-300' 
                            : 'bg-gradient-to-r from-red-400 to-red-500 text-white border-2 border-red-300'
                        }`}>
                          {difficultyLevel <= 33 ? '😊 轻松模式' : difficultyLevel <= 66 ? '🎯 标准模式' : '🔥 挑战模式'}
                        </span>
                      </div>
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-100 via-yellow-100 to-red-100 rounded-2xl blur-lg opacity-50"></div>
                        <div className="relative p-6 bg-white/80 backdrop-blur-sm rounded-2xl">
                          <input
                            type="range"
                            min="0"
                            max="100"
                            step="1"
                            value={difficultyLevel}
                            onChange={(e) => setDifficultyLevel(parseInt(e.target.value))}
                            className="w-full h-4 rounded-2xl appearance-none cursor-pointer slider-enhanced"
                            style={{
                              background: `linear-gradient(to right, #10b981 0%, #10b981 33%, #eab308 33%, #eab308 66%, #ef4444 66%, #ef4444 100%)`
                            }}
                          />
                          <div className="flex justify-between text-sm font-bold text-gray-700 mt-4">
                            <span className="flex flex-col items-center gap-2">
                              <span className="text-2xl">😊</span>
                              <span>轻松</span>
                              <span className="text-xs text-gray-500">渐进学习</span>
                            </span>
                            <span className="flex flex-col items-center gap-2">
                              <span className="text-2xl">🎯</span>
                              <span>标准</span>
                              <span className="text-xs text-gray-500">平衡提升</span>
                            </span>
                            <span className="flex flex-col items-center gap-2">
                              <span className="text-2xl">🔥</span>
                              <span>挑战</span>
                              <span className="text-xs text-gray-500">快速进阶</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className={`group/item relative p-5 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
                        difficultyLevel <= 33 
                          ? 'bg-gradient-to-br from-green-50 to-emerald-100 border-2 border-green-300 shadow-lg' 
                          : 'bg-gray-50 border-2 border-gray-200 hover:border-green-300 hover:from-green-50 hover:to-emerald-100'
                      }`}>
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            difficultyLevel <= 33 ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600 group-hover/item:bg-green-500 group-hover/item:text-white'
                          } transition-colors duration-300`}>
                            <Heart className="h-5 w-5" />
                          </div>
                          <span className="font-bold text-gray-900">轻松模式</span>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          🌱 渐进学习节奏，注重基础稳固，适合初学者或轻松学习体验
                        </p>
                        {difficultyLevel <= 33 && (
                          <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center animate-pulse">
                            <CheckCircle className="h-4 w-4 text-white" />
                          </div>
                        )}
                      </div>
                      
                      <div className={`group/item relative p-5 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
                        difficultyLevel > 33 && difficultyLevel <= 66
                          ? 'bg-gradient-to-br from-yellow-50 to-orange-100 border-2 border-yellow-300 shadow-lg' 
                          : 'bg-gray-50 border-2 border-gray-200 hover:border-yellow-300 hover:from-yellow-50 hover:to-orange-100'
                      }`}>
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            difficultyLevel > 33 && difficultyLevel <= 66 ? 'bg-yellow-500 text-white' : 'bg-gray-300 text-gray-600 group-hover/item:bg-yellow-500 group-hover/item:text-white'
                          } transition-colors duration-300`}>
                            <Target className="h-5 w-5" />
                          </div>
                          <span className="font-bold text-gray-900">标准模式</span>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          ⚖️ 平衡的学习节奏，稳步提升技能，适合大多数学习者
                        </p>
                        {difficultyLevel > 33 && difficultyLevel <= 66 && (
                          <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-500 rounded-full border-2 border-white flex items-center justify-center animate-pulse">
                            <CheckCircle className="h-4 w-4 text-white" />
                          </div>
                        )}
                      </div>
                      
                      <div className={`group/item relative p-5 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
                        difficultyLevel > 66
                          ? 'bg-gradient-to-br from-red-50 to-pink-100 border-2 border-red-300 shadow-lg' 
                          : 'bg-gray-50 border-2 border-gray-200 hover:border-red-300 hover:from-red-50 hover:to-pink-100'
                      }`}>
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            difficultyLevel > 66 ? 'bg-red-500 text-white' : 'bg-gray-300 text-gray-600 group-hover/item:bg-red-500 group-hover/item:text-white'
                          } transition-colors duration-300`}>
                            <Rocket className="h-5 w-5" />
                          </div>
                          <span className="font-bold text-gray-900">挑战模式</span>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          🚀 快速进阶挑战，突破自我极限，适合有经验的学习者
                        </p>
                        {difficultyLevel > 66 && (
                          <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full border-2 border-white flex items-center justify-center animate-pulse">
                            <CheckCircle className="h-4 w-4 text-white" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Special Requirements */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-lg font-bold text-gray-900">
                  <Gift className="h-6 w-6 text-purple-500" />
                  特殊要求
                  <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-600">可选</span>
                </label>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                  <textarea
                    placeholder="💡 例如：希望3个月内达成目标、偏好项目实践、需要考试准备、想要侧重某个方向等..."
                    value={skillRequest.specificRequirements || ""}
                    onChange={(e) => setSkillRequest(prev => ({ ...prev, specificRequirements: e.target.value }))}
                    className="relative w-full p-5 border-2 border-gray-300 rounded-2xl focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300 bg-white/90 backdrop-blur-sm resize-none"
                    rows={4}
                  />
                </div>
                <p className="text-sm text-gray-500 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-yellow-500" />
                  AI会根据您的特殊要求调整学习计划的重点和节奏
                </p>
              </div>

              {/* Enhanced Action Buttons */}
              <div className="flex flex-col md:flex-row gap-4 pt-6">
                <button
                  onClick={() => setStep(1)}
                  className="group relative px-8 py-4 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-2xl hover:from-gray-200 hover:to-gray-300 transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-3 ripple-button"
                >
                  <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ChevronRight className="h-5 w-5 text-white rotate-180" />
                  </div>
                  <span>上一步</span>
                </button>
                
                <button
                  onClick={handleGeneratePlan}
                  disabled={!skillRequest.skillName || isGenerating}
                  className="group relative flex-1 px-8 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-2xl hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none flex items-center justify-center gap-4 overflow-hidden ripple-button"
                >
                  {/* Animated background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  
                  {isGenerating ? (
                    <>
                      <div className="relative w-8 h-8">
                        <div className="absolute inset-0 border-4 border-white/30 rounded-full"></div>
                        <div className="absolute inset-0 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                      </div>
                      <span className="relative">🤖 AI正在生成个性化计划...</span>
                    </>
                  ) : (
                    <>
                      <div className="relative w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                        <Brain className="h-6 w-6 text-white" />
                      </div>
                      <span className="relative">🚀 生成智能学习计划</span>
                      <Sparkles className="h-6 w-6 text-yellow-300 group-hover:scale-125 group-hover:rotate-180 transition-all duration-500" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {step === 3 && aiResponse && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 border border-green-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">✨ AI学习计划已生成</h3>
                    <p className="text-gray-600">基于您的需求，AI为您定制了专属学习方案</p>
                  </div>
                </div>
              </div>

              {/* 个性化计划概览 */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5 text-blue-500" />
                  个性化学习计划
                </h4>
                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-2">{aiResponse.personalizedPlan.title}</h5>
                    <p className="text-gray-600 leading-relaxed">{aiResponse.personalizedPlan.description}</p>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="text-sm font-medium text-blue-800 mb-2">⏱ {aiResponse.personalizedPlan.estimatedDuration}</div>
                  </div>

                  <div>
                    <h6 className="font-medium text-gray-900 mb-3">关键里程碑</h6>
                    <div className="space-y-2">
                      {aiResponse.personalizedPlan.keyMilestones.map((milestone, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-blue-600">
                            {index + 1}
                          </div>
                          <span className="text-sm text-gray-700">{milestone}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 推荐学习资源 */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-green-500" />
                  AI推荐学习资源
                </h4>
                
                <div className="space-y-4">
                  <div>
                    <h6 className="font-medium text-gray-900 mb-3">主要学习资源</h6>
                    <div className="space-y-3">
                      {aiResponse.recommendedResources.primaryResources.map((resource, index) => (
                        <div key={index} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="font-medium text-gray-900 mb-1">{resource.title}</div>
                              <div className="text-sm text-gray-600 mb-2">{resource.description}</div>
                              <div className="flex items-center gap-4 text-xs text-gray-500">
                                <span className="bg-white px-2 py-1 rounded">{resource.type}</span>
                                <span>⏱ {resource.estimatedTime}</span>
                                <span className={`px-2 py-1 rounded ${
                                  resource.difficulty === '初级' ? 'bg-green-100 text-green-700' :
                                  resource.difficulty === '中级' ? 'bg-yellow-100 text-yellow-700' :
                                  'bg-red-100 text-red-700'
                                }`}>{resource.difficulty}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h6 className="font-medium text-gray-900 mb-3">实践练习资源</h6>
                    <div className="space-y-3">
                      {aiResponse.recommendedResources.practiceResources.map((resource, index) => (
                        <div key={index} className="bg-blue-50 rounded-lg p-4">
                          <div className="font-medium text-gray-900 mb-1">{resource.title}</div>
                          <div className="text-sm text-gray-600 mb-2">{resource.description}</div>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="bg-white px-2 py-1 rounded">{resource.type}</span>
                            <span>⏱ {resource.estimatedTime}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 学习节奏安排 */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-purple-500" />
                  智能学习安排
                </h4>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-purple-50 rounded-lg p-4">
                    <h6 className="font-medium text-purple-900 mb-2">学习节奏</h6>
                    <div className="space-y-2 text-sm text-purple-700">
                      <div>📅 每周学习：{aiResponse.learningSchedule.weeklyHours}小时</div>
                      <div>🕒 建议时段：</div>
                      <div className="pl-4 space-y-1">
                        {aiResponse.learningSchedule.optimalTimeSlots.map((timeSlot, index) => (
                          <div key={index}>• {timeSlot}</div>
                        ))}
                      </div>
                      <div>⏸ {aiResponse.learningSchedule.breakFrequency}</div>
                    </div>
                  </div>

                  <div className="bg-orange-50 rounded-lg p-4">
                    <h6 className="font-medium text-orange-900 mb-2">难度调整策略</h6>
                    <div className="space-y-2 text-sm text-orange-700">
                      <div>🎯 当前水平：{aiResponse.difficultyAdjustment.currentLevel}</div>
                      <div>🚀 建议起点：{aiResponse.difficultyAdjustment.recommendedStartLevel}</div>
                      <div>📈 进阶路径：</div>
                      <div className="pl-4 space-y-1">
                        {aiResponse.difficultyAdjustment.progressionPath.map((stage, index) => (
                          <div key={index}>• {stage}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={resetDialog}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  重新生成
                </button>
                <button
                  onClick={handleClose}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 font-medium"
                >
                  开始学习之旅
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
    </>
  );
}