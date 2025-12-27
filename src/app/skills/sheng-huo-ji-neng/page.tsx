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
  ChevronRight,
  X,
  CheckCircle,
  Target,
  Award,
  UserPlus,
  ShoppingCart,
  Plus,
  Minus,
  CreditCard,
  Package
} from "lucide-react";

export default function LifeSkillsPage() {
  const [activeTab, setActiveTab] = useState('tutorials');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showEcoModal, setShowEcoModal] = useState(false);
  const [showCommunityModal, setShowCommunityModal] = useState(false);
  const [showQualityModal, setShowQualityModal] = useState(false);
  const [showCartModal, setShowCartModal] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [selectedEcoTip, setSelectedEcoTip] = useState<any>(null);
  const [selectedCommunity, setSelectedCommunity] = useState<any>(null);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [cart, setCart] = useState<any[]>([]);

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

  // 精选资源数据
  const featuredResources = [
    {
      id: 1,
      title: "高品质厨具套装",
      category: "厨房用品",
      price: 299.99,
      originalPrice: 399.99,
      image: "/api/placeholder/200/200",
      description: "专业级不锈钢厨具套装，包含炒锅、汤锅、煎锅等",
      rating: 4.8,
      reviews: 256,
      inStock: true,
      discount: 25
    },
    {
      id: 2,
      title: "智能收纳整理盒套装",
      category: "收纳用品",
      price: 89.99,
      originalPrice: 129.99,
      image: "/api/placeholder/200/200",
      description: "多功能塑料收纳盒，适合各种空间整理需求",
      rating: 4.6,
      reviews: 189,
      inStock: true,
      discount: 31
    },
    {
      id: 3,
      title: "环保清洁用品套装",
      category: "清洁用品",
      price: 59.99,
      originalPrice: 79.99,
      image: "/api/placeholder/200/200",
      description: "天然环保成分，安全无刺激的清洁用品组合",
      rating: 4.7,
      reviews: 342,
      inStock: true,
      discount: 25
    },
    {
      id: 4,
      title: "园艺工具套装",
      category: "园艺用品",
      price: 159.99,
      originalPrice: 199.99,
      image: "/api/placeholder/200/200",
      description: "包含铲子、剪刀、喷壶等基础园艺工具",
      rating: 4.5,
      reviews: 128,
      inStock: true,
      discount: 20
    },
    {
      id: 5,
      title: "手工艺DIY材料包",
      category: "手工材料",
      price: 39.99,
      originalPrice: 59.99,
      image: "/api/placeholder/200/200",
      description: "包含各种手工制作所需的基础材料包",
      rating: 4.9,
      reviews: 567,
      inStock: true,
      discount: 33
    },
    {
      id: 6,
      title: "瑜伽健身套装",
      category: "运动健身",
      price: 129.99,
      originalPrice: 179.99,
      image: "/api/placeholder/200/200",
      description: "瑜伽垫、瑜伽砖、拉力带等健身用品套装",
      rating: 4.7,
      reviews: 234,
      inStock: true,
      discount: 28
    }
  ];

  const categories = ['all', '烹饪', '收纳', '健康', '园艺', '手工'];

  // 购物车管理函数
  const addToCart = (resource: any) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === resource.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === resource.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...resource, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleCheckout = () => {
    setShowCartModal(false);
    setShowCheckoutModal(true);
  };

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
          <div className="flex items-center justify-between">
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
              <button
                onClick={() => setActiveTab('resources')}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === 'resources' 
                    ? 'bg-green-500 text-white' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Package className="inline-block h-5 w-5 mr-2" />
                精选资源
              </button>
            </div>
            
            <button
              onClick={() => setShowCartModal(true)}
              className="relative p-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
            >
              <ShoppingCart className="h-6 w-6" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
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
                  
                  <button 
                    onClick={() => {
                      setSelectedEcoTip(tip);
                      setShowEcoModal(true);
                    }}
                    className="w-full mt-4 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors duration-200"
                  >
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
                  
                  <button 
                    onClick={() => {
                      setSelectedCommunity(community);
                      setShowCommunityModal(true);
                    }}
                    className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition-colors duration-200"
                  >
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
                  
                  <button 
                    onClick={() => {
                      setSelectedPlan(plan);
                      setShowQualityModal(true);
                    }}
                    className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-colors duration-200 font-medium"
                  >
                    开始提升计划
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 精选资源 */}
        {activeTab === 'resources' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">精选生活资源</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                优质生活用品，提升生活品质
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredResources.map((resource) => (
                <div key={resource.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="relative">
                    <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                      <Package className="h-12 w-12 text-gray-400" />
                    </div>
                    {resource.discount > 0 && (
                      <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                        -{resource.discount}%
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">
                      {resource.title}
                    </h3>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                      <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                        {resource.category}
                      </span>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-500 mr-1" />
                        {resource.rating} ({resource.reviews})
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {resource.description}
                    </p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="text-xl font-bold text-green-600">
                          ¥{resource.price}
                        </div>
                        {resource.originalPrice > resource.price && (
                          <div className="text-sm text-gray-500 line-through">
                            ¥{resource.originalPrice}
                          </div>
                        )}
                      </div>
                      <div className={`text-sm ${resource.inStock ? 'text-green-600' : 'text-red-600'}`}>
                        {resource.inStock ? '有货' : '缺货'}
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => addToCart(resource)}
                      disabled={!resource.inStock}
                      className={`w-full py-2 rounded-lg transition-colors duration-200 font-medium ${
                        resource.inStock 
                          ? 'bg-green-500 text-white hover:bg-green-600' 
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <Plus className="inline-block h-4 w-4 mr-1" />
                      加入购物车
                    </button>
                  </div>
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

      {/* 环保学习模态框 */}
      {showEcoModal && selectedEcoTip && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h3 className="text-lg font-bold text-gray-900">开始学习环保技巧</h3>
                <p className="text-sm text-gray-600">{selectedEcoTip.title}</p>
              </div>
              <button
                onClick={() => setShowEcoModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center space-x-3">
                {selectedEcoTip.icon}
                <div>
                  <p className="text-gray-600">{selectedEcoTip.description}</p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                    <span>难度：{selectedEcoTip.difficulty}</span>
                    <span>时间：{selectedEcoTip.timeSpent}</span>
                    <span>影响：{selectedEcoTip.impact}</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-medium text-green-900 mb-3">学习目标</h5>
                <ul className="space-y-2">
                  {selectedEcoTip.benefits.map((benefit: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-green-800 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-medium text-blue-900 mb-3">学习计划</h5>
                <div className="space-y-2 text-sm text-blue-800">
                  <div className="flex justify-between">
                    <span>第1周：</span>
                    <span>了解基础知识和重要性</span>
                  </div>
                  <div className="flex justify-between">
                    <span>第2周：</span>
                    <span>实践基本技巧和方法</span>
                  </div>
                  <div className="flex justify-between">
                    <span>第3-4周：</span>
                    <span>养成习惯并持续改进</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowEcoModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  稍后学习
                </button>
                <button
                  onClick={() => {
                    alert(`已开始学习：${selectedEcoTip.title}`);
                    setShowEcoModal(false);
                  }}
                  className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  立即开始
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 加入社区模态框 */}
      {showCommunityModal && selectedCommunity && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h3 className="text-lg font-bold text-gray-900">加入社区</h3>
                <p className="text-sm text-gray-600">{selectedCommunity.name}</p>
              </div>
              <button
                onClick={() => setShowCommunityModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                  <Users2 className="h-8 w-8 text-gray-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-gray-900">{selectedCommunity.name}</h4>
                  <p className="text-gray-600">{selectedCommunity.description}</p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                    <span>{selectedCommunity.members.toLocaleString()} 成员</span>
                    <span>{selectedCommunity.posts} 帖子</span>
                    <span className="text-green-500">{selectedCommunity.trend}</span>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-4">
                <h5 className="font-medium text-purple-900 mb-3">社区特色</h5>
                <div className="flex flex-wrap gap-2">
                  {selectedCommunity.tags.map((tag: string, index: number) => (
                    <span key={index} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h5 className="font-medium text-gray-900 mb-2">最新动态</h5>
                <p className="text-gray-700 text-sm">{selectedCommunity.recentPost}</p>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-medium text-blue-900 mb-2">加入须知</h5>
                <ul className="space-y-1 text-sm text-blue-800">
                  <li>• 保持友善和尊重的态度</li>
                  <li>• 积极参与讨论和分享</li>
                  <li>• 遵守社区规则和指南</li>
                  <li>• 互相学习和共同成长</li>
                </ul>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowCommunityModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  再考虑一下
                </button>
                <button
                  onClick={() => {
                    alert(`已成功加入社区：${selectedCommunity.name}`);
                    setShowCommunityModal(false);
                  }}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>立即加入</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 提升计划模态框 */}
      {showQualityModal && selectedPlan && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h3 className="text-lg font-bold text-gray-900">开始提升计划</h3>
                <p className="text-sm text-gray-600">{selectedPlan.title}</p>
              </div>
              <button
                onClick={() => setShowQualityModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-3 gap-4 bg-gray-50 rounded-lg p-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-500">{selectedPlan.duration}</div>
                  <div className="text-sm text-gray-600">持续时间</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-green-500">{selectedPlan.difficulty}</div>
                  <div className="text-sm text-gray-600">难度等级</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-500">{selectedPlan.participants}</div>
                  <div className="text-sm text-gray-600">参与人数</div>
                </div>
              </div>

              <div>
                <p className="text-gray-700">{selectedPlan.description}</p>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-medium text-blue-900 mb-3">计划步骤</h5>
                <div className="space-y-2">
                  {selectedPlan.steps.map((step: string, index: number) => (
                    <div key={index} className="flex items-center text-sm text-blue-800">
                      <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs mr-3">
                        {index + 1}
                      </span>
                      {step}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-medium text-green-900 mb-2">预期效果</h5>
                <p className="text-green-800">{selectedPlan.expectedResult}</p>
              </div>

              <div className="bg-yellow-50 rounded-lg p-4">
                <h5 className="font-medium text-yellow-900 mb-2">成功指标</h5>
                <ul className="space-y-1 text-sm text-yellow-800">
                  <li>• 每日完成计划任务</li>
                  <li>• 记录学习心得</li>
                  <li>• 定期回顾和调整</li>
                  <li>• 与其他成员分享经验</li>
                </ul>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowQualityModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  保存计划
                </button>
                <button
                  onClick={() => {
                    alert(`已开始提升计划：${selectedPlan.title}`);
                    setShowQualityModal(false);
                  }}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  <Target className="h-4 w-4" />
                  <span>立即开始</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 购物车模态框 */}
      {showCartModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h3 className="text-lg font-bold text-gray-900">购物车</h3>
                <p className="text-sm text-gray-600">共 {getTotalItems()} 件商品</p>
              </div>
              <button
                onClick={() => setShowCartModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">购物车为空</p>
                  <p className="text-gray-400 text-sm mt-2">快去精选资源看看吧！</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                            <Package className="h-8 w-8 text-gray-500" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{item.title}</h4>
                            <p className="text-sm text-gray-500">{item.category}</p>
                            <p className="text-green-600 font-medium">¥{item.price}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="w-12 text-center font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                          
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">¥{(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                          
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700 transition-colors"
                          >
                            <X className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-semibold text-gray-900">总计：</span>
                      <span className="text-2xl font-bold text-green-600">¥{getTotalPrice()}</span>
                    </div>
                    
                    <div className="flex space-x-3">
                      <button
                        onClick={() => setShowCartModal(false)}
                        className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                      >
                        继续购物
                      </button>
                      <button
                        onClick={handleCheckout}
                        className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
                      >
                        <CreditCard className="h-5 w-5" />
                        <span>立即结算</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 结算模态框 */}
      {showCheckoutModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h3 className="text-lg font-bold text-gray-900">订单确认</h3>
                <p className="text-sm text-gray-600">请确认您的订单信息</p>
              </div>
              <button
                onClick={() => setShowCheckoutModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* 订单商品列表 */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">商品清单</h4>
                <div className="space-y-2">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-100">
                      <div>
                        <p className="font-medium text-gray-900">{item.title}</p>
                        <p className="text-sm text-gray-500">{item.category} x {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-gray-900">¥{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 收货信息 */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">收货信息</h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="收货人姓名"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <input
                    type="tel"
                    placeholder="手机号码"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <textarea
                    placeholder="详细地址"
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              {/* 支付方式 */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">支付方式</h4>
                <div className="space-y-2">
                  <label className="flex items-center space-x-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="payment" className="text-green-500" defaultChecked />
                    <span>微信支付</span>
                  </label>
                  <label className="flex items-center space-x-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="payment" className="text-green-500" />
                    <span>支付宝</span>
                  </label>
                  <label className="flex items-center space-x-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="payment" className="text-green-500" />
                    <span>银行卡</span>
                  </label>
                </div>
              </div>

              {/* 订单总计 */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">商品总计</span>
                    <span className="font-medium">¥{getTotalPrice()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">运费</span>
                    <span className="font-medium">¥0.00</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold">
                    <span>应付总额</span>
                    <span className="text-green-600">¥{getTotalPrice()}</span>
                  </div>
                </div>
              </div>

              {/* 提交按钮 */}
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowCheckoutModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  返回修改
                </button>
                <button
                  onClick={() => {
                    alert('订单提交成功！我们会尽快为您发货。');
                    setCart([]);
                    setShowCheckoutModal(false);
                  }}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
                >
                  <CreditCard className="h-5 w-5" />
                  <span>确认支付</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}