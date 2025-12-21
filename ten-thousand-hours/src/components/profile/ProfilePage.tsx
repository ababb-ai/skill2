"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Mail, Calendar, Target, Clock, Edit, Plus, LogIn, Trophy, BarChart3, Users, Sparkles, Award, TrendingUp, Star, BookOpen, Zap, Brain, ChevronRight, Activity, Flame, ShoppingCart, Package } from "lucide-react";
import { Progress } from "@radix-ui/react-progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@radix-ui/react-tabs";
import EditProfileModal from "./EditProfileModal";

// 模拟扩展数据
const getExtendedUserData = (user: any) => ({
  ...user,
  bio: "🎯 热爱编程和绘画的全栈学习者 | 💡 正在探索JavaScript和水彩画的无限可能 | 🌟 目标：10000小时精通之路 | 🚀 让每一天都成为进步的阶梯",
  skills: [
    { name: "JavaScript", level: 75, hours: 1200, trend: "+15%", category: "编程", nextMilestone: 1500 },
    { name: "React", level: 60, hours: 800, trend: "+22%", category: "编程", nextMilestone: 1000 },
    { name: "TypeScript", level: 45, hours: 600, trend: "+8%", category: "编程", nextMilestone: 800 },
    { name: "水彩画", level: 35, hours: 450, trend: "+12%", category: "艺术", nextMilestone: 500 }
  ],
  achievements: [
    { id: 1, name: "编程新手", description: "完成第一个编程项目", date: "2024-02-01", icon: "🎯", rarity: "common", points: 10 },
    { id: 2, name: "连续学习者", description: "保持连续学习30天", date: "2024-02-08", icon: "🔥", rarity: "rare", points: 50 },
    { id: 3, name: "作品分享者", description: "分享10个学习作品", date: "2024-03-15", icon: "🎨", rarity: "common", points: 20 },
    { id: 4, name: "技能突破", description: "单个技能学习超过1000小时", date: "2024-03-20", icon: "⚡", rarity: "epic", points: 100 }
  ],
  recentActivities: [
    { type: "work", title: "React项目完成 - 个人博客系统", time: "2小时前", skill: "React", hoursSpent: 3 },
    { type: "study", title: "JavaScript异步编程学习", time: "5小时前", skill: "JavaScript", hoursSpent: 2 },
    { type: "achievement", title: "获得'技能突破'徽章", time: "1天前", skill: "JavaScript", hoursSpent: 0 },
    { type: "social", title: "评论了小明的水彩画作品", time: "2天前", skill: "水彩画", hoursSpent: 0 }
  ],
  aiInsights: {
    learningPattern: "📊 分析显示你在晚间8-10点学习效率最高",
    recommendation: "🎯 建议增加React实战项目练习，当前理论偏多",
    skillGap: "💡 TypeScript类型系统需要重点加强",
    motivation: "🌟 你的学习速度超越了85%的学习者！"
  }
});

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [mounted, setMounted] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { user, logout } = useAuth();
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  if (!user || !mounted) return null;
  
  const userData = getExtendedUserData(user);

  return (
    <div className="space-y-8">
      {/* Profile Header with AI Enhancement */}
      <div className="bg-gradient-to-r from-orange-50 via-white to-blue-50 rounded-2xl shadow-xl p-8 border border-orange-100 relative overflow-hidden">
        {/* AI Insights Banner */}
        <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-full text-xs font-medium flex items-center space-x-1 shadow-lg">
          <Brain className="h-3 w-3" />
          <span>AI分析中</span>
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
        </div>
        
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-center space-x-6">
            <div className="relative">
              <div className="w-28 h-28 rounded-full bg-gradient-to-r from-orange-500 to-blue-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg ring-4 ring-white">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              {/* 学习等级 */}
              <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                Lv.12
              </div>
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-2 bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">
                {user.username}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-4">
                <div className="flex items-center space-x-2 bg-white px-3 py-1 rounded-full shadow-sm">
                  <Mail className="h-4 w-4 text-orange-500" />
                  <span className="text-sm">{user.email}</span>
                </div>
                <div className="flex items-center space-x-2 bg-white px-3 py-1 rounded-full shadow-sm">
                  <Calendar className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">加入于 {user.joinedDate}</span>
                </div>
                <div className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-3 py-1 rounded-full shadow-sm">
                  <Flame className="h-4 w-4" />
                  <span className="text-sm font-medium">连续30天</span>
                </div>
              </div>
              <p className="text-gray-700 max-w-2xl leading-relaxed bg-white/50 p-3 rounded-lg backdrop-blur-sm">
                {userData.bio}
              </p>
              
              {/* AI Motivation Quote */}
              <div className="mt-3 p-3 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg border border-purple-200">
                <p className="text-sm text-purple-800 font-medium flex items-center">
                  <Sparkles className="h-4 w-4 mr-2 text-purple-600" />
                  {userData.aiInsights.motivation}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button 
              onClick={() => setIsEditModalOpen(true)}
              className="group flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all transform hover:scale-105 shadow-lg relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
              <Edit className="h-4 w-4 relative z-10" />
              <span className="font-medium relative z-10">编辑资料</span>
              <Sparkles className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all absolute -right-2 group-hover:right-2" />
            </button>
            <button 
              onClick={logout}
              className="group flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all transform hover:scale-105 shadow-lg relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
              <LogIn className="h-4 w-4 rotate-180 relative z-10" />
              <span className="font-medium relative z-10">退出登录</span>
            </button>
          </div>
        </div>

        {/* Enhanced Stats */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mt-8 pt-8 border-t border-orange-200">
          <div className="group cursor-pointer">
            <div className="text-center p-4 rounded-xl bg-white/70 backdrop-blur-sm border border-orange-100 hover:bg-orange-50 transition-all group-hover:shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-orange-600/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="text-3xl font-bold text-orange-500 group-hover:scale-110 transition-transform relative flex items-center justify-center">
                <TrendingUp className="h-5 w-5 mr-1 opacity-0 group-hover:opacity-100 transition-all" />
                {user.totalHours}
              </div>
              <div className="text-sm text-gray-600 mt-1 relative">总学习时长</div>
            </div>
          </div>
          <div className="group cursor-pointer">
            <div className="text-center p-4 rounded-xl bg-white/70 backdrop-blur-sm border border-blue-100 hover:bg-blue-50 transition-all group-hover:shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="text-3xl font-bold text-blue-500 group-hover:scale-110 transition-transform relative flex items-center justify-center">
                <Award className="h-5 w-5 mr-1 opacity-0 group-hover:opacity-100 transition-all" />
                42
              </div>
              <div className="text-sm text-gray-600 mt-1 relative">完成作品</div>
            </div>
          </div>
          <div className="group cursor-pointer">
            <div className="text-center p-4 rounded-xl bg-white/70 backdrop-blur-sm border border-green-100 hover:bg-green-50 transition-all group-hover:shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-green-600/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="text-3xl font-bold text-green-500 group-hover:scale-110 transition-transform relative flex items-center justify-center">
                <Trophy className="h-5 w-5 mr-1 opacity-0 group-hover:opacity-100 transition-all" />
                {userData.achievements.length}
              </div>
              <div className="text-sm text-gray-600 mt-1 relative">获得徽章</div>
            </div>
          </div>
          <div className="group cursor-pointer">
            <div className="text-center p-4 rounded-xl bg-white/70 backdrop-blur-sm border border-purple-100 hover:bg-purple-50 transition-all group-hover:shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="text-3xl font-bold text-purple-500 group-hover:scale-110 transition-transform relative flex items-center justify-center">
                <Flame className="h-5 w-5 mr-1 opacity-0 group-hover:opacity-100 transition-all" />
                30
              </div>
              <div className="text-sm text-gray-600 mt-1 relative">连续天数</div>
            </div>
          </div>
          <div className="group cursor-pointer">
            <div className="text-center p-4 rounded-xl bg-white/70 backdrop-blur-sm border border-yellow-100 hover:bg-yellow-50 transition-all group-hover:shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="text-3xl font-bold text-yellow-500 group-hover:scale-110 transition-transform relative flex items-center justify-center">
                <Star className="h-5 w-5 mr-1 opacity-0 group-hover:opacity-100 transition-all" />
                1.2k
              </div>
              <div className="text-sm text-gray-600 mt-1 relative">获得积分</div>
            </div>
          </div>
          <div className="group cursor-pointer" onClick={() => window.location.href = '/orders'}>
            <div className="text-center p-4 rounded-xl bg-white/70 backdrop-blur-sm border border-indigo-100 hover:bg-indigo-50 transition-all group-hover:shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="text-3xl font-bold text-indigo-500 group-hover:scale-110 transition-transform relative flex items-center justify-center">
                <ShoppingCart className="h-5 w-5 mr-1 opacity-0 group-hover:opacity-100 transition-all" />
                8
              </div>
              <div className="text-sm text-gray-600 mt-1 relative">我的订单</div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Tabs */}
      <div className="bg-white rounded-2xl shadow-xl p-2 border border-gray-100">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-gray-50 rounded-xl p-1">
            <TabsTrigger 
              value="overview" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 font-medium text-gray-700 hover:text-orange-600"
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              总览
            </TabsTrigger>
            <TabsTrigger 
              value="skills" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 font-medium text-gray-700 hover:text-orange-600"
            >
              <Target className="h-4 w-4 mr-2" />
              技能档案
            </TabsTrigger>
            <TabsTrigger 
              value="learning" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 font-medium text-gray-700 hover:text-orange-600"
            >
              <Clock className="h-4 w-4 mr-2" />
              学习计划
            </TabsTrigger>
            <TabsTrigger 
              value="ai-insights" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 font-medium text-gray-700 hover:text-purple-600"
            >
              <Brain className="h-4 w-4 mr-2" />
              AI洞察
            </TabsTrigger>
            <TabsTrigger 
              value="achievements" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 font-medium text-gray-700 hover:text-orange-600"
            >
              <Trophy className="h-4 w-4 mr-2" />
              成就徽章
            </TabsTrigger>
            <TabsTrigger 
              value="orders" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 font-medium text-gray-700 hover:text-indigo-600"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              我的订单
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6 mt-6">
            {/* Recent Activities with Enhanced Details */}
            <div className="bg-gradient-to-r from-orange-50 to-white rounded-2xl shadow-lg p-6 border border-orange-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Activity className="h-6 w-6 mr-3 text-orange-500" />
                最近活动
              </h2>
              <div className="space-y-3">
                {userData.recentActivities.map((activity: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-all group cursor-pointer">
                    <div className="flex items-center space-x-4">
                      <div className={`w-3 h-3 rounded-full ${
                        activity.type === 'work' ? 'bg-blue-500' :
                        activity.type === 'study' ? 'bg-green-500' : 
                        activity.type === 'achievement' ? 'bg-orange-500' : 'bg-purple-500'
                      } animate-pulse`} />
                      <div className="flex-1">
                        <span className="text-gray-900 font-medium group-hover:text-orange-600 transition-colors">{activity.title}</span>
                        <div className="flex items-center space-x-3 mt-1">
                          <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">{activity.skill}</span>
                          {activity.hoursSpent > 0 && (
                            <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full font-medium">
                              ⏱️ {activity.hoursSpent}小时
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-full">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Progress with Enhanced Visualization */}
            <div className="bg-gradient-to-r from-blue-50 to-white rounded-2xl shadow-lg p-6 border border-blue-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <BarChart3 className="h-6 w-6 mr-3 text-blue-500" />
                本周学习进度
              </h2>
              <div className="grid grid-cols-7 gap-2 mb-4">
                {['一', '二', '三', '四', '五', '六', '日'].map((day, index) => {
                  const hours = [3, 2, 4, 1, 3, 0, 0][index]; // 模拟每日学习时长
                  const intensity = hours > 3 ? 'high' : hours > 0 ? 'medium' : 'none';
                  return (
                    <div key={day} className="text-center group cursor-pointer">
                      <div className="text-sm font-medium text-gray-600 mb-2 group-hover:text-blue-600 transition-colors">{day}</div>
                      <div className={`h-24 rounded-xl transition-all hover:scale-105 relative overflow-hidden ${
                        intensity === 'high' ? 'bg-gradient-to-t from-blue-600 to-blue-400 shadow-md' :
                        intensity === 'medium' ? 'bg-gradient-to-t from-blue-400 to-blue-200' :
                        'bg-gray-100'
                      }`}>
                        {hours > 0 && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-white text-xs font-bold">{hours}h</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center justify-between bg-blue-50 p-4 rounded-xl">
                <div className="flex items-center space-x-4 text-sm text-gray-700">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-gradient-to-t from-blue-600 to-blue-400 rounded"></div>
                    <span>高强度(&gt;3h)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-gradient-to-t from-blue-400 to-blue-200 rounded"></div>
                    <span>中强度(1-3h)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-gray-100 rounded"></div>
                    <span>未学习</span>
                  </div>
                </div>
                <div className="text-sm font-medium text-blue-700">
                  总计：13小时
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="orders" className="space-y-6 mt-6">
            {/* 我的订单页面 */}
            <div className="bg-gradient-to-r from-indigo-50 to-white rounded-2xl shadow-lg p-6 border border-indigo-100">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <ShoppingCart className="h-6 w-6 mr-3 text-indigo-500" />
                  我的订单
                </h2>
                <div className="flex items-center space-x-2 bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                  <Package className="h-3 w-3" />
                  <span>共8个订单</span>
                </div>
              </div>
              
              <div className="space-y-4">
                {/* 订单项 */}
                <div className="bg-white p-6 rounded-xl border border-indigo-200 hover:shadow-lg transition-all group">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center">
                          <Package className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-gray-900 group-hover:text-indigo-600 transition-colors">高级React课程套餐</h3>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">已完成</span>
                            <span className="text-xs text-gray-500">订单号：#2024011501</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">购买时间：</span>
                            <span className="text-gray-900 font-medium">2024-01-15 14:30</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">支付方式：</span>
                            <span className="text-gray-900 font-medium">支付宝</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">课程数量：</span>
                            <span className="text-gray-900 font-medium">5个课程</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">支付金额：</span>
                            <span className="text-indigo-600 font-bold text-lg">¥299</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium">
                          查看详情
                        </button>
                        <button className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors text-sm font-medium">
                          下载发票
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-indigo-200 hover:shadow-lg transition-all group">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                          <Package className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-gray-900 group-hover:text-indigo-600 transition-colors">水彩画基础套装</h3>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">配送中</span>
                            <span className="text-xs text-gray-500">订单号：#2024011203</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">购买时间：</span>
                            <span className="text-gray-900 font-medium">2024-01-12 10:15</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">配送方式：</span>
                            <span className="text-gray-900 font-medium">顺丰快递</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">物流单号：</span>
                            <span className="text-gray-900 font-medium">SF1234567890</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">支付金额：</span>
                            <span className="text-indigo-600 font-bold text-lg">¥158</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                          查看物流
                        </button>
                        <button className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors text-sm font-medium">
                          联系客服
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-indigo-200 hover:shadow-lg transition-all group opacity-75">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                          <Package className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-gray-900 group-hover:text-indigo-600 transition-colors">JavaScript进阶课程</h3>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full font-medium">待支付</span>
                            <span className="text-xs text-gray-500">订单号：#2024011805</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">下单时间：</span>
                            <span className="text-gray-900 font-medium">2024-01-18 16:45</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">有效期：</span>
                            <span className="text-red-600 font-medium">剩余 23:45:30</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">课程时长：</span>
                            <span className="text-gray-900 font-medium">12小时</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">订单金额：</span>
                            <span className="text-indigo-600 font-bold text-lg">¥199</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
                          立即支付
                        </button>
                        <button className="px-4 py-2 border border-gray-400 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                          取消订单
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 订单统计 */}
              <div className="mt-8 grid md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-white rounded-xl border border-indigo-200">
                  <div className="text-2xl font-bold text-indigo-600 mb-1">3</div>
                  <div className="text-sm text-gray-600">已完成</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl border border-blue-200">
                  <div className="text-2xl font-bold text-blue-600 mb-1">2</div>
                  <div className="text-sm text-gray-600">配送中</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl border border-orange-200">
                  <div className="text-2xl font-bold text-orange-600 mb-1">2</div>
                  <div className="text-sm text-gray-600">待支付</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl border border-gray-200">
                  <div className="text-2xl font-bold text-gray-600 mb-1">1</div>
                  <div className="text-sm text-gray-600">已取消</div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="skills" className="space-y-6 mt-6">
            {/* Enhanced Skills List */}
            <div className="bg-gradient-to-r from-orange-50 to-white rounded-2xl shadow-lg p-6 border border-orange-100">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <Target className="h-6 w-6 mr-3 text-orange-500" />
                  技能档案
                </h2>
                <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all transform hover:scale-105 shadow-md">
                  <Plus className="h-4 w-4" />
                  <span className="font-medium">添加技能</span>
                </button>
              </div>
              
              <div className="space-y-6">
                {userData.skills.map((skill: any, index: number) => (
                  <div key={index} className="group">
                    <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-all group-hover:border-orange-300">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Target className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-3 mb-1">
                              <h3 className="font-bold text-lg text-gray-900 group-hover:text-orange-600 transition-colors">{skill.name}</h3>
                              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-medium">
                                {skill.category}
                              </span>
                              <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full font-medium flex items-center">
                                <TrendingUp className="h-3 w-3 mr-1" />
                                {skill.trend}
                              </span>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <div className="flex items-center space-x-1 bg-orange-50 px-2 py-1 rounded-full">
                                <Clock className="h-3 w-3 text-orange-500" />
                                <span>{skill.hours}小时</span>
                              </div>
                              <div className="flex items-center space-x-1 bg-blue-50 px-2 py-1 rounded-full">
                                <Zap className="h-3 w-3 text-blue-500" />
                                <span>下个里程碑: {skill.nextMilestone}h</span>
                              </div>
                              <span className="font-semibold text-orange-600 bg-orange-50 px-2 py-1 rounded-full">{skill.level}% 熟练度</span>
                            </div>
                          </div>
                        </div>
                        <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-gray-400 hover:text-orange-600">
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </div>
                      <div className="relative">
                        <Progress value={skill.level} className="h-3" />
                        <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full opacity-20 blur-sm" style={{width: `${skill.level}%`}}></div>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                        <span>已完成 {skill.hours} / {skill.nextMilestone} 小时</span>
                        <span>还需 {skill.nextMilestone - skill.hours} 小时达到下个里程碑</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="ai-insights" className="space-y-6 mt-6">
            {/* AI Learning Analysis */}
            <div className="bg-gradient-to-r from-purple-50 to-white rounded-2xl shadow-lg p-6 border border-purple-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <Brain className="h-6 w-6 mr-3 text-purple-500" />
                  AI学习分析
                </h2>
                <div className="flex items-center space-x-2 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                  <span>实时分析中</span>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* Learning Pattern */}
                <div className="bg-white p-6 rounded-xl border border-purple-200 hover:shadow-lg transition-all">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                      <Activity className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">学习模式分析</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-4">{userData.aiInsights.learningPattern}</p>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex items-center space-x-2 mb-2">
                      <BookOpen className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800">最佳学习时段</span>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">20:00 - 22:00</div>
                    <div className="text-xs text-blue-600 mt-1">效率提升 35%</div>
                  </div>
                </div>

                {/* AI Recommendation */}
                <div className="bg-white p-6 rounded-xl border border-purple-200 hover:shadow-lg transition-all">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                      <Star className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">智能推荐</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-4">{userData.aiInsights.recommendation}</p>
                  <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                    <div className="flex items-center space-x-2 mb-2">
                      <Target className="h-4 w-4 text-orange-600" />
                      <span className="text-sm font-medium text-orange-800">推荐学习资源</span>
                    </div>
                    <ul className="space-y-1 text-sm text-orange-700">
                      <li>• React Hooks 实战项目</li>
                      <li>• TypeScript 高级类型系统</li>
                      <li>• 性能优化最佳实践</li>
                    </ul>
                  </div>
                </div>

                {/* Skill Gap Analysis */}
                <div className="bg-white p-6 rounded-xl border border-purple-200 hover:shadow-lg transition-all">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center">
                      <Zap className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">技能差距分析</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-4">{userData.aiInsights.skillGap}</p>
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-green-800">优先级提升方向</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-green-700">TypeScript</span>
                        <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full">高优先级</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-green-700">算法与数据结构</span>
                        <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded-full">中优先级</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Learning Efficiency */}
                <div className="bg-white p-6 rounded-xl border border-purple-200 hover:shadow-lg transition-all">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                      <Flame className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">学习效率</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">当前效率评分</span>
                      <span className="text-2xl font-bold text-orange-600">8.5/10</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">学习专注度</span>
                        <span className="font-medium text-gray-900">92%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full" style={{width: '92%'}}></div>
                      </div>
                    </div>
                    <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                      <p className="text-sm text-yellow-800">
                        💡 您的学习效率超过了85%的学习者，保持当前的学习节奏！
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Personalized Learning Path */}
            <div className="bg-gradient-to-r from-blue-50 to-white rounded-2xl shadow-lg p-6 border border-blue-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <BookOpen className="h-6 w-6 mr-3 text-blue-500" />
                AI定制学习路径
              </h2>
              
              <div className="space-y-4">
                <div className="bg-white p-6 rounded-xl border-l-4 border-blue-500 shadow-md hover:shadow-lg transition-all group">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        第一阶段：React高级特性 (当前阶段)
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">重点掌握Hooks、性能优化、状态管理等高级概念</p>
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <div className="text-2xl font-bold text-blue-600">15天</div>
                          <div className="text-xs text-gray-600">预计时长</div>
                        </div>
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">60%</div>
                          <div className="text-xs text-gray-600">已完成</div>
                        </div>
                        <div className="text-center p-3 bg-orange-50 rounded-lg">
                          <div className="text-2xl font-bold text-orange-600">4个</div>
                          <div className="text-xs text-gray-600">实践项目</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                          继续学习
                        </button>
                        <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium">
                          查看详情
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border-l-4 border-gray-300 shadow-md opacity-75 group">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-700 mb-2 group-hover:text-gray-900 transition-colors">
                        第二阶段：TypeScript进阶
                      </h3>
                      <p className="text-gray-500 mb-4 leading-relaxed">深入学习泛型、装饰器、高级类型系统</p>
                      <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                        <p className="text-sm text-gray-600">
                          📅 预计开始时间：完成第一阶段后
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="learning" className="space-y-6 mt-6">
            {/* Enhanced Learning Plans */}
            <div className="bg-gradient-to-r from-purple-50 to-white rounded-2xl shadow-lg p-6 border border-purple-100">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <Clock className="h-6 w-6 mr-3 text-purple-500" />
                  学习计划
                </h2>
                <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl hover:from-purple-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-md">
                  <Plus className="h-4 w-4" />
                  <span className="font-medium">新建计划</span>
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="bg-white p-6 rounded-xl border-l-4 border-orange-500 shadow-md hover:shadow-lg transition-all group">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-bold text-lg text-gray-900 group-hover:text-orange-600 transition-colors">React高级特性学习</h3>
                        <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-medium flex items-center">
                          <Brain className="h-3 w-3 mr-1" />
                          AI推荐
                        </span>
                      </div>
                      <p className="text-gray-600 mb-4 leading-relaxed">掌握Hooks、Context、性能优化等高级概念，提升React开发能力</p>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                            进行中 - 60%
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-gray-500">
                            <Calendar className="h-3 w-3" />
                            <span>截止：2024-02-15</span>
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-blue-600">
                            <Clock className="h-3 w-3" />
                            <span>已投入 45小时</span>
                          </div>
                        </div>
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full" style={{width: '60%'}}></div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">📚 15个学习资源</span>
                        <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full">✅ 8个已完成</span>
                        <span className="text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded-full">🎯 7个进行中</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-xl border-l-4 border-blue-500 shadow-md hover:shadow-lg transition-all group">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">TypeScript进阶</h3>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">个人计划</span>
                      </div>
                      <p className="text-gray-600 mb-4 leading-relaxed">深入学习泛型、装饰器、高级类型系统，成为TypeScript专家</p>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                            进行中 - 30%
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-gray-500">
                            <Calendar className="h-3 w-3" />
                            <span>截止：2024-03-01</span>
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-blue-600">
                            <Clock className="h-3 w-3" />
                            <span>已投入 25小时</span>
                          </div>
                        </div>
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full" style={{width: '30%'}}></div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">📚 12个学习资源</span>
                        <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full">✅ 4个已完成</span>
                        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">🎯 8个进行中</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border-l-4 border-green-500 shadow-md hover:shadow-lg transition-all group opacity-75">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-bold text-lg text-gray-900 group-hover:text-green-600 transition-colors">算法与数据结构</h3>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">计划中</span>
                      </div>
                      <p className="text-gray-600 mb-4 leading-relaxed">系统学习常见算法和数据结构，提升编程思维</p>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                            计划中 - 0%
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-gray-500">
                            <Calendar className="h-3 w-3" />
                            <span>开始：2024-03-15</span>
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-gray-400">
                            <Clock className="h-3 w-3" />
                            <span>预计 60小时</span>
                          </div>
                        </div>
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full" style={{width: '0%'}}></div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded-full">📚 20个学习资源</span>
                        <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded-full">🎯 待开始</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Learning Statistics */}
            <div className="bg-gradient-to-r from-blue-50 to-white rounded-2xl shadow-lg p-6 border border-blue-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <BarChart3 className="h-6 w-6 mr-3 text-blue-500" />
                学习统计
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-white rounded-xl border border-blue-200">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">156</div>
                  <div className="text-sm text-gray-600">本月学习小时</div>
                  <div className="text-xs text-green-600 mt-2">↑ 12% 较上月</div>
                </div>
                
                <div className="text-center p-6 bg-white rounded-xl border border-green-200">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-green-600 mb-2">23</div>
                  <div className="text-sm text-gray-600">完成学习目标</div>
                  <div className="text-xs text-green-600 mt-2">↑ 8% 较上月</div>
                </div>
                
                <div className="text-center p-6 bg-white rounded-xl border border-orange-200">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Flame className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-orange-600 mb-2">30</div>
                  <div className="text-sm text-gray-600">连续学习天数</div>
                  <div className="text-xs text-orange-600 mt-2">🔥 个人最佳</div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6 mt-6">
            {/* Enhanced Achievements Grid */}
            <div className="bg-gradient-to-r from-yellow-50 to-white rounded-2xl shadow-lg p-6 border border-yellow-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
                <Trophy className="h-6 w-6 mr-3 text-yellow-500" />
                成就徽章
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {userData.achievements.map((achievement: any) => {
                  const rarityColors: {[key: string]: string} = {
                    common: 'border-gray-300 hover:border-gray-400',
                    rare: 'border-blue-300 hover:border-blue-400',
                    epic: 'border-purple-300 hover:border-purple-400',
                    legendary: 'border-yellow-400 hover:border-yellow-500'
                  };
                  const rarityBg: {[key: string]: string} = {
                    common: 'from-gray-50 to-white',
                    rare: 'from-blue-50 to-white',
                    epic: 'from-purple-50 to-white',
                    legendary: 'from-yellow-50 to-orange-50'
                  };
                  
                  return (
                    <div key={achievement.id} className="group">
                      <div className={`text-center p-6 bg-gradient-to-br ${rarityBg[achievement.rarity]} rounded-2xl border-2 ${rarityColors[achievement.rarity]} hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1 relative overflow-hidden`}>
                        {achievement.rarity === 'legendary' && (
                          <div className="absolute top-0 right-0 bg-gradient-to-l from-yellow-400 to-orange-400 text-white text-xs px-2 py-1 rounded-bl-lg">
                            传说
                          </div>
                        )}
                        {achievement.rarity === 'epic' && (
                          <div className="absolute top-0 right-0 bg-gradient-to-l from-purple-400 to-purple-500 text-white text-xs px-2 py-1 rounded-bl-lg">
                            史诗
                          </div>
                        )}
                        <div className="text-5xl mb-3 group-hover:scale-125 transition-transform duration-300">{achievement.icon}</div>
                        <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors">{achievement.name}</h3>
                        <p className="text-sm text-gray-600 mb-4 leading-relaxed">{achievement.description}</p>
                        <div className="text-xs text-gray-500 flex items-center justify-center space-x-1 bg-yellow-50 px-3 py-2 rounded-full mb-3">
                          <Calendar className="h-3 w-3 text-yellow-600" />
                          <span className="text-yellow-700 font-medium">{achievement.date}</span>
                        </div>
                        <div className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-medium">
                          +{achievement.points} 积分
                        </div>
                      </div>
                    </div>
                  );
                })}
                
                {/* 空白徽章位置 */}
                <div className="group opacity-50">
                  <div className="text-center p-6 bg-white rounded-2xl border-2 border-dashed border-gray-300 hover:border-gray-400 transition-all duration-300">
                    <div className="text-5xl mb-3 text-gray-300">🔒</div>
                    <h3 className="font-bold text-lg text-gray-400 mb-2">未解锁</h3>
                    <p className="text-sm text-gray-400 mb-4">继续努力解锁更多成就</p>
                    <div className="text-xs text-gray-400 flex items-center justify-center space-x-1 bg-gray-50 px-3 py-2 rounded-full">
                      <Trophy className="h-3 w-3" />
                      <span>待解锁</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 成就统计 */}
              <div className="mt-8 grid md:grid-cols-2 gap-6">
                <div className="p-6 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl border border-yellow-200">
                  <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center">
                    <Star className="h-5 w-5 mr-2 text-yellow-600" />
                    成就统计
                  </h3>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-yellow-600">{userData.achievements.length}</div>
                      <div className="text-sm text-gray-700">已获得</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-400">15</div>
                      <div className="text-sm text-gray-600">待解锁</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-orange-600">21%</div>
                      <div className="text-sm text-gray-700">完成度</div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl border border-purple-200">
                  <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center">
                    <Award className="h-5 w-5 mr-2 text-purple-600" />
                    稀有度分布
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">普通</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div className="bg-gray-400 h-2 rounded-full" style={{width: '60%'}}></div>
                        </div>
                        <span className="text-xs text-gray-600">2</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">稀有</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-400 h-2 rounded-full" style={{width: '25%'}}></div>
                        </div>
                        <span className="text-xs text-gray-600">1</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">史诗</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-400 h-2 rounded-full" style={{width: '15%'}}></div>
                        </div>
                        <span className="text-xs text-gray-600">1</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* 编辑资料弹窗 */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        user={user}
      />
    </div>
  );
}