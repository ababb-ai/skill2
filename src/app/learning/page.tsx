"use client";

import { useState, useEffect } from "react";
import { request } from "@/lib/request";
import { 
  Target, 
  BookOpen, 
  Lightbulb, 
  Clock, 
  Award, 
  ChevronRight, 
  Star, 
  TrendingUp,
  Brain,
  Zap,
  BarChart3,
  Calendar,
  Users,
  AlertCircle,
  CheckCircle,
  Play,
  Pause,
  RotateCcw,
  Settings,
  MessageSquare,
  Trophy,
  Code,
  Palette,
  Music,
  ChefHat,
  Globe,
  Sparkles
} from "lucide-react";
import { Progress } from "@radix-ui/react-progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@radix-ui/react-tabs";

// 导入AI服务
import { aiLearningService } from "@/services/aiLearningService";
import { learningPaceService } from "@/services/learningPaceService";
import { resourceRecommendationService } from "@/services/resourceRecommendationService";
import { learningAnalyticsService } from "@/services/learningAnalyticsService";
import { difficultyAdjustmentService } from "@/services/difficultyAdjustmentService";

// 导入类型
import { 
  UserLearningProfile, 
  LearningPath, 
  LearningModule,
  LearningResource,
  AILearningRecommendation,
  LearningSession,
  SkillCategory
} from "@/types/learning";
import type { StudySchedule, PaceRecommendation, ReminderAlert } from "@/services/learningPaceService";

// 导入学习分析组件
import LearningAnalytics from "@/components/learning/LearningAnalytics";
// 导入AI智能计划对话框
import AISmartPlanDialog from "@/components/learning/AISmartPlanDialog";

export default function Learning() {
  const [activeTab, setActiveTab] = useState("ai-tutor");
  const [userProfile, setUserProfile] = useState<UserLearningProfile | null>(null);
  const [currentPath, setCurrentPath] = useState<LearningPath | null>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [studySchedule, setStudySchedule] = useState<StudySchedule[] | null>(null);
  const [resources, setResources] = useState<{
    primaryResources: any[];
    supplementaryResources: any[];
    practiceResources: any[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [generatingPath, setGeneratingPath] = useState(false);
  const [currentSkillCategory, setCurrentSkillCategory] = useState<SkillCategory>(SkillCategory.PROGRAMMING);
  const [isSmartPlanDialogOpen, setIsSmartPlanDialogOpen] = useState(false);

  // 模拟用户数据
  useEffect(() => {
    initializeUserData();
  }, []);

  const initializeUserData = async () => {
    try {
      // 尝试从后端获取用户档案
      let profileData: UserLearningProfile | null = null;
      try {
        const profileRes: any = await request('/userlearningprofiles/list/page?current=1&size=1');
        if (profileRes.records && profileRes.records.length > 0) {
          const backendProfile = profileRes.records[0];
          profileData = {
            id: backendProfile.id || "user_001",
            userId: backendProfile.userid || "user_001",
            currentLevel: (backendProfile.currentlevel || "intermediate") as UserLearningProfile['currentLevel'],
            learningGoals: [{
              id: "goal_001",
              skillCategory: currentSkillCategory,
              targetSkill: backendProfile.targetskills || "React开发",
              targetLevel: "advanced" as const,
              priority: "high" as const,
              estimatedDuration: 120,
              description: `掌握${backendProfile.targetskills || "React开发"}相关技能`
            }],
            preferredLearningStyle: (backendProfile.preferredlearningstyle ? backendProfile.preferredlearningstyle.split(',') : ["visual", "interactive", "reading"]) as UserLearningProfile['preferredLearningStyle'],
            availableTimePerDay: backendProfile.availabletimeperday || 90,
            preferredDifficulty: (backendProfile.preferreddifficulty || "medium") as UserLearningProfile['preferredDifficulty'],
            strengths: ["逻辑思维", "问题解决", "持续学习"],
            weaknesses: ["时间管理", "深度理解"],
            interests: [backendProfile.interests || "前端开发"],
            createdAt: backendProfile.createdat ? new Date(backendProfile.createdat) : new Date(),
            updatedAt: backendProfile.updatedat ? new Date(backendProfile.updatedat) : new Date()
          };
        }
      } catch (e) {
        console.warn('获取后端用户档案失败，使用模拟数据', e);
      }

      // 如果后端没有数据，使用模拟档案
      const mockProfile: UserLearningProfile = profileData || {
        id: "user_001",
        userId: "user_001",
        currentLevel: "intermediate",
        learningGoals: [
          {
            id: "goal_001",
            skillCategory: currentSkillCategory,
            targetSkill: currentSkillCategory === SkillCategory.PROGRAMMING ? "React开发" :
                         currentSkillCategory === SkillCategory.DESIGN ? "UI/UX设计" :
                         currentSkillCategory === SkillCategory.MUSIC ? "吉他演奏" :
                         currentSkillCategory === SkillCategory.LANGUAGE ? "英语口语" :
                         currentSkillCategory === SkillCategory.BUSINESS ? "项目管理" :
                         "烹饪技巧",
            targetLevel: "advanced",
            priority: "high",
            estimatedDuration: 120,
            description: `掌握${currentSkillCategory === SkillCategory.PROGRAMMING ? "React高级特性和最佳实践" :
                         currentSkillCategory === SkillCategory.DESIGN ? "专业设计工具和创意思维" :
                         currentSkillCategory === SkillCategory.MUSIC ? "吉他技巧和音乐理论" :
                         currentSkillCategory === SkillCategory.LANGUAGE ? "流利的英语表达能力" :
                         currentSkillCategory === SkillCategory.BUSINESS ? "高效的项目管理方法" :
                         "专业的烹饪技术"}`
          }
        ],
        preferredLearningStyle: ["visual", "interactive", "reading"],
        availableTimePerDay: 90,
        preferredDifficulty: "medium",
        strengths: ["逻辑思维", "问题解决", "持续学习"],
        weaknesses: ["时间管理", "深度理解"],
        interests: [currentSkillCategory === SkillCategory.PROGRAMMING ? "前端开发" :
                    currentSkillCategory === SkillCategory.DESIGN ? "创意设计" :
                    currentSkillCategory === SkillCategory.MUSIC ? "音乐创作" :
                    currentSkillCategory === SkillCategory.LANGUAGE ? "文化交流" :
                    currentSkillCategory === SkillCategory.BUSINESS ? "商业创新" :
                    "美食文化"],
        createdAt: new Date(),
        updatedAt: new Date()
      };

      setUserProfile(mockProfile);

      // 检查是否有现有学习路径
      await loadUserLearningData(mockProfile);
    } catch (error) {
      console.error('初始化用户数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserLearningData = async (profile: UserLearningProfile) => {
    // 模拟加载现有学习路径
    const mockPath: LearningPath = {
      id: "path_001",
      userId: profile.userId,
      title: currentSkillCategory === SkillCategory.PROGRAMMING ? "React全栈开发精通之路" :
             currentSkillCategory === SkillCategory.DESIGN ? "UI/UX设计师成长计划" :
             currentSkillCategory === SkillCategory.MUSIC ? "吉他演奏进阶课程" :
             currentSkillCategory === SkillCategory.LANGUAGE ? "英语口语突破训练" :
             currentSkillCategory === SkillCategory.BUSINESS ? "项目管理实战课程" :
             "烹饪大师养成计划",
      description: currentSkillCategory === SkillCategory.PROGRAMMING ? "从React基础到高级架构设计的完整学习路径" :
                    currentSkillCategory === SkillCategory.DESIGN ? "从设计基础到专业设计师的完整成长路径" :
                    currentSkillCategory === SkillCategory.MUSIC ? "从吉他入门到演奏大师的系统性学习" :
                    currentSkillCategory === SkillCategory.LANGUAGE ? "从基础口语到流利表达的语言提升计划" :
                    currentSkillCategory === SkillCategory.BUSINESS ? "从项目管理基础到实战应用的专业课程" :
                    "从烹饪新手到专业厨师的技能提升路径",
      skillCategory: profile.learningGoals[0].skillCategory,
      targetSkill: profile.learningGoals[0].targetSkill,
      currentLevel: profile.currentLevel,
      targetLevel: "advanced",
      modules: [
        {
          id: "module_001",
          title: currentSkillCategory === SkillCategory.PROGRAMMING ? "React Hooks深度掌握" :
                 currentSkillCategory === SkillCategory.DESIGN ? "设计原理与色彩理论" :
                 currentSkillCategory === SkillCategory.MUSIC ? "基础技巧与音阶练习" :
                 currentSkillCategory === SkillCategory.LANGUAGE ? "发音与基础词汇" :
                 currentSkillCategory === SkillCategory.BUSINESS ? "项目管理基础理论" :
                 "基础刀工与食材处理",
          description: currentSkillCategory === SkillCategory.PROGRAMMING ? "深入学习useState、useEffect、自定义Hooks等高级概念" :
                        currentSkillCategory === SkillCategory.DESIGN ? "学习色彩搭配、构图原理和设计思维" :
                        currentSkillCategory === SkillCategory.MUSIC ? "掌握吉他基本技巧和音阶琶音练习" :
                        currentSkillCategory === SkillCategory.LANGUAGE ? "掌握正确发音和基础词汇量积累" :
                        currentSkillCategory === SkillCategory.BUSINESS ? "学习项目管理的基本概念和方法论" :
                        "学习基本的烹饪技巧和食材处理方法",
          objectives: currentSkillCategory === SkillCategory.PROGRAMMING ? [
            "掌握React Hooks的核心概念",
            "能够编写自定义Hooks",
            "理解Hooks的性能优化技巧"
          ] : currentSkillCategory === SkillCategory.DESIGN ? [
            "理解色彩理论基础",
            "掌握构图原则",
            "培养设计思维"
          ] : currentSkillCategory === SkillCategory.MUSIC ? [
            "掌握正确的持琴姿势",
            "熟练演奏基本音阶",
            "理解简单的音乐理论"
          ] : currentSkillCategory === SkillCategory.LANGUAGE ? [
            "掌握标准发音",
            "积累1000个基础词汇",
            "进行简单对话"
          ] : currentSkillCategory === SkillCategory.BUSINESS ? [
            "理解项目管理概念",
            "掌握基本工具使用",
            "了解项目生命周期"
          ] : [
            "掌握基本刀工技巧",
            "熟悉常见食材处理",
            "理解烹饪安全知识"
          ],
          content: [],
          exercises: [],
          estimatedHours: 20,
          difficulty: "medium",
          prerequisites: [],
          status: "in_progress",
          progress: 65,
          order: 0
        },
        {
          id: "module_002",
          title: currentSkillCategory === SkillCategory.PROGRAMMING ? "状态管理最佳实践" :
                 currentSkillCategory === SkillCategory.DESIGN ? "高级设计软件应用" :
                 currentSkillCategory === SkillCategory.MUSIC ? "和弦进阶与节奏训练" :
                 currentSkillCategory === SkillCategory.LANGUAGE ? "语法结构与口语表达" :
                 currentSkillCategory === SkillCategory.BUSINESS ? "团队协作与沟通技巧" :
                 "烹饪技巧提升与菜品创作",
          description: currentSkillCategory === SkillCategory.PROGRAMMING ? "学习Redux、Context API、Zustand等状态管理方案" :
                        currentSkillCategory === SkillCategory.DESIGN ? "深入学习专业设计软件的高级功能" :
                        currentSkillCategory === SkillCategory.MUSIC ? "学习复杂和弦进行和节奏型" :
                        currentSkillCategory === SkillCategory.LANGUAGE ? "掌握语法结构，提升口语流利度" :
                        currentSkillCategory === SkillCategory.BUSINESS ? "学习团队协作和有效沟通技巧" :
                        "提升烹饪技巧，学习菜品创作",
          objectives: currentSkillCategory === SkillCategory.PROGRAMMING ? [
            "理解状态管理的必要性",
            "掌握Redux的核心概念",
            "能够选择合适的状态管理方案"
          ] : currentSkillCategory === SkillCategory.DESIGN ? [
            "精通设计软件操作",
            "掌握高级设计技巧",
            "提高设计效率"
          ] : currentSkillCategory === SkillCategory.MUSIC ? [
            "掌握常见和弦进行",
            "提高节奏感",
            "培养即兴能力"
          ] : currentSkillCategory === SkillCategory.LANGUAGE ? [
            "掌握语法结构",
            "提高口语表达",
            "增强语言组织能力"
          ] : currentSkillCategory === SkillCategory.BUSINESS ? [
            "提升团队协作能力",
            "掌握沟通技巧",
            "了解冲突解决方法"
          ] : [
            "掌握高级烹饪技巧",
            "学会菜品创作",
            "培养创新思维"
          ],
          content: [],
          exercises: [],
          estimatedHours: 25,
          difficulty: "medium",
          prerequisites: [],
          status: "not_started",
          progress: 0,
          order: 1
        }
      ],
      estimatedTotalHours: 150,
      currentModuleIndex: 0,
      progress: 35,
      difficulty: "medium",
      learningStyle: profile.preferredLearningStyle,
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true
    };

    setCurrentPath(mockPath);

    // 生成个性化学习计划
    const schedule = learningPaceService.generateStudySchedule(
      profile,
      mockPath,
      new Date()
    );
    setStudySchedule(schedule);

    // 使用新的资源推荐服务加载推荐资源
    if (mockPath.modules[0]) {
      try {
        const recommendedResources = await resourceRecommendationService.recommendResources(
          {
            userId: profile.userId,
            skillCategory: mockPath.skillCategory,
            currentLevel: profile.currentLevel,
            targetLevel: profile.learningGoals[0].targetLevel,
            learningStyle: profile.preferredLearningStyle as any,
            interests: profile.interests,
            completedResources: [],
            preferredResourceTypes: ['video_course', 'interactive_tutorial', 'practice_exercise'],
            timeConstraints: {
              dailyMinutes: profile.availableTimePerDay,
              preferredSessionLength: Math.min(profile.availableTimePerDay, 90)
            },
            budget: {
              prefersFree: true
            },
            languagePreferences: ['中文'],
            difficultyPreference: 'mixed'
          },
          mockPath.modules[0],
          {
            currentTopic: mockPath.modules[0].title,
            availableTimeSlot: profile.availableTimePerDay,
            mood: 'focused'
          }
        );
        setResources(recommendedResources);
      } catch (error) {
        console.error('加载推荐资源失败:', error);
      }
    }

    // 使用新的学习节奏服务检查需要提醒的内容
    try {
      const mockSessions = [
        {
          id: "session_001",
          userId: profile.userId,
          scheduledTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          plannedDuration: profile.availableTimePerDay,
          actualDuration: profile.availableTimePerDay - 15,
          type: 'learning' as const,
          status: 'completed' as const,
          difficulty: 'medium' as const,
          effectiveness: 4
        }
      ];
      
      const reminders = learningPaceService.checkRemindersNeeded(
        profile.userId,
        new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        profile,
        mockSessions
      );
      setRecommendations(reminders);
    } catch (error) {
      console.error('检查提醒失败:', error);
    }
  };

  const generateNewPath = async () => {
    if (!userProfile) return;
    
    setGeneratingPath(true);
    try {
      const newPath = await aiLearningService.generateLearningPath(userProfile);
      setCurrentPath(newPath);
      
      // 重新生成学习计划
      const schedule = learningPaceService.generateStudySchedule(
        userProfile,
        newPath,
        new Date()
      );
      setStudySchedule(schedule);
    } catch (error) {
      console.error('生成学习路径失败:', error);
    } finally {
      setGeneratingPath(false);
    }
  };

  const analyzeLearningProgress = async () => {
    if (!userProfile || !currentPath) return;
    
    try {
      // 模拟最近学习会话
      const mockSessions: LearningSession[] = [
        {
          id: "session_001",
          userId: userProfile.userId,
          pathId: currentPath.id,
          moduleId: currentPath.modules[0]?.id || "",
          startTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
          endTime: new Date(Date.now() - 1 * 60 * 60 * 1000),
          duration: 60,
          activities: [
            {
              id: "activity_001",
              type: "content",
              contentId: "content_001",
              startTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
              endTime: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
              duration: 30,
              completed: true
            },
            {
              id: "activity_002",
              type: "exercise",
              exerciseId: "exercise_001",
              startTime: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
              endTime: new Date(Date.now() - 1 * 60 * 60 * 1000),
              duration: 30,
              completed: true
            }
          ],
          difficulty: "just_right",
          satisfaction: 4
        }
      ];

      // 使用新的学习分析服务
      const mockProgress = {
        userId: userProfile.userId,
        pathId: currentPath.id,
        totalHoursCompleted: 45,
        totalExercisesCompleted: 89,
        currentStreak: 15,
        longestStreak: 30,
        averageSessionDuration: 60,
        completionRate: 35,
        lastActiveDate: new Date(),
        skillsProgress: [],
        overallProgress: 35
      };

      const analysis = await learningAnalyticsService.performComprehensiveAnalysis(
        userProfile,
        mockSessions,
        mockProgress
      );
      
      // 更新推荐
      setRecommendations(prev => [...prev, ...analysis.recommendations]);
    } catch (error) {
      console.error('分析学习进度失败:', error);
    }
  };

  const handleSkillCategoryChange = (category: SkillCategory) => {
    setCurrentSkillCategory(category);
    // 重新初始化用户数据
    initializeUserData();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">正在加载AI导师系统...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Enhanced Header */}
      <div className="relative bg-gradient-to-br from-blue-800 via-blue-600 to-indigo-700 rounded-3xl shadow-2xl overflow-hidden border border-white/10 backdrop-blur-sm">
        {/* Enhanced Background Decorations */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-yellow-300/20 to-orange-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-purple-300/20 to-pink-400/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/10 rounded-full blur-xl float-animation"></div>
        
        <div className="relative p-12 text-white">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1 text-center lg:text-left">
              <div className="flex flex-col items-center gap-4 mb-6 lg:flex-row lg:items-center lg:gap-6">
                <div className="relative group">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300 pulse-glow">
                    <Brain className="h-12 w-12 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-green-400 to-green-500 rounded-full border-3 border-white flex items-center justify-center animate-pulse">
                    <Sparkles className="h-4 w-4 text-white" />
                  </div>
                </div>
                <div>
                  <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-white via-blue-100 to-indigo-100 bg-clip-text text-transparent mb-3">
                    AI智能学习中心
                  </h1>
                  <div className="flex items-center justify-center gap-2 lg:justify-start">
                    <div className="relative">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <div className="absolute inset-0 w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
                    </div>
                    <span className="text-blue-100 text-base font-medium">智能导师在线 · 24/7服务</span>
                  </div>
                </div>
              </div>
              <p className="text-xl text-blue-100 leading-relaxed mb-6">
                基于先进人工智能的个性化学习路径，让每个学习时刻都高效精准
              </p>
              <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
                <div className="group px-5 py-3 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                  <span className="text-blue-100">个性化推荐</span>
                </div>
                <div className="group px-5 py-3 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                  <span className="text-blue-100">智能调整</span>
                </div>
                <div className="group px-5 py-3 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                  <span className="text-blue-100">实时分析</span>
                </div>
                <div className="group px-5 py-3 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                  <span className="text-blue-100">数据驱动</span>
                </div>
              </div>
            </div>
            
            {userProfile && (
              <div className="flex justify-center lg:justify-end">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                  <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:scale-105 transition-transform duration-300 w-full max-w-xs">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-sm text-blue-200 font-medium">当前学习状态</span>
                    </div>
                    <div className="text-4xl font-bold capitalize mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent text-center lg:text-right">
                      {userProfile.currentLevel}
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-center lg:justify-end gap-3 text-sm text-blue-100 bg-white/10 rounded-xl p-3">
                        <Clock className="h-5 w-5 text-yellow-300" />
                        <span className="font-medium">每日可用: {userProfile.availableTimePerDay}分钟</span>
                      </div>
                      <div className="flex items-center justify-center lg:justify-end gap-3 text-sm text-blue-100 bg-white/10 rounded-xl p-3">
                        <Target className="h-5 w-5 text-green-300" />
                        <span className="font-medium">{userProfile.learningGoals.length}个学习目标</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AI Recommendations Alert */}
      {recommendations.length > 0 && (
        <div className="relative bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6 shadow-lg overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
          <div className="relative">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                <Lightbulb className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="text-xl font-bold text-gray-900">AI个性化建议</h3>
                  <div className="px-3 py-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full text-xs font-medium">
                    {recommendations.length} 条新建议
                  </div>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  {recommendations.slice(0, 3).map((rec, index) => (
                    <div key={rec.id} className="bg-white rounded-xl p-4 shadow-sm border border-blue-100 hover:shadow-md transition-all duration-200">
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          index === 0 ? 'bg-green-100' : index === 1 ? 'bg-blue-100' : 'bg-purple-100'
                        }`}>
                          <AlertCircle className={`h-4 w-4 ${
                            index === 0 ? 'text-green-600' : index === 1 ? 'text-blue-600' : 'text-purple-600'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 mb-2">{rec.title}</p>
                          <button className="px-3 py-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 text-xs font-medium shadow-sm hover:shadow-md">
                            立即查看
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl shadow-lg p-1 md:p-2 border border-blue-100">
          <TabsTrigger 
            value="ai-tutor" 
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg md:rounded-xl transition-all duration-300 text-xs md:text-sm font-medium hover:bg-blue-100"
          >
            <Brain className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
            <span className="hidden md:inline">AI导师</span>
            <span className="md:hidden">导师</span>
          </TabsTrigger>
          <TabsTrigger 
            value="smart-schedule" 
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg md:rounded-xl transition-all duration-300 text-xs md:text-sm font-medium hover:bg-blue-100"
          >
            <Calendar className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
            <span className="hidden md:inline">智能计划</span>
            <span className="md:hidden">计划</span>
          </TabsTrigger>
          <TabsTrigger 
            value="analytics" 
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg md:rounded-xl transition-all duration-300 text-xs md:text-sm font-medium hover:bg-blue-100"
          >
            <BarChart3 className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
            <span className="hidden md:inline">学习分析</span>
            <span className="md:hidden">分析</span>
          </TabsTrigger>
          <TabsTrigger 
            value="resources" 
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg md:rounded-xl transition-all duration-300 text-xs md:text-sm font-medium hover:bg-blue-100"
          >
            <BookOpen className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
            <span className="hidden md:inline">学习资源</span>
            <span className="md:hidden">资源</span>
          </TabsTrigger>
        </TabsList>

        {/* AI导师 */}
        <TabsContent value="ai-tutor" className="space-y-6 mt-6">
          <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
            {/* AI助手卡片 - 全新设计 */}
            <div className="relative bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-xl p-8 border border-blue-100 overflow-hidden">
              {/* 背景装饰 */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full blur-3xl opacity-60"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-50 to-white rounded-full blur-2xl opacity-80"></div>
              
              <div className="relative">
                <div className="flex items-center gap-6 mb-8">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <Brain className="h-10 w-10 text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">AI学习助手</h2>
                    <p className="text-gray-600 mb-3">个性化学习指导 · 24/7在线服务</p>
                    <div className="flex flex-wrap gap-3">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-yellow-100 rounded-full">
                        <Star className="h-4 w-4 text-yellow-600 fill-current" />
                        <span className="text-sm font-medium text-yellow-800">智能匹配 95%</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 rounded-full">
                        <Zap className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-800">实时分析</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI个性化学习路径核心功能 */}
                <div className="space-y-6">
                  {/* 智能学习计划生成 */}
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                        <Target className="h-7 w-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-bold mb-2">智能学习计划生成</h4>
                        <p className="text-blue-100">基于用户当前水平和目标，AI制定阶段性学习计划</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                        <div className="font-semibold mb-1">🎯 个性化定制</div>
                        <div className="text-blue-100">根据您的学习风格和节奏定制</div>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                        <div className="font-semibold mb-1">📊 动态调整</div>
                        <div className="text-blue-100">实时调整确保在"最近发展区"学习</div>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                        <div className="font-semibold mb-1">⚡ 智能优化</div>
                        <div className="text-blue-100">AI持续优化学习路径和内容</div>
                      </div>
                    </div>
                  </div>

                  {/* 学习节奏管理 */}
                  <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                        <Clock className="h-7 w-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-bold mb-2">学习节奏管理</h4>
                        <p className="text-green-100">智能提醒，防止学习中断和技能退化</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                        <div className="font-semibold mb-1">🔔 智能提醒</div>
                        <div className="text-green-100">基于学习习惯的个性化提醒</div>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                        <div className="font-semibold mb-1">📅 时间优化</div>
                        <div className="text-green-100">优化练习时间分布，提高效率</div>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                        <div className="font-semibold mb-1">📈 进度跟踪</div>
                        <div className="text-green-100">持续监控学习进度和效果</div>
                      </div>
                    </div>
                  </div>

                  {/* 学习资源推荐 */}
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                        <BookOpen className="h-7 w-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-bold mb-2">学习资源推荐</h4>
                        <p className="text-purple-100">根据学习进度和难点，推荐适合的学习资源</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                        <div className="font-semibold mb-1">🎬 风格匹配</div>
                        <div className="text-purple-100">匹配您偏好的学习风格</div>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                        <div className="font-semibold mb-1">🎯 精准推荐</div>
                        <div className="text-purple-100">基于难点和进度的个性化推荐</div>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                        <div className="font-semibold mb-1">📚 多样资源</div>
                        <div className="text-purple-100">视频、文字、互动练习等多种形式</div>
                      </div>
                    </div>
                  </div>

                  {/* AI核心能力展示 - 增强版 */}
                  <div className="relative group bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:blur-2xl transition-all duration-500"></div>
                    
                    <div className="relative">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Brain className="h-8 w-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-2xl font-bold mb-2 group-hover:text-yellow-200 transition-colors">AI核心能力</h4>
                          <p className="text-orange-100 text-sm leading-relaxed">先进的AI技术，打造真正的个性化学习体验</p>
                        </div>
                        <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform">
                          <Zap className="h-6 w-6 text-yellow-300" />
                        </div>
                      </div>

                      {/* 核心能力卡片 */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                          { icon: '🧠', title: '深度学习', desc: '神经网络理解', color: 'from-blue-400 to-blue-600' },
                          { icon: '📊', title: '数据分析', desc: '学习行为分析', color: 'from-green-400 to-green-600' },
                          { icon: '🎯', title: '精准匹配', desc: '个性化推荐', color: 'from-purple-400 to-purple-600' },
                          { icon: '🔄', title: '持续优化', desc: '动态调整算法', color: 'from-pink-400 to-pink-600' }
                        ].map((ability, index) => (
                          <div key={index} className="group/item relative">
                            <div className={`absolute inset-0 bg-gradient-to-r ${ability.color} rounded-xl opacity-0 group-hover/item:opacity-20 transition-opacity duration-300`}></div>
                            <div className="relative bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                              <div className="text-2xl mb-2 group-hover/item:scale-125 transition-transform duration-300">{ability.icon}</div>
                              <div className="font-semibold text-sm mb-1">{ability.title}</div>
                              <div className="text-xs text-orange-200 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300">{ability.desc}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* 技术指标 */}
                      <div className="mt-6 grid grid-cols-3 gap-3">
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
                          <div className="text-2xl font-bold">95%</div>
                          <div className="text-xs text-orange-200">推荐准确率</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
                          <div className="text-2xl font-bold">3.2x</div>
                          <div className="text-xs text-orange-200">学习效率提升</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
                          <div className="text-2xl font-bold">24/7</div>
                          <div className="text-xs text-orange-200">智能服务</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI特色功能展示 - 增强版 */}
                <div className="mt-6 space-y-4">
                  <div className="relative group bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl p-6 border border-indigo-100 hover:shadow-lg transition-all duration-300">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-2xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                    
                    <div className="relative">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-14 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Brain className="h-7 w-7 text-white" />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">AI核心能力</h4>
                          <p className="text-sm text-gray-600">先进的人工智能技术驱动个性化学习</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                        {[
                          { icon: CheckCircle, title: '自然语言理解', desc: '深度理解学习需求', color: 'text-green-500' },
                          { icon: MessageSquare, title: '多轮对话记忆', desc: '保持对话连贯性', color: 'text-blue-500' },
                          { icon: Target, title: '情境感知', desc: '智能学习环境适配', color: 'text-purple-500' },
                          { icon: Users, title: '个性化响应', desc: '定制化学习建议', color: 'text-orange-500' }
                        ].map((capability, index) => (
                          <div key={index} className="group/feature bg-white/80 backdrop-blur-sm rounded-xl p-4 hover:shadow-md transition-all duration-300 transform hover:scale-105 border border-white/50">
                            <div className="flex items-center gap-3">
                              <capability.icon className={`h-5 w-5 ${capability.color} group-hover/feature:scale-110 transition-transform`} />
                              <div>
                                <div className="font-medium text-gray-900 text-sm">{capability.title}</div>
                                <div className="text-xs text-gray-600 opacity-0 group-hover/feature:opacity-100 transition-opacity">{capability.desc}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 智能助手设置 - 增强版 */}
                  <div className="relative group bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 rounded-2xl p-6 border border-blue-100 hover:shadow-lg transition-all duration-300">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                    
                    <div className="relative">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Settings className="h-7 w-7 text-white" />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">智能助手设置</h4>
                          <p className="text-sm text-gray-600">自定义您的AI学习助手体验</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 hover:shadow-md transition-all duration-300">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-blue-500 rounded-lg flex items-center justify-center">
                              <MessageSquare className="h-4 w-4 text-white" />
                            </div>
                            <label className="text-sm font-medium text-gray-700">对话风格</label>
                          </div>
                          <select className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 hover:border-blue-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200">
                            <option>专业导师</option>
                            <option>友好伙伴</option>
                            <option>严格要求</option>
                            <option>轻松幽默</option>
                          </select>
                        </div>
                        
                        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 hover:shadow-md transition-all duration-300">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-green-500 rounded-lg flex items-center justify-center">
                              <Zap className="h-4 w-4 text-white" />
                            </div>
                            <label className="text-sm font-medium text-gray-700">响应速度</label>
                          </div>
                          <select className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 hover:border-green-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200">
                            <option>快速简洁</option>
                            <option>详细解释</option>
                            <option>深度分析</option>
                            <option>互动引导</option>
                          </select>
                        </div>
                        
                        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-blue-100 hover:shadow-md transition-all duration-300">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-purple-500 rounded-lg flex items-center justify-center">
                              <Target className="h-4 w-4 text-white" />
                            </div>
                            <label className="text-sm font-medium text-gray-700">专业领域</label>
                          </div>
                          <select className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 hover:border-purple-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200">
                            <option>通用学习</option>
                            <option>技术专业</option>
                            <option>创意艺术</option>
                            <option>商业管理</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 实时学习状态 - 全新设计 */}
            <div className="relative bg-gradient-to-br from-white via-blue-50 to-indigo-50 rounded-2xl shadow-xl p-8 border border-blue-100 overflow-hidden">
              {/* 背景装饰 */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-blue-50 to-white rounded-full blur-2xl opacity-70"></div>
              
              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">实时学习状态</h3>
                  <div className="px-3 py-1 bg-green-100 rounded-full flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-green-800">学习中</span>
                  </div>
                </div>

                {currentPath && (
                  <div className="space-y-6">
                    {/* 进度展示 */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-blue-100">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <div className="text-sm text-gray-600 mb-1">当前模块进度</div>
                          <div className="flex items-center gap-2">
                            <span className="text-3xl font-bold text-blue-600">
                              {currentPath.modules[0]?.progress || 0}%
                            </span>
                            <div className="flex items-center gap-1">
                              {Array.from({ length: 5 }, (_, i) => (
                                <div
                                  key={i}
                                  className={`w-1 h-4 rounded-full ${
                                    i < Math.floor((currentPath.modules[0]?.progress || 0) / 20)
                                      ? 'bg-blue-500'
                                      : 'bg-gray-200'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-600">模块名称</div>
                          <div className="text-sm font-medium text-gray-900 truncate max-w-[200px]">
                            {currentPath.modules[0]?.title || '暂无'}
                          </div>
                        </div>
                      </div>
                      <div className="relative">
                        <Progress value={currentPath.modules[0]?.progress || 0} className="h-3" />
                        <div 
                          className="absolute top-0 left-0 h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
                          style={{ width: `${currentPath.modules[0]?.progress || 0}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* 数据统计卡片 */}
                    <div className="grid grid-cols-2 md:grid-cols-2 gap-3 md:gap-4">
                      <div className="group relative bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-5 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-2xl"></div>
                        <div className="relative">
                          <div className="flex items-center justify-between mb-3">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                              <Clock className="h-6 w-6 text-white" />
                            </div>
                            <TrendingUp className="h-4 w-4 text-blue-200" />
                          </div>
                          <div className="text-3xl font-bold mb-1">45<span className="text-lg ml-1">分钟</span></div>
                          <div className="text-blue-100 text-sm">今日学习时长</div>
                          <div className="mt-2 flex items-center gap-1 text-xs text-blue-200">
                            <span>↑ 12% 较昨日</span>
                          </div>
                        </div>
                      </div>

                      <div className="group relative bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-5 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-2xl"></div>
                        <div className="relative">
                          <div className="flex items-center justify-between mb-3">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                              <Trophy className="h-6 w-6 text-white" />
                            </div>
                            <Zap className="h-4 w-4 text-green-200" />
                          </div>
                          <div className="text-3xl font-bold mb-1">3<span className="text-lg ml-1">天</span></div>
                          <div className="text-green-100 text-sm">连续学习天数</div>
                          <div className="mt-2 flex items-center gap-1 text-xs text-green-200">
                            <span>🔥 保持势头</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* AI实时建议卡片 */}
                    <div className="relative bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                      <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
                      
                      <div className="relative">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                            <Brain className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-xl font-bold mb-3">AI实时建议</h4>
                            <p className="text-white/90 leading-relaxed mb-4">
                              基于您当前的学习状态，建议今天重点关注{currentPath.modules[0]?.title.split(' ')[0] || '核心技能'}的深入理解。
                              您的学习节奏良好，可以尝试完成一个实践项目来巩固知识。
                            </p>
                            <div className="flex flex-wrap gap-2">
                              <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                                预计学习时间: 60分钟
                              </div>
                              <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                                当前难度: 中等
                              </div>
                              <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                                完成度: {currentPath.modules[0]?.progress || 0}%
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* 智能计划 */}
        <TabsContent value="smart-schedule" className="space-y-6 mt-6">
          {/* AI智能计划生成器 */}
          <div className="relative bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            
            <div className="relative">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold mb-2">🤖 AI智能学习计划生成器</h2>
                  <p className="text-blue-100 leading-relaxed mb-4">
                    告诉我您想学习的技能，AI将为您定制专属学习计划和推荐资源
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <div className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm">
                      <span className="text-blue-100">个性化定制</span>
                    </div>
                    <div className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm">
                      <span className="text-blue-100">智能资源推荐</span>
                    </div>
                    <div className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm">
                      <span className="text-blue-100">学习节奏优化</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setIsSmartPlanDialogOpen(true)}
                  className="group px-8 py-4 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all duration-300 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-3"
                >
                  <Brain className="h-6 w-6 group-hover:scale-110 transition-transform" />
                  <span className="text-lg">生成智能计划</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* 本周学习计划 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">本周学习计划</h3>
              {studySchedule && (
                <div>
                  <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-blue-600">计划学习时间</span>
                      <span className="font-bold text-blue-800">
                        {studySchedule.reduce((sum, day) => sum + day.maxStudyMinutes, 0) / 60}小时
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {studySchedule.slice(0, 7).map((daySchedule, index) => {
                      const dayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
                      return (
                      <div key={daySchedule.dayOfWeek} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm bg-blue-100 text-blue-600">
                            {daySchedule.dayOfWeek}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">
                              {dayNames[daySchedule.dayOfWeek]}
                            </div>
                            <div className="text-sm text-gray-600">
                              {daySchedule.maxStudyMinutes}分钟 · {daySchedule.preferredSlots.length}个时间段
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded text-xs font-medium">
                            学习日
                          </span>
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        </div>
                      </div>
                    );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 难度调整系统 - 从AI学习助手移动过来 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-500" />
                难度调整系统
              </h3>
              <div className="space-y-4">
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-2">当前学习难度</h4>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-purple-700">难度级别</span>
                    <span className="text-lg font-bold text-purple-900">中等</span>
                  </div>
                  <div className="w-full bg-purple-200 rounded-full h-3">
                    <div className="bg-purple-500 h-3 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">AI建议</h4>
                  <ul className="space-y-1 text-sm text-blue-700">
                    <li>• 当前难度适合您的学习水平</li>
                    <li>• 建议保持1-2周后逐步提升</li>
                    <li>• 可选择挑战更高难度项目</li>
                  </ul>
                </div>

                <div className="p-4 bg-orange-50 rounded-lg">
                  <h4 className="font-semibold text-orange-800 mb-2">调整选项</h4>
                  <div className="grid grid-cols-3 gap-2">
                    <button className="py-2 px-3 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm font-medium">
                      降低难度
                    </button>
                    <button className="py-2 px-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium">
                      保持当前
                    </button>
                    <button className="py-2 px-3 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium">
                      提升难度
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">智能监控</h4>
                  <p className="text-sm text-gray-700">
                    AI会持续监控您的学习表现，自动调整难度以保持在最佳学习区域（"最近发展区"）。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 个性化学习路径 - 从学习路径板块移过来的内容 */}
          <div className="relative bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white shadow-xl">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <h2 className="text-3xl font-bold mb-2">个性化学习路径</h2>
                <p className="text-blue-100">AI根据您的学习目标和特点定制的专属学习计划</p>
              </div>
              <button
                onClick={generateNewPath}
                disabled={generatingPath}
                className="px-6 py-3 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all duration-300 disabled:opacity-50 flex items-center shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                {generatingPath ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    <span className="font-medium">生成中...</span>
                  </>
                ) : (
                  <>
                    <RotateCcw className="h-5 w-5 mr-3" />
                    <span className="font-medium">重新生成路径</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {currentPath && (
            <div className="space-y-6">
              {/* 路径概览 */}
              <div className="relative bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-xl p-8 border border-blue-100">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full blur-3xl opacity-60"></div>
                <div className="relative">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{currentPath.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{currentPath.description}</p>
                    </div>
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl p-6 text-white shadow-lg text-center min-w-[160px]">
                      <div className="text-sm text-blue-100 mb-2">总体进度</div>
                      <div className="text-4xl font-bold">{currentPath.progress}%</div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-gray-700">学习路径进度</span>
                      <span className="text-sm font-bold text-blue-600">{currentPath.progress}%</span>
                    </div>
                    <div className="relative">
                      <Progress value={currentPath.progress} className="h-4" />
                      <div 
                        className="absolute top-0 left-0 h-4 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
                        style={{ width: `${currentPath.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center border border-blue-100 hover:shadow-lg transition-shadow">
                      <div className="text-3xl font-bold text-blue-600 mb-2">{currentPath.modules.length}</div>
                      <div className="text-sm text-gray-600">学习模块</div>
                    </div>
                    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center border border-blue-100 hover:shadow-lg transition-shadow">
                      <div className="text-3xl font-bold text-indigo-600 mb-2">{currentPath.estimatedTotalHours}h</div>
                      <div className="text-sm text-gray-600">预计时长</div>
                    </div>
                    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center border border-blue-100 hover:shadow-lg transition-shadow">
                      <div className="text-3xl font-bold text-purple-600 capitalize mb-2">{currentPath.difficulty}</div>
                      <div className="text-sm text-gray-600">当前难度</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 模块列表 */}
              <div className="space-y-4">
                {currentPath.modules.map((module, index) => (
                  <div key={module.id} className="relative group bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-blue-100">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full blur-2xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                    
                    <div className="relative p-8">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-4">
                        <div className="flex items-center gap-4">
                          <div className={`relative w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold shadow-lg ${
                            module.status === 'completed' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' :
                            module.status === 'in_progress' ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white' :
                            'bg-gradient-to-r from-gray-400 to-gray-500 text-white'
                          }`}>
                            {module.status === 'completed' ? '✓' : index + 1}
                            {module.status === 'in_progress' && (
                              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full border-2 border-white animate-pulse"></div>
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-xl font-bold text-gray-900 mb-2">{module.title}</h4>
                            <p className="text-gray-600 leading-relaxed">{module.description}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`px-4 py-2 rounded-full text-sm font-medium shadow-sm ${
                            module.difficulty === 'easy' ? 'bg-gradient-to-r from-green-100 to-green-200 text-green-700 border border-green-300' :
                            module.difficulty === 'medium' ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-700 border border-yellow-300' :
                            'bg-gradient-to-r from-red-100 to-red-200 text-red-700 border border-red-300'
                          }`}>
                            {module.difficulty === 'easy' ? '简单' : module.difficulty === 'medium' ? '中等' : '困难'}
                          </span>
                        </div>
                      </div>

                      {module.objectives.length > 0 && (
                        <div className="mb-6">
                          <div className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                            <Target className="h-4 w-4 text-blue-500" />
                            学习目标
                          </div>
                          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-blue-100">
                            <div className="grid md:grid-cols-2 gap-3">
                              {module.objectives.map((objective, objIndex) => (
                                <div key={objIndex} className="flex items-center text-sm text-gray-700 bg-blue-50 rounded-lg p-3">
                                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold mr-3 flex-shrink-0">
                                    {objIndex + 1}
                                  </div>
                                  {objective}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-6 text-sm">
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg">
                            <Clock className="h-4 w-4 text-gray-600" />
                            <span className="font-medium text-gray-700">{module.estimatedHours}小时</span>
                          </div>
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 rounded-lg">
                            <Target className="h-4 w-4 text-blue-600" />
                            <span className="font-medium text-blue-700">
                              {module.status === 'not_started' ? '未开始' : 
                               module.status === 'in_progress' ? '进行中' : '已完成'}
                            </span>
                          </div>
                        </div>
                        
                        {module.progress > 0 && (
                          <div className="flex items-center gap-4 px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                            <span className="text-sm font-medium text-gray-700">进度</span>
                            <span className="text-sm font-bold text-blue-600">{module.progress}%</span>
                            <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
                                style={{ width: `${module.progress}%` }}
                              ></div>
                            </div>
                          </div>
                        )}

                        <button className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl ${
                          module.status === 'completed' 
                            ? 'bg-gradient-to-r from-gray-400 to-gray-500 text-white cursor-not-allowed'
                            : module.status === 'in_progress'
                            ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:from-blue-600 hover:to-indigo-600'
                            : 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700'
                        }`}>
                          {module.status === 'completed' ? '✓ 已完成' : 
                           module.status === 'in_progress' ? '▶ 继续学习' : '▶ 开始学习'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </TabsContent>

        {/* 学习资源 */}
        <TabsContent value="resources" className="space-y-6 mt-6">
          {resources && (
            <div className="space-y-6">
              {/* 主要推荐资源 */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">主要推荐资源</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {resources.primaryResources.map((resource) => (
                    <div key={resource.resource.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-blue-100">
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            resource.resource.difficulty === 'beginner' ? 'bg-green-100 text-green-600' :
                            resource.resource.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-600' :
                            'bg-red-100 text-red-600'
                          }`}>
                            {resource.resource.difficulty === 'beginner' ? '初级' : resource.resource.difficulty === 'intermediate' ? '中级' : '高级'}
                          </span>
                          <div className="flex items-center gap-1">
                            {resource.resource.isFree && (
                              <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded text-xs font-medium">
                                免费
                              </span>
                            )}
                            <span className="px-2 py-1 bg-purple-100 text-purple-600 rounded text-xs font-medium">
                              {resource.relevanceScore.toFixed(0)}%匹配
                            </span>
                          </div>
                        </div>
                        <h4 className="font-bold text-gray-900 mb-2">{resource.resource.title}</h4>
                        <p className="text-sm text-gray-600 mb-3">{resource.resource.description}</p>
                        
                        {/* AI推荐理由 */}
                        <div className="bg-blue-50 rounded-lg p-2 mb-3">
                          <p className="text-xs text-blue-700">
                            <span className="font-medium">AI推荐理由：</span>
                            {resource.recommendationReason}
                          </p>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm mb-3">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span className="text-gray-600">{resource.resource.estimatedTime}分钟</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="text-gray-600">{resource.resource.rating}</span>
                          </div>
                        </div>
                        
                        {/* 匹配因素 */}
                        <div className="flex flex-wrap gap-1">
                          {resource.matchingFactors.slice(0, 2).map((factor: string, index: number) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                              {factor}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <button className="w-full py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 text-sm font-medium">
                          开始学习
                        </button>
                        <p className="text-xs text-gray-500 text-center">
                          预期收益：{resource.estimatedBenefit}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 练习资源 */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">练习与实践</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {resources.practiceResources.map((resource) => (
                    <div key={resource.resource.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 flex items-center justify-between border border-green-100">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-bold text-gray-900">{resource.resource.title}</h4>
                          <span className="px-2 py-1 bg-purple-100 text-purple-600 rounded text-xs font-medium">
                            {resource.relevanceScore.toFixed(0)}%匹配
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{resource.resource.description}</p>
                        
                        {/* AI推荐说明 */}
                        <div className="bg-green-50 rounded-lg p-2 mb-2">
                          <p className="text-xs text-green-700">
                            {resource.recommendationReason}
                          </p>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{resource.resource.estimatedTime}分钟</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Target className="h-4 w-4" />
                            <span>实践项目</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span>{resource.resource.rating}</span>
                          </div>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 ml-4">
                        开始练习
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* 补充资源 */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">补充学习材料</h3>
                <div className="grid md:grid-cols-4 gap-4">
                  {resources.supplementaryResources.map((resource) => (
                    <div key={resource.resource.id} className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-purple-100">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900 text-sm flex-1">{resource.resource.title}</h4>
                        <span className="px-2 py-1 bg-purple-100 text-purple-600 rounded text-xs font-medium ml-2">
                          {resource.relevanceScore.toFixed(0)}%
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mb-3">{resource.resource.description}</p>
                      
                      {/* AI推荐说明 */}
                      <div className="bg-purple-50 rounded p-1 mb-2">
                        <p className="text-xs text-purple-700 line-clamp-2">
                          {resource.recommendationReason}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-gray-600">
                        <div className="flex items-center gap-2">
                          <span>{resource.resource.estimatedTime}分钟</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-yellow-500 fill-current" />
                            <span>{resource.resource.rating}</span>
                          </div>
                        </div>
                        <button className="text-purple-600 hover:text-purple-800 font-medium">
                          查看 →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </TabsContent>

        {/* 学习分析 */}
        <TabsContent value="analytics" className="space-y-6 mt-6">
          <LearningAnalytics
            userProfile={userProfile}
            currentSkillCategory={currentSkillCategory}
            onAnalyze={analyzeLearningProgress}
          />
        </TabsContent>
      </Tabs>

      {/* AI智能计划对话框 */}
      <AISmartPlanDialog
        isOpen={isSmartPlanDialogOpen}
        onClose={() => setIsSmartPlanDialogOpen(false)}
        onGeneratePlan={(skillData) => {
          console.log('生成AI计划:', skillData);
          // 这里可以处理生成的计划数据
        }}
      />
    </div>
  );
}