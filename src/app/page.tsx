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
  X,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import LoginForm from "@/components/auth/LoginForm";
import RegisterForm from "@/components/auth/RegisterForm";
import SkillsCarousel from "@/components/SkillsCarousel";
import ScrollReveal from "@/components/ScrollReveal";
import CountUp from "@/components/CountUp";
import FloatingParticles from "@/components/FloatingParticles";

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [heroScrollY, setHeroScrollY] = useState(0);
  const { user } = useAuth();
  const router = useRouter();

  // Parallax scroll effect for hero
  useEffect(() => {
    const handleScroll = () => setHeroScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    console.log('Home组件中的用户状态:', user);
  }, [user]);

  const features = [
    {
      icon: Target,
      title: "个人成长空间",
      description: "技能档案、学习计划、进度追踪，全方位记录你的成长历程",
      color: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      icon: Users,
      title: "社区互动",
      description: "点赞评论、师徒配对、小组挑战，与志同道合的伙伴一起进步",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: TrendingUp,
      title: "数据可视化",
      description: "学习时长、技能提升曲线、里程碑，直观展示你的进步轨迹",
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      icon: Award,
      title: "AI智能导师",
      description: "个性化反馈、技能评估、学习路径推荐，AI助你高效成长",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      icon: Clock,
      title: "成就系统",
      description: "数字徽章、里程碑奖励，见证每一个进步瞬间",
      color: "text-red-500",
      bgColor: "bg-red-50",
    },
    {
      icon: BookOpen,
      title: "多技能支持",
      description: "绘画、编程、乐器等，支持各种技能的学习和练习",
      color: "text-indigo-500",
      bgColor: "bg-indigo-50",
    },
  ];

  const stats = [
    { value: 10000, suffix: "+", label: "活跃用户", color: "text-orange-500" },
    { value: 50, suffix: "+", label: "技能类型", color: "text-blue-500" },
    { value: 100000, suffix: "+", label: "学习时长", color: "text-green-500" },
    { value: 1000, suffix: "+", label: "完成挑战", color: "text-purple-500" },
  ];

  const testimonials = [
    {
      name: "小明",
      skill: "JavaScript开发者",
      content: "通过AI导师的指导，我的编程技能在3个月内提升了60%！",
      rating: 5,
      avatar: "/homepage-full.jpg",
    },
    {
      name: "小红",
      skill: "水彩画艺术家",
      content: "社区的鼓励和反馈让我坚持了下来，现在已经完成了100幅作品！",
      rating: 5,
      avatar: "/homepage-full.jpg",
    },
    {
      name: "小李",
      skill: "钢琴学习者",
      content: "个性化学习路径让我找到了最适合自己的练习方式，进步神速！",
      rating: 5,
      avatar: "/homepage-full.jpg",
    },
  ];

  const trendingSkills = [
    { name: "React", users: 2341, growth: "+12%" },
    { name: "水彩画", users: 1876, growth: "+8%" },
    { name: "JavaScript", users: 3212, growth: "+15%" },
    { name: "钢琴", users: 1234, growth: "+5%" },
    { name: "UI设计", users: 1567, growth: "+10%" },
    { name: "Python", users: 2890, growth: "+18%" },
  ];

  const skillCategories = [
    {
      name: "编程开发",
      icon: "💻",
      color: "from-blue-500 to-blue-600",
      skills: ["前端开发", "后端开发", "移动开发", "Python", "JavaScript", "React", "DevOps"],
      totalUsers: 15420,
      description: "从前端到后端，全栈开发技能",
    },
    {
      name: "艺术设计",
      icon: "🎨",
      color: "from-purple-500 to-purple-600",
      skills: ["水彩画", "油画", "素描", "UI设计", "平面设计", "3D建模", "插画"],
      totalUsers: 8930,
      description: "传统绘画到数字艺术设计",
    },
    {
      name: "音乐乐器",
      icon: "🎵",
      color: "from-green-500 to-green-600",
      skills: ["钢琴", "吉他", "小提琴", "架子鼓", "古筝", "萨克斯", "声乐"],
      totalUsers: 6780,
      description: "古典到现代音乐技能",
    },
    {
      name: "写作创作",
      icon: "✍️",
      color: "from-orange-500 to-orange-600",
      skills: ["小说创作", "诗歌", "剧本写作", "技术写作", "文案策划", "翻译"],
      totalUsers: 4560,
      description: "文学创作到商业文案",
    },
    {
      name: "运动健身",
      icon: "🏃",
      color: "from-red-500 to-red-600",
      skills: ["瑜伽", "健身", "跑步", "游泳", "篮球", "足球", "武术"],
      totalUsers: 7230,
      description: "体能训练到专业运动",
    },
    {
      name: "语言学习",
      icon: "🗣️",
      color: "from-indigo-500 to-indigo-600",
      skills: ["英语", "日语", "法语", "德语", "西班牙语", "韩语", "俄语"],
      totalUsers: 9870,
      description: "外语学习到口译翻译",
    },
    {
      name: "商业技能",
      icon: "💼",
      color: "from-yellow-500 to-yellow-600",
      skills: ["市场营销", "项目管理", "数据分析", "金融投资", "创业", "演讲", "谈判"],
      totalUsers: 11230,
      description: "职场技能到商业管理",
    },
    {
      name: "生活技能",
      icon: "🏠",
      color: "from-pink-500 to-pink-600",
      skills: ["烹饪", "摄影", "园艺", "手工制作", "插花", "茶艺", "收纳整理"],
      totalUsers: 5670,
      description: "日常生活到兴趣爱好",
    },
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
    const nameToUrlMap: Record<string, string> = {
      '编程开发': 'bian-cheng-kai-fa',
      '艺术设计': 'yi-zhu-she-ji',
      '音乐乐器': 'yin-yue-le-qi',
      '写作创作': 'xie-zuo-chuang-zao',
      '运动健身': 'yun-dong-jian-shen',
      '语言学习': 'yu-yan-xue-xi',
      '商业技能': 'shang-ye-ji-neng',
      '生活技能': 'sheng-huo-ji-neng',
    };
    const urlFormat = nameToUrlMap[categoryName] || categoryName.toLowerCase().replace(/\s+/g, '-');
    router.push(`/skills/${urlFormat}`);
  };

  const handleTrendingSkillClick = (skillName: string) => {
    const formattedName = skillName.toLowerCase().replace(/\s+/g, '-');
    router.push(`/skills/${formattedName}`);
  };

  return (
    <div className="bg-[#fdf9f2]">
      {/* ═══════════════════════════════════════════
          Hero Section — Full-screen cover
          ═══════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0">
          {/* Warm overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#fef9f0]/55 via-[#fdf5e6]/45 to-[#faf0dc]/55" />
          {/* Abstract warm background */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&h=1080&fit=crop)`,
              transform: `translateY(${heroScrollY * 0.1}px)`,
            }}
          />
          {/* Grain texture overlay for warmth */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(251,146,60,0.06)_0%,_transparent_70%)]" />
        </div>

        {/* Animated particles */}
        <FloatingParticles />

        {/* Large decorative orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-amber-300/15 rounded-full blur-[80px] animate-pulse-slow" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-orange-200/12 rounded-full blur-[80px] animate-pulse-slow" style={{ animationDelay: "1.5s" }} />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-yellow-200/10 rounded-full blur-[60px]" />
        </div>

        {/* Geometric accent lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
          <div className="absolute top-20 left-10 w-40 h-px bg-gray-900 rotate-12" />
          <div className="absolute top-40 right-20 w-60 h-px bg-gray-900 -rotate-6" />
          <div className="absolute bottom-60 left-20 w-32 h-px bg-gray-900 rotate-45" />
        </div>

        {/* Main content */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-24 lg:py-32">
          <div className="max-w-4xl">
            {/* Top label */}
            <ScrollReveal direction="up">
              <div className="mb-10 sm:mb-14">
                <span className="inline-flex items-center gap-3 text-xs sm:text-sm tracking-[0.22em] text-amber-700/80 uppercase font-semibold">
                  <span className="w-10 h-px bg-gradient-to-r from-transparent to-amber-400/60"></span>
                  Ten Thousand Hours Community
                  <span className="w-10 h-px bg-gradient-to-l from-transparent to-amber-400/60"></span>
                </span>
              </div>
            </ScrollReveal>

            {/* Main Title — bold, clear */}
            <ScrollReveal direction="up" delay={100}>
              <h1 className="text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] font-black leading-[0.88] tracking-tight mb-4 sm:mb-6 text-gray-900 [text-shadow:_0_2px_12px_rgba(255,255,255,0.6)]">
                一万小时
              </h1>
            </ScrollReveal>

            {/* Subtitle */}
            <ScrollReveal direction="up" delay={200}>
              <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-6 tracking-tight">
                技能挑战社区
              </p>
            </ScrollReveal>

            {/* Description */}
            <ScrollReveal direction="up" delay={300}>
              <p className="text-lg sm:text-xl text-gray-600 font-light max-w-2xl leading-relaxed mb-12 sm:mb-14">
                AI驱动的沉浸式技能成长社区，分享学习过程，互相鼓励，可视化进步轨迹
              </p>
            </ScrollReveal>

            {/* CTA Buttons */}
            <ScrollReveal direction="up" delay={400}>
              <div className="flex flex-col sm:flex-row gap-4 mb-20 sm:mb-24">
                {user ? (
                  <>
                    <Link
                      href="/community"
                      className="group relative inline-flex items-center justify-center gap-3 px-10 py-4 bg-gray-900 text-white text-sm font-semibold rounded-full hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl overflow-hidden"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                      <span className="relative z-10 flex items-center gap-3">
                        进入社区
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </Link>
                    <Link
                      href="/challenges"
                      className="group inline-flex items-center justify-center gap-3 px-10 py-4 bg-white text-gray-700 text-sm font-semibold rounded-full hover:bg-orange-50 hover:text-orange-600 transition-all duration-300 shadow-sm hover:shadow-md border border-gray-100 hover:border-orange-200"
                    >
                      <Trophy className="h-4 w-4" />
                      查看挑战
                    </Link>
                  </>
                ) : (
                  <>
                    <button
                      onClick={openRegisterModal}
                      className="group relative inline-flex items-center justify-center gap-3 px-10 py-4 bg-gray-900 text-white text-sm font-semibold rounded-full hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl overflow-hidden"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                      <span className="relative z-10 flex items-center gap-3">
                        立即注册
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </button>
                    <button
                      onClick={openLoginModal}
                      className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-white text-gray-700 text-sm font-semibold rounded-full hover:bg-orange-50 hover:text-orange-600 transition-all duration-300 shadow-sm hover:shadow-md border border-gray-100 hover:border-orange-200"
                    >
                      立即登录
                    </button>
                  </>
                )}
              </div>
            </ScrollReveal>

            {/* Animated Stats */}
            <ScrollReveal direction="up" delay={500}>
              <div className="flex flex-wrap items-center gap-10 sm:gap-16">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center sm:text-left group cursor-default">
                    <div className={`text-3xl sm:text-4xl font-bold ${stat.color} tracking-tight transition-transform duration-300 group-hover:scale-110`}>
                      <CountUp end={stat.value} suffix={stat.suffix} duration={2000 + index * 200} />
                    </div>
                    <div className="text-xs sm:text-sm text-gray-400 mt-1 font-medium tracking-wide">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-slow">
          <span className="text-[10px] text-orange-300/80 uppercase tracking-[0.2em] font-medium">Scroll</span>
          <ChevronDown className="h-4 w-4 text-orange-300/60" />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          Skill Categories — Enhanced cards
          ═══════════════════════════════════════════ */}
      <section className="py-28 sm:py-36">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <ScrollReveal direction="up">
            <div className="mb-16 sm:mb-20">
              <span className="text-xs tracking-[0.2em] text-orange-400 uppercase font-medium">
                Explore Skills
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-4 tracking-tight">
                探索技能类型
              </h2>
              <p className="text-lg text-gray-400 mt-4 max-w-2xl leading-relaxed">
                从编程到艺术，从音乐到运动，找到你感兴趣的学习领域
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {skillCategories.map((category, index) => (
              <ScrollReveal key={index} direction="up" delay={index * 80}>
                <div
                  className="group relative overflow-hidden rounded-3xl shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer bg-white border border-gray-100/80"
                  onClick={() => handleSkillCategoryClick(category.name)}
                >
                  {/* Top gradient bar */}
                  <div className={`h-1.5 bg-gradient-to-r ${category.color} opacity-80 group-hover:opacity-100 transition-opacity`} />

                  <div className="p-6 sm:p-7 flex flex-col h-full">
                    {/* Icon with glow on hover */}
                    <div className="text-4xl sm:text-5xl mb-5 transform group-hover:scale-110 transition-transform duration-300 relative">
                      <span className="relative z-10">{category.icon}</span>
                      <div className="absolute inset-0 bg-current opacity-0 group-hover:opacity-10 blur-xl scale-150 transition-opacity duration-300 rounded-full" />
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-400 mb-5 leading-relaxed flex-grow">
                      {category.description}
                    </p>

                    <div className="mb-5">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs text-gray-400 font-medium">
                          {category.totalUsers.toLocaleString()} 人正在学习
                        </span>
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                          <span className="text-[10px] text-green-500 font-medium">活跃</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {category.skills.slice(0, 3).map((skill, skillIndex) => (
                          <span key={skillIndex} className="px-2.5 py-1 bg-gray-50 rounded-full text-xs text-gray-500 font-medium border border-gray-100 group-hover:bg-orange-50 group-hover:border-orange-100 group-hover:text-orange-600 transition-colors duration-300">
                            {skill}
                          </span>
                        ))}
                        {category.skills.length > 3 && (
                          <span className="px-2.5 py-1 bg-gray-50 rounded-full text-xs text-gray-400 font-medium border border-gray-100">
                            +{category.skills.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center text-orange-500 font-semibold text-sm group-hover:text-orange-600 transition-colors">
                      探索技能
                      <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="up">
            <div className="text-center mt-14">
              <Link
                href="/community"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-gray-700 font-medium rounded-full hover:bg-orange-50 hover:text-orange-600 transition-all border border-gray-200 shadow-sm hover:shadow-md"
              >
                浏览所有技能
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          Features Grid — Enhanced
          ═══════════════════════════════════════════ */}
      <section className="py-28 sm:py-36 bg-white border-y border-gray-50">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <ScrollReveal direction="up">
            <div className="mb-16 sm:mb-20">
              <span className="text-xs tracking-[0.2em] text-orange-400 uppercase font-medium">
                Why Choose Us
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-4 tracking-tight">
                为什么选择我们？
              </h2>
              <p className="text-lg text-gray-400 mt-4 max-w-2xl leading-relaxed">
                全方位的技能成长解决方案，让学习变得有趣高效
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <ScrollReveal key={index} direction="up" delay={index * 100}>
                <div className="group p-8 sm:p-10 rounded-3xl bg-[#fefcf8] hover:bg-gradient-to-br hover:from-orange-50/80 hover:to-amber-50/80 transition-all duration-500 hover:-translate-y-2 border border-transparent hover:border-orange-100 hover:shadow-lg">
                  <div className={`inline-flex p-4 rounded-2xl ${feature.bgColor} mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:shadow-md`}>
                    <feature.icon className={`h-7 w-7 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-500 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          Trending Skills
          ═══════════════════════════════════════════ */}
      <section className="py-28 sm:py-36">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <ScrollReveal direction="up">
            <div className="mb-16 sm:mb-20">
              <span className="text-xs tracking-[0.2em] text-orange-400 uppercase font-medium">
                Trending
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-4 tracking-tight">
                热门技能趋势
              </h2>
              <p className="text-lg text-gray-400 mt-4 max-w-2xl leading-relaxed">
                看看社区成员正在学习什么技能
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={100}>
            <SkillsCarousel
              skills={trendingSkills}
              onSkillClick={handleTrendingSkillClick}
            />
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          Testimonials — Enhanced
          ═══════════════════════════════════════════ */}
      <section className="py-28 sm:py-36 bg-white border-y border-gray-50">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
          <ScrollReveal direction="up">
            <div className="text-center mb-16 sm:mb-20">
              <span className="text-xs tracking-[0.2em] text-orange-400 uppercase font-medium">
                Testimonials
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-4 tracking-tight">
                学员心声
              </h2>
              <p className="text-lg text-gray-400 mt-4 leading-relaxed">
                听听他们的成长故事
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={100}>
            <div className="bg-gradient-to-br from-[#fefcf8] to-[#fdf5e6] rounded-3xl p-10 sm:p-14 border border-orange-50 shadow-lg">
              {/* Testimonial transition wrapper */}
              <div className="transition-all duration-500">
                <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-10">
                  <div className="relative">
                    <img
                      src={testimonials[currentTestimonial].avatar}
                      alt={testimonials[currentTestimonial].name}
                      className="w-20 h-20 rounded-full ring-4 ring-orange-100 object-cover"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                      <Sparkles className="h-3 w-3 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex items-center space-x-1 mb-4 justify-center md:justify-start">
                      {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-amber-400 fill-current drop-shadow-sm" />
                      ))}
                    </div>
                    <p className="text-xl text-gray-600 mb-6 italic leading-relaxed">
                      &ldquo;{testimonials[currentTestimonial].content}&rdquo;
                    </p>
                    <div>
                      <div className="font-bold text-gray-900 text-lg">{testimonials[currentTestimonial].name}</div>
                      <div className="text-gray-400">{testimonials[currentTestimonial].skill}</div>
                    </div>
                  </div>
                </div>

                {/* Dots */}
                <div className="flex justify-center space-x-2 mt-10">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        index === currentTestimonial
                          ? "bg-gradient-to-r from-orange-500 to-amber-500 w-8 shadow-md shadow-orange-200"
                          : "bg-gray-200 hover:bg-gray-300 w-2.5"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CTA Section — Enhanced
          ═══════════════════════════════════════════ */}
      <section className="relative py-32 sm:py-44 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(/home-background.jpg)` }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-orange-50/94 via-amber-50/92 to-yellow-50/94" />
        </div>

        {/* Decorative elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-orange-300/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-300/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-yellow-200/15 rounded-full blur-[60px]" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <ScrollReveal direction="up">
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] text-orange-500/70 uppercase font-medium mb-8">
              <Sparkles className="h-3 w-3" />
              Start Your Journey
            </span>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={100}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight mb-8">
              准备好成为下一个
              <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent"> 技能达人 </span>
              了吗？
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={200}>
            <p className="text-lg sm:text-xl text-gray-600 font-light max-w-xl mx-auto leading-relaxed mb-12">
              加入我们的一万小时挑战社区，与成千上万的学习者一起成长，让每一分努力都有价值。
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={300}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              {user ? (
                <>
                  <Link
                    href="/learning"
                    className="group relative inline-flex items-center justify-center gap-3 px-10 py-4 bg-gray-900 text-white text-sm font-semibold rounded-full hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                    <span className="relative z-10 flex items-center gap-3">
                      <CheckCircle className="h-4 w-4" />
                      继续学习
                    </span>
                  </Link>
                  <Link
                    href="/community"
                    className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-white text-gray-700 text-sm font-semibold rounded-full hover:bg-orange-50 hover:text-orange-600 transition-all duration-300 shadow-sm hover:shadow-md border border-gray-200"
                  >
                    <Users className="h-4 w-4" />
                    探索社区
                  </Link>
                </>
              ) : (
                <>
                  <button
                    onClick={openRegisterModal}
                    className="group relative inline-flex items-center justify-center gap-3 px-10 py-4 bg-gray-900 text-white text-sm font-semibold rounded-full hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                    <span className="relative z-10 flex items-center gap-3">
                      <CheckCircle className="h-4 w-4" />
                      立即开始免费体验
                    </span>
                  </button>
                  <button
                    onClick={openLoginModal}
                    className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-white text-gray-700 text-sm font-semibold rounded-full hover:bg-orange-50 hover:text-orange-600 transition-all duration-300 shadow-sm hover:shadow-md border border-gray-200"
                  >
                    <Users className="h-4 w-4" />
                    探索社区
                  </button>
                </>
              )}
            </div>
          </ScrollReveal>

          {/* Trust badges */}
          <ScrollReveal direction="up" delay={400}>
            <div className="flex flex-wrap items-center justify-center gap-8 pt-8 border-t border-orange-200/50">
              <div className="flex items-center gap-2 text-gray-500 text-sm hover:text-gray-700 transition-colors">
                <CheckCircle className="h-4 w-4 text-green-500" />
                免费注册
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm hover:text-gray-700 transition-colors">
                <Flame className="h-4 w-4 text-orange-500" />
                AI导师指导
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm hover:text-gray-700 transition-colors">
                <Trophy className="h-4 w-4 text-amber-500" />
                成就奖励
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          Auth Modals — Polished
          ═══════════════════════════════════════════ */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-orange-100 animate-bounce-in">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">欢迎回来</h2>
                <button
                  onClick={closeModals}
                  className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <LoginForm
                onSuccess={closeModals}
                onSwitchToRegister={openRegisterModal}
              />
              <div className="mt-6 text-center">
                <p className="text-gray-500 text-sm">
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

      {showRegisterModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-orange-100 animate-bounce-in">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">创建账号</h2>
                <button
                  onClick={closeModals}
                  className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <RegisterForm
                onSuccess={closeModals}
                onSwitchToLogin={openLoginModal}
              />
              <div className="mt-6 text-center">
                <p className="text-gray-500 text-sm">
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
