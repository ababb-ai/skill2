"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, 
  Play, 
  CheckCircle, 
  Circle, 
  Lock,
  BookOpen,
  Clock,
  Users,
  Award,
  Download,
  MessageCircle,
  Target,
  TrendingUp,
  Star,
  Calendar
} from "lucide-react";

interface Module {
  id: string;
  title: string;
  description: string;
  duration: string;
  lessons: number;
  difficulty: '初级' | '中级' | '高级';
  completed: boolean;
  locked: boolean;
  progress: number;
  trending?: boolean;
}

interface LearningPath {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: '初级' | '中级' | '高级';
  skills: string[];
  enrolledUsers: number;
  completionRate: number;
  modules: Module[];
  instructor: {
    name: string;
    avatar: string;
    title: string;
    students: number;
    rating: number;
  };
  prerequisites: string[];
  learningOutcomes: string[];
}

const mockLearningPaths: Record<string, LearningPath> = {
  '1': {
    id: '1',
    title: '水彩画基础入门',
    description: '从基础技法到完整作品创作，掌握水彩画的核心技能',
    duration: '3个月',
    difficulty: '初级',
    skills: ['水彩基础', '色彩理论', '构图技巧', '湿画法', '干画法'],
    enrolledUsers: 1234,
    completionRate: 82,
    instructor: {
      name: '艺术导师小林',
      avatar: '🎨',
      title: '资深水彩画讲师',
      students: 5678,
      rating: 4.9
    },
    prerequisites: ['基础绘画兴趣', '简单的色彩认知'],
    learningOutcomes: [
      '掌握水彩画的基本材料和工具使用',
      '熟练运用湿画法和干画法',
      '理解色彩理论和配色原理',
      '能够独立完成水彩画作品',
      '培养艺术审美和创作能力'
    ],
    modules: [
      {
        id: '1',
        title: '水彩画材料与工具',
        description: '认识水彩画的基本材料，学习工具的选择和使用方法',
        duration: '2周',
        lessons: 8,
        difficulty: '初级',
        completed: true,
        locked: false,
        progress: 100
      },
      {
        id: '2',
        title: '色彩理论基础',
        description: '学习色彩的基本原理，掌握配色技巧',
        duration: '3周',
        lessons: 12,
        difficulty: '初级',
        completed: true,
        locked: false,
        progress: 100
      },
      {
        id: '3',
        title: '水彩画基本技法',
        description: '学习湿画法、干画法等基本水彩技法',
        duration: '4周',
        lessons: 16,
        difficulty: '初级',
        completed: false,
        locked: false,
        progress: 65
      },
      {
        id: '4',
        title: '构图与透视',
        description: '学习绘画构图原理和透视技巧',
        duration: '3周',
        lessons: 10,
        difficulty: '中级',
        completed: false,
        locked: false,
        progress: 0
      },
      {
        id: '5',
        title: '风景画创作',
        description: '运用所学技法创作风景水彩画',
        duration: '4周',
        lessons: 14,
        difficulty: '中级',
        completed: false,
        locked: true,
        progress: 0
      }
    ]
  },
  '2': {
    id: '2',
    title: 'UI设计师养成',
    description: '系统学习UI设计，从基础到专业，成为UI设计专家',
    duration: '6个月',
    difficulty: '中级',
    skills: ['设计基础', '色彩搭配', '排版设计', '用户体验', '软件技能'],
    enrolledUsers: 987,
    completionRate: 75,
    instructor: {
      name: '设计导师张老师',
      avatar: '💻',
      title: '资深UI/UX设计师',
      students: 3456,
      rating: 4.8
    },
    prerequisites: ['基本的电脑操作能力', '审美基础', '学习能力'],
    learningOutcomes: [
      '掌握UI设计的基本原理和规范',
      '熟练使用设计软件（Figma/Sketch等）',
      '理解用户体验设计理念',
      '能够独立完成APP界面设计',
      '具备作品集制作能力'
    ],
    modules: [
      {
        id: '1',
        title: 'UI设计基础',
        description: '了解UI设计的基本概念和发展历程',
        duration: '3周',
        lessons: 10,
        difficulty: '初级',
        completed: false,
        locked: false,
        progress: 30
      },
      {
        id: '2',
        title: '设计软件入门',
        description: '学习Figma等设计软件的基本操作',
        duration: '4周',
        lessons: 15,
        difficulty: '初级',
        completed: false,
        locked: false,
        progress: 0
      }
    ]
  }
};

export default function ArtLearningPage() {
  const params = useParams();
  const router = useRouter();
  const [learningPath, setLearningPath] = useState<LearningPath | null>(null);
  const [currentModule, setCurrentModule] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const pathId = params.pathId as string;
    const path = mockLearningPaths[pathId];
    
    if (path) {
      setLearningPath(path);
      // 找到第一个未锁定的模块
      const firstUnlocked = path.modules.find(m => !m.locked);
      if (firstUnlocked) {
        setCurrentModule(firstUnlocked.id);
      }
    }
    
    setLoading(false);
  }, [params.pathId]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case '初级': return 'bg-green-100 text-green-800';
      case '中级': return 'bg-yellow-100 text-yellow-800';
      case '高级': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleModuleClick = (moduleId: string) => {
    const module = learningPath?.modules.find(m => m.id === moduleId);
    if (module && !module.locked) {
      setCurrentModule(moduleId);
    }
  };

  const handleStartLesson = (moduleId: string) => {
    console.log('开始课程:', moduleId);
    // 这里可以添加跳转到课程详情的逻辑
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-600">加载学习路径中...</p>
        </div>
      </div>
    );
  }

  if (!learningPath) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">学习路径未找到</h2>
          <p className="text-gray-600 mb-4">请检查链接是否正确</p>
          <Link 
            href="/skills/yi-zhu-she-ji"
            className="inline-flex items-center px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            返回艺术设计
          </Link>
        </div>
      </div>
    );
  }

  const currentModuleData = learningPath.modules.find(m => m.id === currentModule);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link 
                href="/skills/yi-zhu-she-ji"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </Link>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{learningPath.title}</h1>
                <p className="text-sm text-gray-600">{learningPath.description}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(learningPath.difficulty)}`}>
                {learningPath.difficulty}
              </span>
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="h-4 w-4 mr-1" />
                {learningPath.duration}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* 左侧 - 模块列表 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">课程模块</h2>
              
              <div className="space-y-2">
                {learningPath.modules.map((module, index) => (
                  <div
                    key={module.id}
                    onClick={() => handleModuleClick(module.id)}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${
                      currentModule === module.id
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    } ${module.locked ? 'opacity-60 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="mt-1">
                        {module.completed ? (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        ) : module.locked ? (
                          <Lock className="h-5 w-5 text-gray-400" />
                        ) : (
                          <Circle className="h-5 w-5 text-gray-400" />
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-medium text-gray-900 truncate">
                            {index + 1}. {module.title}
                          </h3>
                          {module.trending && (
                            <TrendingUp className="h-4 w-4 text-red-500" />
                          )}
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                          {module.description}
                        </p>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>{module.lessons} 节课</span>
                          <span>{module.duration}</span>
                        </div>
                        
                        {module.progress > 0 && !module.completed && (
                          <div className="mt-2">
                            <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                              <span>进度</span>
                              <span>{module.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-1.5">
                              <div 
                                className="bg-purple-500 h-1.5 rounded-full transition-all"
                                style={{ width: `${module.progress}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 右侧 - 当前模块详情 */}
          <div className="lg:col-span-2 space-y-6">
            {currentModuleData && (
              <>
                {/* 模块概览 */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {currentModuleData.title}
                    </h2>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(currentModuleData.difficulty)}`}>
                      {currentModuleData.difficulty}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-6">{currentModuleData.description}</p>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <BookOpen className="h-6 w-6 text-purple-500 mx-auto mb-2" />
                      <div className="font-semibold text-gray-900">{currentModuleData.lessons}</div>
                      <div className="text-sm text-gray-600">课程数量</div>
                    </div>
                    
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Clock className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                      <div className="font-semibold text-gray-900">{currentModuleData.duration}</div>
                      <div className="text-sm text-gray-600">学习时长</div>
                    </div>
                    
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Target className="h-6 w-6 text-green-500 mx-auto mb-2" />
                      <div className="font-semibold text-gray-900">{currentModuleData.progress}%</div>
                      <div className="text-sm text-gray-600">完成进度</div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleStartLesson(currentModuleData.id)}
                    className="w-full py-3 bg-purple-500 text-white font-medium rounded-lg hover:bg-purple-600 transition-colors flex items-center justify-center"
                  >
                    <Play className="h-5 w-5 mr-2" />
                    {currentModuleData.progress > 0 ? '继续学习' : '开始学习'}
                  </button>
                </div>

                {/* 课程内容预览 */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">课程内容</h3>
                  
                  <div className="space-y-3">
                    {Array.from({ length: Math.min(5, currentModuleData.lessons) }, (_, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                            i < Math.floor(currentModuleData.lessons * currentModuleData.progress / 100)
                              ? 'bg-green-100 text-green-600'
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            {i < Math.floor(currentModuleData.lessons * currentModuleData.progress / 100) ? (
                              <CheckCircle className="h-4 w-4" />
                            ) : (
                              i + 1
                            )}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">
                              第 {i + 1} 课 - 课程主题示例
                            </h4>
                            <p className="text-sm text-gray-600">
                              {i === 0 ? '基础概念与理论' : 
                               i === 1 ? '实践技巧演示' :
                               i === 2 ? '案例分析' :
                               i === 3 ? '练习与作业' : '总结与展望'}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500">15-20分钟</span>
                          <Play className="h-4 w-4 text-purple-500" />
                        </div>
                      </div>
                    ))}
                    
                    {currentModuleData.lessons > 5 && (
                      <div className="text-center py-4">
                        <button className="text-purple-500 hover:text-purple-600 font-medium">
                          查看全部 {currentModuleData.lessons} 节课程 →
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* 讲师信息 */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">讲师介绍</h3>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center text-2xl">
                      {learningPath.instructor.avatar}
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{learningPath.instructor.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{learningPath.instructor.title}</p>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          {learningPath.instructor.students.toLocaleString()} 学生
                        </div>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 mr-1 text-yellow-500 fill-current" />
                          {learningPath.instructor.rating} 评分
                        </div>
                      </div>
                    </div>
                    
                    <button className="px-4 py-2 border border-purple-500 text-purple-500 rounded-lg hover:bg-purple-50 transition-colors">
                      <MessageCircle className="h-4 w-4 mr-2 inline" />
                      联系讲师
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}