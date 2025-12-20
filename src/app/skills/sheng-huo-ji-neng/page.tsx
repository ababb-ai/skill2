"use client";

import { useState } from "react";
import { 
  Home, 
  Heart, 
  Camera,
  ChefHat,
  Search,
  Users,
  Clock,
  Play,
  Video,
  Leaf,
  Users2,
  Star,
  TrendingUp,
  BookOpen,
  Calendar,
  MessageCircle,
  ThumbsUp,
  Share2,
  Filter,
  ChevronRight
} from "lucide-react";

export default function LifeSkillsPage() {
  const [activeTab, setActiveTab] = useState('tutorials');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // 实用技巧视频教程数据
  const videoTutorials = [
    {
      id: 1,
      title: "快速烹饪技巧：15分钟搞定家常菜",
      thumbnail: "/api/placeholder/320/180",
      duration: "15:32",
      views: "12.5K",
      category: "烹饪",
      author: "美食达人小王",
      rating: 4.8,
      tags: ["快速", "家常菜", "新手友好"]
    },
    {
      id: 2,
      title: "家居收纳整理的10个妙招",
      thumbnail: "/api/placeholder/320/180",
      duration: "8:45",
      views: "8.3K",
      category: "收纳",
      author: "收纳专家Lisa",
      rating: 4.9,
      tags: ["收纳", "整理", "空间利用"]
    },
    {
      id: 3,
      title: "家庭急救知识必备技能",
      thumbnail: "/api/placeholder/320/180",
      duration: "12:18",
      views: "15.7K",
      category: "健康",
      author: "医护小助手",
      rating: 4.7,
      tags: ["急救", "健康", "安全"]
    }
  ];

  // 资源节约和环保建议数据
  const ecoTips = [
    {
      id: 1,
      title: "垃圾分类：从零开始的家庭实践指南",
      icon: <Leaf className="h-8 w-8 text-green-500" />,
      difficulty: "简单",
      timeSpent: "每日5分钟",
      impact: "高",
      description: "学习正确的垃圾分类方法，为环保贡献力量",
      benefits: ["减少环境污染", "提高资源利用率", "培养环保意识"]
    },
    {
      id: 2,
      title: "家庭节水节电的实用技巧",
      icon: <TrendingUp className="h-8 w-8 text-blue-500" />,
      difficulty: "简单",
      timeSpent: "一次学习，长期受益",
      impact: "中高",
      description: "掌握日常生活中的节能减排方法",
      benefits: ["节省开支", "减少碳排放", "可持续发展"]
    },
    {
      id: 3,
      title: "旧物改造：创意DIY环保手工",
      icon: <Heart className="h-8 w-8 text-pink-500" />,
      difficulty: "中等",
      timeSpent: "项目制学习",
      impact: "中",
      description: "将废品变成宝贝，发挥创意的同时环保",
      benefits: ["减少浪费", "培养创造力", "实用美观"]
    }
  ];

  // 兴趣爱好社区数据
  const communities = [
    {
      id: 1,
      name: "烘焙爱好者",
      members: 2341,
      posts: 892,
      avatar: "/api/placeholder/60/60",
      description: "分享烘焙技巧、配方和作品",
      tags: ["烘焙", "甜点", "创意"],
      recentPost: "新手必学：基础戚风蛋糕制作",
      trend: "+128"
    },
    {
      id: 2,
      name: "园艺生活",
      members: 1876,
      posts: 654,
      avatar: "/api/placeholder/60/60",
      description: "植物养护、花园设计交流",
      tags: ["园艺", "植物", "绿化"],
      recentPost: "阳台种菜完全指南",
      trend: "+95"
    },
    {
      id: 3,
      name: "手工艺达人",
      members: 1543,
      posts: 421,
      avatar: "/api/placeholder/60/60",
      description: "手工制作、创意分享",
      tags: ["手工", "DIY", "创意"],
      recentPost: "旧衣物改造教程分享",
      trend: "+67"
    }
  ];

  // 生活品质提升方案数据
  const qualityPlans = [
    {
      id: 1,
      title: "晨间习惯养成计划",
      duration: "21天",
      difficulty: "初级",
      category: "习惯养成",
      description: "建立高效的晨间routine，开启美好一天",
      steps: ["6:30 起床", "6:45 冥想/运动", "7:00 营养早餐", "7:30 计划当天"],
      expectedResult: "精力充沛，效率提升",
      participants: 892
    },
    {
      id: 2,
      title: "极简主义生活改造",
      duration: "30天",
      difficulty: "中级",
      category: "生活方式",
      description: "通过断舍离，打造简约而有品质的生活",
      steps: ["物品整理", "空间优化", "消费观念调整", "心态培养"],
      expectedResult: "生活轻松，内心宁静",
      participants: 657
    },
    {
      id: 3,
      title: "人际关系提升计划",
      duration: "28天",
      difficulty: "中级",
      category: "社交技能",
      description: "改善与家人、朋友、同事的关系质量",
      steps: ["沟通技巧", "情商提升", "关系维护", "边界设定"],
      expectedResult: "关系和谐，幸福感提升",
      participants: 543
    }
  ];

  const categories = ['all', '烹饪', '收纳', '健康', '园艺', '手工'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 to-blue-400/10" />
        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
              <Home className="h-4 w-4" />
              <span>生活技能探索</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                提升生活品质
                <br />
                <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">
                  美好生活方式
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                实用技巧、环保建议、兴趣社区、品质方案，打造理想生活
              </p>
            </div>

            <div className="flex justify-center">
              <div className="relative w-full max-w-2xl">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索生活技能、教程或社区..."
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex space-x-1 py-4">
            <button
              onClick={() => setActiveTab('tutorials')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'tutorials' 
                  ? 'bg-green-500 text-white' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Video className="inline-block h-5 w-5 mr-2" />
              实用技巧教程
            </button>
            <button
              onClick={() => setActiveTab('eco')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'eco' 
                  ? 'bg-green-500 text-white' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Leaf className="inline-block h-5 w-5 mr-2" />
              环保建议
            </button>
            <button
              onClick={() => setActiveTab('community')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'community' 
                  ? 'bg-green-500 text-white' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Users2 className="inline-block h-5 w-5 mr-2" />
              兴趣社区
            </button>
            <button
              onClick={() => setActiveTab('quality')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'quality' 
                  ? 'bg-green-500 text-white' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Star className="inline-block h-5 w-5 mr-2" />
              品质提升
            </button>
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <div className="container mx-auto px-4 py-12">
        {/* 实用技巧视频教程 */}
        {activeTab === 'tutorials' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-gray-900">实用技巧视频教程</h2>
              <div className="flex items-center space-x-4">
                <select 
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat === 'all' ? '全部分类' : cat}
                    </option>
                  ))}
                </select>
                <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Filter className="h-4 w-4 mr-2" />
                  筛选
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videoTutorials.map((video) => (
                <div key={video.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="relative">
                    <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                      <Video className="h-12 w-12 text-gray-400" />
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
                      {video.duration}
                    </div>
                    <button className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity duration-200">
                      <Play className="h-12 w-12 text-white" />
                    </button>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">
                      {video.title}
                    </h3>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                      <span>{video.author}</span>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-500 mr-1" />
                        {video.rating}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                      <span>{video.views} 观看</span>
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                        {video.category}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {video.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 资源节约和环保建议 */}
        {activeTab === 'eco' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">资源节约和环保建议</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                学习环保技巧，为地球贡献一份力量
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ecoTips.map((tip) => (
                <div key={tip.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center mb-4">
                    {tip.icon}
                    <div className="ml-3">
                      <h3 className="font-semibold text-lg text-gray-900">{tip.title}</h3>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs mr-2">
                          {tip.difficulty}
                        </span>
                        <span>{tip.timeSpent}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{tip.description}</p>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">环保影响</span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                        {tip.impact}
                      </span>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">主要益处：</h4>
                      <ul className="space-y-1">
                        {tip.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-center text-sm text-gray-600">
                            <ChevronRight className="h-3 w-3 text-green-500 mr-1" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <button className="w-full mt-4 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors duration-200">
                    开始学习
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 兴趣爱好社区 */}
        {activeTab === 'community' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">兴趣爱好社区</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                加入志同道合的社区，分享你的热爱
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {communities.map((community) => (
                <div key={community.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                        <Users2 className="h-6 w-6 text-gray-500" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900">{community.name}</h3>
                        <div className="flex items-center text-sm text-gray-500">
                          <Users className="h-3 w-3 mr-1" />
                          {community.members.toLocaleString()} 成员
                        </div>
                      </div>
                    </div>
                    <span className="text-green-500 text-sm font-medium">
                      {community.trend}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{community.description}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {community.tags.map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-3 mb-4">
                    <div className="flex items-center text-sm text-gray-600 mb-1">
                      <MessageCircle className="h-3 w-3 mr-1" />
                      最新动态
                    </div>
                    <p className="text-sm text-gray-800 font-medium line-clamp-2">
                      {community.recentPost}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{community.posts} 帖子</span>
                    <span>活跃度较高</span>
                  </div>
                  
                  <button className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition-colors duration-200">
                    加入社区
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 生活品质提升方案 */}
        {activeTab === 'quality' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">生活品质提升方案</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                系统化的改进计划，让生活更美好
              </p>
            </div>

            <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6">
              {qualityPlans.map((plan) => (
                <div key={plan.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-xl text-gray-900">{plan.title}</h3>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                      {plan.category}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-500">{plan.duration}</div>
                      <div className="text-sm text-gray-500">持续时间</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-500">{plan.difficulty}</div>
                      <div className="text-sm text-gray-500">难度等级</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-500">{plan.participants}</div>
                      <div className="text-sm text-gray-500">参与人数</div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  
                  <div className="bg-blue-50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-blue-900 mb-2">计划步骤：</h4>
                    <ul className="space-y-2">
                      {plan.steps.map((step, index) => (
                        <li key={index} className="flex items-center text-sm text-blue-800">
                          <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs mr-2">
                            {index + 1}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-3 mb-4">
                    <h4 className="font-medium text-green-900 mb-1">预期效果：</h4>
                    <p className="text-sm text-green-800">{plan.expectedResult}</p>
                  </div>
                  
                  <button className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-colors duration-200 font-medium">
                    开始提升计划
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-500 to-blue-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              开始你的美好生活旅程
            </h2>
            <p className="text-xl text-white/90">
              加入我们，学习实用技能，结识志同道合的朋友，一起提升生活品质
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center px-8 py-4 bg-white text-green-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg">
                <BookOpen className="mr-2 h-5 w-5" />
                立即开始学习
              </button>
              <button className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-200">
                <Users2 className="mr-2 h-5 w-5" />
                加入社区
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}