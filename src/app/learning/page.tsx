"use client";

import { useState } from "react";
import { Target, BookOpen, Lightbulb, Clock, Award, ChevronRight, Star, TrendingUp } from "lucide-react";
import { Progress } from "@radix-ui/react-progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@radix-ui/react-tabs";

// 模拟AI导师数据
const aiTutor = {
  name: "AI导师小李",
  avatar: "/api/placeholder/40/40",
  specialty: "全栈开发",
  experience: "5年+",
  rating: 4.8,
  students: 1234
};

// 模拟推荐学习路径
const learningPaths = [
  {
    id: 1,
    title: "前端开发完整路径",
    description: "从HTML基础到React高级应用的完整学习路线",
    difficulty: "初级",
    duration: "6个月",
    modules: 12,
    progress: 35,
    estimatedHours: 300,
    skills: ["HTML", "CSS", "JavaScript", "React", "Vue"],
    image: "/api/placeholder/300/200"
  },
  {
    id: 2,
    title: "数据结构与算法",
    description: "掌握核心算法思想，提升编程能力",
    difficulty: "中级",
    duration: "4个月",
    modules: 8,
    progress: 60,
    estimatedHours: 200,
    skills: ["数组", "链表", "树", "图", "动态规划"],
    image: "/api/placeholder/300/200"
  }
];

// 模拟当前学习计划
const currentLearning = {
  path: "前端开发完整路径",
  currentModule: "React Hooks深入",
  nextModule: "状态管理",
  progress: 65,
  timeSpent: 195,
  totalTime: 300,
  nextMilestone: "完成React项目",
  milestoneProgress: 80
};

// 模拟AI反馈
const aiFeedback = {
  recentWork: {
    score: 85,
    strengths: ["代码结构清晰", "组件设计合理", "性能优化意识"],
    improvements: ["错误处理可以更完善", "可以增加单元测试"],
    suggestions: ["学习TypeScript", "了解服务端渲染"]
  },
  learningAdvice: {
    currentFocus: "建议深入学习React Hooks",
    nextStep: "完成Todo应用项目",
    resources: ["React官方文档", "Hooks最佳实践", "实战项目案例"]
  }
};

// 模拟每日练习
const dailyExercises = [
  {
    id: 1,
    title: "JavaScript数组方法练习",
    type: "编程",
    difficulty: "简单",
    estimatedTime: "30分钟",
    completed: false
  },
  {
    id: 2,
    title: "React组件设计模式",
    type: "编程",
    difficulty: "中等",
    estimatedTime: "45分钟",
    completed: true
  },
  {
    id: 3,
    title: "CSS Grid布局练习",
    type: "设计",
    difficulty: "简单",
    estimatedTime: "25分钟",
    completed: false
  }
];

export default function Learning() {
  const [activeTab, setActiveTab] = useState("tutor");

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">智能学习中心</h1>
        <p className="text-gray-600">
          AI驱动的个性化学习体验，根据你的水平和目标定制学习路径
        </p>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-white rounded-lg shadow-md p-1">
          <TabsTrigger 
            value="tutor" 
            className="data-[state=active]:bg-orange-500 data-[state=active]:text-white rounded-md transition-colors"
          >
            AI导师
          </TabsTrigger>
          <TabsTrigger 
            value="paths" 
            className="data-[state=active]:bg-orange-500 data-[state=active]:text-white rounded-md transition-colors"
          >
            学习路径
          </TabsTrigger>
          <TabsTrigger 
            value="exercises" 
            className="data-[state=active]:bg-orange-500 data-[state=active]:text-white rounded-md transition-colors"
          >
            每日练习
          </TabsTrigger>
          <TabsTrigger 
            value="progress" 
            className="data-[state=active]:bg-orange-500 data-[state=active]:text-white rounded-md transition-colors"
          >
            当前进度
          </TabsTrigger>
        </TabsList>

        {/* AI导师 */}
        <TabsContent value="tutor" className="space-y-6 mt-6">
          {/* AI Tutor Card */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-4 mb-6">
              <img src={aiTutor.avatar} alt={aiTutor.name} className="w-16 h-16 rounded-full border-4 border-orange-500" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{aiTutor.name}</h2>
                <p className="text-gray-600">{aiTutor.specialty} · {aiTutor.experience}经验</p>
                <div className="flex items-center space-x-4 mt-2">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm text-gray-600">{aiTutor.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <BookOpen className="h-4 w-4 text-blue-500" />
                    <span className="text-sm text-gray-600">{aiTutor.students}学员</span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Feedback */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-3 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  最近作品评估
                </h3>
                <div className="text-center mb-3">
                  <div className="text-3xl font-bold text-green-600">{aiFeedback.recentWork.score}</div>
                  <div className="text-sm text-green-600">综合评分</div>
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="text-sm font-medium text-green-700 mb-1">亮点</div>
                    <div className="space-y-1">
                      {aiFeedback.recentWork.strengths.map((strength, index) => (
                        <div key={index} className="text-xs text-green-600">• {strength}</div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-blue-700 mb-1">改进建议</div>
                    <div className="space-y-1">
                      {aiFeedback.recentWork.improvements.map((improvement, index) => (
                        <div key={index} className="text-xs text-blue-600">• {improvement}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-3 flex items-center">
                  <Lightbulb className="h-5 w-5 mr-2" />
                  学习建议
                </h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-1">当前重点</div>
                    <div className="text-sm text-gray-600">{aiFeedback.learningAdvice.currentFocus}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-1">下一步</div>
                    <div className="text-sm text-gray-600">{aiFeedback.learningAdvice.nextStep}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-1">推荐资源</div>
                    <div className="space-y-1">
                      {aiFeedback.learningAdvice.resources.map((resource, index) => (
                        <div key={index} className="text-xs text-gray-600">• {resource}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* 学习路径 */}
        <TabsContent value="paths" className="space-y-6 mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {learningPaths.map(path => (
              <div key={path.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img 
                  src={path.image} 
                  alt={path.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{path.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      path.difficulty === "初级" ? "bg-green-100 text-green-600" :
                      path.difficulty === "中级" ? "bg-yellow-100 text-yellow-600" :
                      "bg-red-100 text-red-600"
                    }`}>
                      {path.difficulty}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 line-clamp-2">{path.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span>{path.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <BookOpen className="h-4 w-4" />
                      <span>{path.modules}个模块</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600">学习进度</span>
                      <span className="text-orange-600 font-medium">{path.progress}%</span>
                    </div>
                    <Progress value={path.progress} className="h-2" />
                  </div>

                  <div className="mb-4">
                    <div className="text-sm text-gray-600 mb-2">涉及技能：</div>
                    <div className="flex flex-wrap gap-1">
                      {path.skills.map((skill, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="w-full py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium">
                    {path.progress > 0 ? "继续学习" : "开始学习"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* 每日练习 */}
        <TabsContent value="exercises" className="space-y-6 mt-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">今日练习任务</h2>
              <div className="text-sm text-gray-600">
                已完成 {dailyExercises.filter(ex => ex.completed).length}/{dailyExercises.length}
              </div>
            </div>

            <div className="space-y-4">
              {dailyExercises.map(exercise => (
                <div key={exercise.id} className={`p-4 rounded-lg border-2 ${
                  exercise.completed 
                    ? "bg-green-50 border-green-200" 
                    : "bg-white border-gray-200 hover:border-orange-300"
                } transition-colors`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-5 h-5 rounded-full border-2 ${
                        exercise.completed 
                          ? "bg-green-500 border-green-500" 
                          : "border-gray-300"
                      }`}>
                        {exercise.completed && (
                          <svg className="w-full h-full text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{exercise.title}</h4>
                        <div className="flex items-center space-x-3 mt-1 text-sm text-gray-600">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            exercise.difficulty === "简单" ? "bg-green-100 text-green-600" :
                            exercise.difficulty === "中等" ? "bg-yellow-100 text-yellow-600" :
                            "bg-red-100 text-red-600"
                          }`}>
                            {exercise.difficulty}
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{exercise.estimatedTime}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <button className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      exercise.completed
                        ? "bg-gray-100 text-gray-600 cursor-not-allowed"
                        : "bg-orange-500 text-white hover:bg-orange-600"
                    }`}>
                      {exercise.completed ? "已完成" : "开始练习"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* 当前进度 */}
        <TabsContent value="progress" className="space-y-6 mt-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">当前学习进度</h2>
            
            {/* Path Overview */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">{currentLearning.path}</h3>
              <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center space-x-1">
                  <BookOpen className="h-4 w-4" />
                  <span>当前模块：{currentLearning.currentModule}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <ChevronRight className="h-4 w-4" />
                  <span>下一模块：{currentLearning.nextModule}</span>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">总体进度</span>
                  <span className="text-orange-600 font-medium">{currentLearning.progress}%</span>
                </div>
                <Progress value={currentLearning.progress} className="h-3" />
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-orange-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-orange-600">已用时间</div>
                      <div className="text-2xl font-bold text-orange-600">{currentLearning.timeSpent}h</div>
                    </div>
                    <Clock className="h-8 w-8 text-orange-300" />
                  </div>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-blue-600">预计总时长</div>
                      <div className="text-2xl font-bold text-blue-600">{currentLearning.totalTime}h</div>
                    </div>
                    <Target className="h-8 w-8 text-blue-300" />
                  </div>
                </div>
              </div>
            </div>

            {/* Next Milestone */}
            <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border border-purple-200">
              <h3 className="font-semibold text-purple-900 mb-2 flex items-center">
                <Award className="h-5 w-5 mr-2" />
                下一个里程碑
              </h3>
              <p className="text-purple-800 mb-3">{currentLearning.nextMilestone}</p>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-purple-700">里程碑进度</span>
                  <span className="text-sm font-medium text-purple-900">{currentLearning.milestoneProgress}%</span>
                </div>
                <div className="w-full bg-purple-200 rounded-full h-2">
                  <div 
                    className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${currentLearning.milestoneProgress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}