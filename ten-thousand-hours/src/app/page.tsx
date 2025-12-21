"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  ArrowRight, 
  Target, 
  Users, 
  TrendingUp, 
  Award, 
  Clock,
  Star,
  BookOpen,
  Flame,
  Trophy,
  Play,
  CheckCircle,
  Sparkles,
  Zap,
  X
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import LoginForm from "@/components/auth/LoginForm";
import RegisterForm from "@/components/auth/RegisterForm";
import SkillsCarousel from "@/components/SkillsCarousel";

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  // 调试：查看用户状态
  useEffect(() => {
    console.log('Home组件中的用户状态:', user);
  }, [user]);

  // 模拟数据
  const features = [
    {
      icon: Target,
      title: "个人成长空间",
      description: "技能档案、学习计划、进度追踪，全方位记录你的成长历程",
      color: "text-orange-500",
      bgColor: "bg-orange-50"
    },
    {
      icon: Users,
      title: "社区互动",
      description: "点赞评论、师徒配对、小组挑战，与志同道合的伙伴一起进步",
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    },
    {
      icon: TrendingUp,
      title: "数据可视化",
      description: "学习时长、技能提升曲线、里程碑，直观展示你的进步轨迹",
      color: "text-green-500",
      bgColor: "bg-green-50"
    },
    {
      icon: Award,
      title: "AI智能导师",
      description: "个性化反馈、技能评估、学习路径推荐，AI助你高效成长",
      color: "text-purple-500",
      bgColor: "bg-purple-50"
    },
    {
      icon: Clock,
      title: "成就系统",
      description: "数字徽章、里程碑奖励，见证每一个进步瞬间",
      color: "text-red-500",
      bgColor: "bg-red-50"
    },
    {
      icon: BookOpen,
      title: "多技能支持",
      description: "绘画、编程、乐器等，支持各种技能的学习和练习",
      color: "text-indigo-500",
      bgColor: "bg-indigo-50"
    }
  ];

  const stats = [
    { value: "10,000+", label: "活跃用户", color: "text-orange-500" },
    { value: "50+", label: "技能类型", color: "text-blue-500" },
    { value: "100,000+", label: "学习时长", color: "text-green-500" },
    { value: "1,000+", label: "完成挑战", color: "text-purple-500" }
  ];

  const testimonials = [
    {
      name: "小明",
      skill: "JavaScript开发者",
      content: "通过AI导师的指导，我的编程技能在3个月内提升了60%！",
      rating: 5,
      avatar: "/api/placeholder/40/40"
    },
    {
      name: "小红",
      skill: "水彩画艺术家",
      content: "社区的鼓励和反馈让我坚持了下来，现在已经完成了100幅作品！",
      rating: 5,
      avatar: "/api/placeholder/40/40"
    },
    {
      name: "小李",
      skill: "钢琴学习者",
      content: "个性化学习路径让我找到了最适合自己的练习方式，进步神速！",
      rating: 5,
      avatar: "/api/placeholder/40/40"
    }
  ];

  const trendingSkills = [
    { name: "React", users: 2341, growth: "+12%" },
    { name: "水彩画", users: 1876, growth: "+8%" },
    { name: "JavaScript", users: 3212, growth: "+15%" },
    { name: "钢琴", users: 1234, growth: "+5%" },
    { name: "UI设计", users: 1567, growth: "+10%" },
    { name: "Python", users: 2890, growth: "+18%" }
  ];

  const skillCategories = [
    {
      name: "编程开发",
      icon: "💻",
      color: "from-blue-500 to-blue-600",
      skills: ["前端开发", "后端开发", "移动开发", "Python", "JavaScript", "React", "DevOps"],
      totalUsers: 15420,
      description: "从前端到后端，全栈开发技能"
    },
    {
      name: "艺术设计",
      icon: "🎨",
      color: "from-purple-500 to-purple-600",
      skills: ["水彩画", "油画", "素描", "UI设计", "平面设计", "3D建模", "插画"],
      totalUsers: 8930,
      description: "传统绘画到数字艺术设计"
    },
    {
      name: "音乐乐器",
      icon: "🎵",
      color: "from-green-500 to-green-600",
      skills: ["钢琴", "吉他", "小提琴", "架子鼓", "古筝", "萨克斯", "声乐"],
      totalUsers: 6780,
      description: "古典到现代音乐技能"
    },
    {
      name: "写作创作",
      icon: "✍️",
      color: "from-orange-500 to-orange-600",
      skills: ["小说创作", "诗歌", "剧本写作", "技术写作", "文案策划", "翻译"],
      totalUsers: 4560,
      description: "文学创作到商业文案"
    },
    {
      name: "运动健身",
      icon: "🏃",
      color: "from-red-500 to-red-600",
      skills: ["瑜伽", "健身", "跑步", "游泳", "篮球", "足球", "武术"],
      totalUsers: 7230,
      description: "体能训练到专业运动"
    },
    {
      name: "语言学习",
      icon: "🗣️",
      color: "from-indigo-500 to-indigo-600",
      skills: ["英语", "日语", "法语", "德语", "西班牙语", "韩语", "俄语"],
      totalUsers: 9870,
      description: "外语学习到口译翻译"
    },
    {
      name: "商业技能",
      icon: "💼",
      color: "from-yellow-500 to-yellow-600",
      skills: ["市场营销", "项目管理", "数据分析", "金融投资", "创业", "演讲", "谈判"],
      totalUsers: 11230,
      description: "职场技能到商业管理"
    },
    {
      name: "生活技能",
      icon: "🏠",
      color: "from-pink-500 to-pink-600",
      skills: ["烹饪", "摄影", "园艺", "手工制作", "插花", "茶艺", "收纳整理"],
      totalUsers: 5670,
      description: "日常生活到兴趣爱好"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const openLoginModal = () => {
    setShowLoginModal(true);
    setShowRegisterModal(false);
  };

  const openRegisterModal = () => {
    setShowRegisterModal(true);
    setShowLoginModal(false);
  };

  const closeModals = () => {
    setShowLoginModal(false);
    setShowRegisterModal(false);
  };

  const handleSkillCategoryClick = (categoryName: string) => {
    // 中文到拼音的映射表
    const nameToUrlMap: Record<string, string> = {
      '编程开发': 'bian-cheng-kai-fa',
      '艺术设计': 'yi-zhu-she-ji', 
      '音乐乐器': 'yin-yue-le-qi',
      '写作创作': 'xie-zuo-chuang-zao',
      '运动健身': 'yun-dong-jian-shen',
      '语言学习': 'yu-yan-xue-xi',
      '商业技能': 'shang-ye-ji-neng',
      '生活技能': 'sheng-huo-ji-neng'
    };
    
    // 使用映射表获取URL格式
    const urlFormat = nameToUrlMap[categoryName] || categoryName.toLowerCase().replace(/\s+/g, '-');
    router.push(`/skills/${urlFormat}`);
  };

  const handleTrendingSkillClick = (skillName: string) => {
    // 直接使用技能名称，因为它们已经是英文或拼音友好格式
    const formattedName = skillName.toLowerCase().replace(/\s+/g, '-');
    router.push(`/skills/${formattedName}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517021897933-0e0319cfbc28?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80')] bg-cover bg-center bg-no-repeat" />
          <div className="absolute inset-0 bg-gradient-to-br from-orange-900/80 via-blue-900/70 to-purple-900/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600/30 to-blue-600/30 backdrop-blur-sm" />
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float-delayed" />
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-float-slow" />
        </div>
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-lg text-gray-800 px-6 py-3 rounded-full text-sm font-medium shadow-2xl border border-white/50">
              <Sparkles className="h-4 w-4 animate-pulse text-orange-500" />
              <span>AI驱动的技能成长社区</span>
            </div>

            {/* Main Title */}
            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight drop-shadow-2xl">
                一万小时
                <br />
                <span className="bg-gradient-to-r from-orange-300 via-yellow-200 to-blue-300 bg-clip-text text-transparent animate-gradient-shift">
                  技能挑战社区
                </span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/95 max-w-5xl mx-auto leading-relaxed font-light px-4 drop-shadow-lg">
                AI驱动的沉浸式技能成长社区，分享学习过程，互相鼓励，可视化进步轨迹
              </p>
            </div>

            {/* CTA Buttons */}
            {user ? (
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
                <Link 
                  href="/community" 
                  className="group inline-flex items-center justify-center px-6 sm:px-10 py-3 sm:py-5 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl sm:rounded-2xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                >
                  <Play className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform" />
                  进入社区
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  href="/challenges" 
                  className="group inline-flex items-center justify-center px-6 sm:px-10 py-3 sm:py-5 border-2 border-orange-500 text-orange-500 font-semibold rounded-xl sm:rounded-2xl hover:bg-orange-50 hover:border-orange-600 hover:text-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <Trophy className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform" />
                  查看挑战
                </Link>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
                <button 
                  onClick={openRegisterModal}
                  className="group inline-flex items-center justify-center px-6 sm:px-10 py-3 sm:py-5 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl sm:rounded-2xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                >
                  <Play className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform" />
                  立即注册
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={openLoginModal}
                  className="group inline-flex items-center justify-center px-6 sm:px-10 py-3 sm:py-5 border-2 border-orange-500 text-orange-500 font-semibold rounded-xl sm:rounded-2xl hover:bg-orange-50 hover:border-orange-600 hover:text-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <Trophy className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform" />
                  立即登录
                </button>
              </div>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-16">
              {stats.map((stat, index) => (
                <div key={index} className="group bg-white/90 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-white/50">
                  <div className={`text-2xl sm:text-3xl md:text-4xl font-bold ${stat.color} group-hover:scale-105 transition-transform`}>
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600 mt-2 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skill Categories */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80')] bg-cover bg-center bg-no-repeat opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50/50 to-white" />
        </div>
        
        <div className="relative container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <BookOpen className="h-4 w-4" />
              <span>多元化技能生态</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              探索技能类型
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              从编程到艺术，从音乐到运动，找到你感兴趣的学习领域
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {skillCategories.map((category, index) => (
              <div 
                key={index}
                className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg sm:shadow-xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-3 cursor-pointer transform"
                onClick={() => handleSkillCategoryClick(category.name)}
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.4\"%3E%3Ccircle cx=\"7\" cy=\"7\" r=\"7\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"
                  }}></div>
                </div>
                
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-95 group-hover:opacity-100 transition-all duration-500`} />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                
                <div className="relative p-6 sm:p-8 text-white h-full flex flex-col">
                  <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 transform group-hover:scale-110 transition-transform duration-300">{category.icon}</div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-3">{category.name}</h3>
                  <p className="text-white/90 text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed flex-grow">{category.description}</p>
                  
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-xs text-white/80 font-medium">{category.totalUsers.toLocaleString()} 人正在学习</div>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.slice(0, 3).map((skill, skillIndex) => (
                        <span key={skillIndex} className="px-3 py-1 bg-white/25 backdrop-blur-md rounded-full text-xs font-medium border border-white/20">
                          {skill}
                        </span>
                      ))}
                      {category.skills.length > 3 && (
                        <span className="px-3 py-1 bg-white/25 backdrop-blur-md rounded-full text-xs font-medium border border-white/20">
                          +{category.skills.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center text-white font-semibold text-sm group-hover:text-yellow-300 transition-colors">
                    探索技能
                    <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/community" 
              className="inline-flex items-center px-6 py-3 bg-orange-500 text-white font-medium rounded-xl hover:bg-orange-600 transition-colors"
            >
              浏览所有技能
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        {/* Background Texture */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80')] bg-cover bg-center bg-no-repeat opacity-5" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-white to-purple-50/30" />
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239CA3AF" fill-opacity="0.05"%3E%3Ccircle cx="7" cy="7" r="7"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>
        
        <div className="relative container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Target className="h-4 w-4" />
              <span>核心优势</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              为什么选择我们？
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              全方位的技能成长解决方案，让学习变得有趣高效
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={`group relative p-8 rounded-3xl bg-white shadow-xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-3 border border-gray-100/50 hover:border-orange-200 transform`}
              >
                {/* Background decoration */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />
                
                <div className={`inline-flex p-4 rounded-2xl ${feature.bgColor} mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <feature.icon className={`h-8 w-8 ${feature.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {feature.description}
                </p>
                <div className="mt-8 flex items-center text-orange-500 font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  了解更多
                  <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Skills */}
      <section className="py-16 lg:py-24 relative overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-50 via-transparent to-blue-50" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80')] bg-cover bg-center bg-no-repeat opacity-5" />
        </div>
        
        <div className="relative container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              热门技能趋势
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              看看社区成员正在学习什么技能
            </p>
          </div>

          <SkillsCarousel 
            skills={trendingSkills}
            onSkillClick={handleTrendingSkillClick}
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80')] bg-cover bg-center bg-no-repeat opacity-8" />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50/30 to-white" />
        </div>
        
        <div className="relative container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              学员心声
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              听听他们的成长故事
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                <img 
                  src={testimonials[currentTestimonial].avatar}
                  alt={testimonials[currentTestimonial].name}
                  className="w-20 h-20 rounded-full"
                />
                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-center space-x-1 mb-4 justify-center md:justify-start">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-lg text-gray-700 mb-6 italic">
                    &ldquo;{testimonials[currentTestimonial].content}&rdquo;
                  </p>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonials[currentTestimonial].name}</div>
                    <div className="text-gray-600">{testimonials[currentTestimonial].skill}</div>
                  </div>
                </div>
              </div>

              {/* Dots Indicator */}
              <div className="flex justify-center space-x-2 mt-8">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentTestimonial ? "bg-orange-500" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80')] bg-cover bg-center bg-no-repeat" />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600/90 via-orange-500/80 to-blue-600/90" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 to-transparent" />
        </div>
        
        <div className="relative container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur text-white px-4 py-2 rounded-full text-sm font-medium">
              <Zap className="h-4 w-4" />
              <span>立即开始你的技能之旅</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              准备好成为下一个技能达人了吗？
            </h2>
            
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              加入我们的一万小时挑战社区，与成千上万的学习者一起成长，让每一分努力都有价值。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {user ? (
                <>
                  <Link 
                    href="/learning" 
                    className="inline-flex items-center justify-center px-8 py-4 bg-white text-orange-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg"
                  >
                    <CheckCircle className="mr-2 h-5 w-5" />
                    继续学习
                  </Link>
                  <Link 
                    href="/community" 
                    className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-200"
                  >
                    <Users className="mr-2 h-5 w-5" />
                    探索社区
                  </Link>
                </>
              ) : (
                <>
                  <button 
                    onClick={openRegisterModal}
                    className="inline-flex items-center justify-center px-8 py-4 bg-white text-orange-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg"
                  >
                    <CheckCircle className="mr-2 h-5 w-5" />
                    立即开始免费体验
                  </button>
                  <button 
                    onClick={openLoginModal}
                    className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-200"
                  >
                    <Users className="mr-2 h-5 w-5" />
                    探索社区
                  </button>
                </>
              )}
            </div>

            {/* Trust Badges */}
            <div className="flex items-center justify-center space-x-8 pt-8 border-t border-white/20">
              <div className="flex items-center space-x-2 text-white/80">
                <CheckCircle className="h-5 w-5" />
                <span className="text-sm">免费注册</span>
              </div>
              <div className="flex items-center space-x-2 text-white/80">
                <Flame className="h-5 w-5" />
                <span className="text-sm">AI导师指导</span>
              </div>
              <div className="flex items-center space-x-2 text-white/80">
                <Trophy className="h-5 w-5" />
                <span className="text-sm">成就奖励</span>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">欢迎回来</h2>
                <button 
                  onClick={closeModals}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <LoginForm 
                onSuccess={closeModals} 
                onSwitchToRegister={openRegisterModal}
              />
              <div className="mt-6 text-center">
                <p className="text-gray-600">
                  还没有账号？{" "}
                  <button 
                    onClick={openRegisterModal}
                    className="text-orange-500 hover:text-orange-600 font-medium transition-colors"
                  >
                    立即注册
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">创建账号</h2>
                <button 
                  onClick={closeModals}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <RegisterForm 
                onSuccess={closeModals} 
                onSwitchToLogin={openLoginModal}
              />
              <div className="mt-6 text-center">
                <p className="text-gray-600">
                  已有账号？{" "}
                  <button 
                    onClick={openLoginModal}
                    className="text-orange-500 hover:text-orange-600 font-medium transition-colors"
                  >
                    立即登录
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}