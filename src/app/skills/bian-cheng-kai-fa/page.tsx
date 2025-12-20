"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Code, 
  Terminal, 
  Database,
  Globe,
  GitBranch,
  Cpu,
  Search,
  TrendingUp,
  Users,
  Clock,
  ArrowRight,
  Zap,
  Award,
  CheckCircle,
  Code2,
  Smartphone,
  Cloud,
  Shield,
  Palette,
  Star,
  Target,
  Play,
  Heart,
  MessageCircle,
  Filter,
  BookOpen,
  Github,
  Bug,
  Lightbulb,
  BarChart3,
  FileCode,
  GitPullRequest,
  Activity,
  Trophy,
  MessageSquare
} from "lucide-react";
import CodeShowcase from "@/components/programming/CodeShowcase";
import SkillProgress from "@/components/programming/SkillProgress";
import CommunityInteraction from "@/components/programming/CommunityInteraction";

interface ProgrammingSkill {
  id: string;
  name: string;
  category: string;
  icon: React.ReactNode;
  description: string;
  difficulty: '初级' | '中级' | '高级';
  avgLearningTime: string;
  totalUsers: number;
  trending: boolean;
  projects: number;
  tags: string[];
  relatedSkills: string[];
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
  modules: number;
}

const programmingCategories = [
  {
    id: 'frontend',
    name: '前端开发',
    icon: <Palette className="h-6 w-6" />,
    description: '用户界面开发、用户体验设计',
    color: 'from-blue-500 to-blue-600',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue', 'Angular', 'TypeScript', 'Next.js']
  },
  {
    id: 'backend',
    name: '后端开发',
    icon: <Database className="h-6 w-6" />,
    description: '服务器端开发、数据库管理',
    color: 'from-green-500 to-green-600',
    skills: ['Node.js', 'Python', 'Java', 'Go', 'Ruby', 'PHP', 'C#', 'Spring Boot']
  },
  {
    id: 'mobile',
    name: '移动开发',
    icon: <Smartphone className="h-6 w-6" />,
    description: 'iOS、Android应用开发',
    color: 'from-purple-500 to-purple-600',
    skills: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'iOS', 'Android', 'Xamarin']
  },
  {
    id: 'devops',
    name: 'DevOps',
    icon: <Cloud className="h-6 w-6" />,
    description: '持续集成、容器化、云服务',
    color: 'from-orange-500 to-orange-600',
    skills: ['Docker', 'Kubernetes', 'Jenkins', 'AWS', 'Azure', 'GitLab CI', 'Terraform']
  },
  {
    id: 'security',
    name: '网络安全',
    icon: <Shield className="h-6 w-6" />,
    description: '信息安全、渗透测试、加密',
    color: 'from-red-500 to-red-600',
    skills: ['网络安全', '渗透测试', '加密技术', '防火墙', 'VPN', '安全审计']
  },
  {
    id: 'ai-ml',
    name: 'AI/机器学习',
    icon: <Cpu className="h-6 w-6" />,
    description: '人工智能、机器学习、深度学习',
    color: 'from-indigo-500 to-indigo-600',
    skills: ['Python', 'TensorFlow', 'PyTorch', '机器学习', '深度学习', 'NLP', '计算机视觉']
  }
];

const featuredSkills: ProgrammingSkill[] = [
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    icon: <Code2 className="h-5 w-5" />,
    description: '最流行的前端编程语言，支持前端和后端开发',
    difficulty: '初级',
    avgLearningTime: '2-3个月',
    totalUsers: 5234,
    trending: true,
    projects: 892,
    tags: ['前端', '后端', '全栈'],
    relatedSkills: ['React', 'Node.js', 'TypeScript']
  },
  {
    id: 'python',
    name: 'Python',
    category: 'backend',
    icon: <Terminal className="h-5 w-5" />,
    description: '通用编程语言，广泛用于AI、数据科学和Web开发',
    difficulty: '初级',
    avgLearningTime: '2-3个月',
    totalUsers: 4892,
    trending: true,
    projects: 756,
    tags: ['AI', '数据科学', 'Web开发'],
    relatedSkills: ['Django', 'Flask', 'TensorFlow']
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    icon: <Code2 className="h-5 w-5" />,
    description: 'Facebook开发的前端框架，构建用户界面',
    difficulty: '中级',
    avgLearningTime: '3-4个月',
    totalUsers: 3421,
    trending: true,
    projects: 623,
    tags: ['前端', '组件化', 'SPA'],
    relatedSkills: ['JavaScript', 'TypeScript', 'Next.js']
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'devops',
    icon: <Cloud className="h-5 w-5" />,
    description: '容器化平台，简化应用部署和管理',
    difficulty: '中级',
    avgLearningTime: '1-2个月',
    totalUsers: 2156,
    trending: true,
    projects: 445,
    tags: ['容器化', 'DevOps', '微服务'],
    relatedSkills: ['Kubernetes', 'Jenkins', 'AWS']
  }
];

const learningPaths: LearningPath[] = [
  {
    id: '1',
    title: '前端开发工程师',
    description: '从HTML基础到React框架，成为专业的前端开发者',
    duration: '6个月',
    difficulty: '初级',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'],
    enrolledUsers: 3421,
    completionRate: 78,
    modules: 12
  },
  {
    id: '2',
    title: '全栈工程师',
    description: '掌握前后端技术栈，成为全栈开发专家',
    duration: '12个月',
    difficulty: '中级',
    skills: ['JavaScript', 'Node.js', 'React', 'MongoDB', 'Docker'],
    enrolledUsers: 2156,
    completionRate: 65,
    modules: 18
  },
  {
    id: '3',
    title: 'DevOps工程师',
    description: '学习CI/CD、容器化和云服务，成为DevOps专家',
    duration: '8个月',
    difficulty: '高级',
    skills: ['Docker', 'Kubernetes', 'Jenkins', 'AWS', 'Terraform'],
    enrolledUsers: 1234,
    completionRate: 72,
    modules: 15
  }
];

export default function ProgrammingPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'paths' | 'resources'>('overview');

  const handleSkillClick = (skillId: string) => {
    router.push(`/skills/${skillId}`);
  };

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case '初级': return 'bg-green-100 text-green-800';
      case '中级': return 'bg-yellow-100 text-yellow-800';
      case '高级': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-gray-50">
      {/* Hero Section - 封面图 */}
      <section className="relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80')] bg-cover bg-center bg-no-repeat" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-indigo-900/80 to-purple-900/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/30 to-transparent" />
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float-delayed" />
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-float-slow" />
        </div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-lg text-gray-800 px-6 py-3 rounded-full text-sm font-medium shadow-2xl border border-white/50">
              <Code2 className="h-4 w-4 animate-pulse text-blue-500" />
              <span>编程开发技能成长社区</span>
            </div>

            {/* Main Title */}
            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight drop-shadow-2xl">
                编程开发
                <br />
                <span className="bg-gradient-to-r from-blue-300 via-indigo-200 to-purple-300 bg-clip-text text-transparent animate-gradient-shift">
                  技能挑战
                </span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/95 max-w-5xl mx-auto leading-relaxed font-light px-4 drop-shadow-lg">
                从前端到后端，从单页应用到微服务架构，系统掌握现代编程技能
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-16">
              <div className="group bg-white/90 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-white/50">
                <div className="flex items-center justify-between mb-2">
                  <Code className="relative h-8 w-8 text-blue-500 group-hover:scale-110 transition-transform" />
                  <span className="text-2xl font-bold text-gray-900">15,420</span>
                </div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">活跃开发者</div>
              </div>
              <div className="group bg-white/90 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-white/50">
                <div className="flex items-center justify-between mb-2">
                  <Github className="relative h-8 w-8 text-green-500 group-hover:scale-110 transition-transform" />
                  <span className="text-2xl font-bold text-gray-900">2,567</span>
                </div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">开源项目</div>
              </div>
              <div className="group bg-white/90 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-white/50">
                <div className="flex items-center justify-between mb-2">
                  <Trophy className="relative h-8 w-8 text-yellow-500 group-hover:scale-110 transition-transform" />
                  <span className="text-2xl font-bold text-gray-900">8,934</span>
                </div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">完成挑战</div>
              </div>
              <div className="group bg-white/90 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-white/50">
                <div className="flex items-center justify-between mb-2">
                  <Activity className="relative h-8 w-8 text-purple-500 group-hover:scale-110 transition-transform" />
                  <span className="text-2xl font-bold text-gray-900">456</span>
                </div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">今日提交</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 mt-8">
              <button 
                onClick={() => setActiveTab('overview')}
                className="group inline-flex items-center justify-center px-6 sm:px-10 py-3 sm:py-5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl sm:rounded-2xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                <Play className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform" />
                开始编码
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => setActiveTab('skills')}
                className="group inline-flex items-center justify-center px-6 sm:px-10 py-3 sm:py-5 border-2 border-white text-white font-semibold rounded-xl sm:rounded-2xl hover:bg-white/10 hover:border-blue-300 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Target className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform" />
                探索技能
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2 bg-gray-100 p-1 rounded-xl">
            {[
              { key: 'overview', label: '总览', icon: <BookOpen className="h-4 w-4" /> },
              { key: 'skills', label: '技能分类', icon: <Code className="h-4 w-4" /> },
              { key: 'paths', label: '学习路径', icon: <Target className="h-4 w-4" /> },
              { key: 'resources', label: '学习资源', icon: <FileCode className="h-4 w-4" /> }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === tab.key
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          {/* 总览内容 */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Hero Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Code className="h-8 w-8" />
                    <span className="text-2xl font-bold">15,420</span>
                  </div>
                  <div className="text-sm">活跃开发者</div>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Github className="h-8 w-8" />
                    <span className="text-2xl font-bold">2,567</span>
                  </div>
                  <div className="text-sm">开源项目</div>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Trophy className="h-8 w-8" />
                    <span className="text-2xl font-bold">8,934</span>
                  </div>
                  <div className="text-sm">完成挑战</div>
                </div>
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Activity className="h-8 w-8" />
                    <span className="text-2xl font-bold">456</span>
                  </div>
                  <div className="text-sm">今日提交</div>
                </div>
              </div>

              {/* Featured Skills */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Star className="h-5 w-5 mr-2 text-yellow-500" />
                  热门编程技能
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {featuredSkills.map((skill) => (
                    <div key={skill.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {skill.icon}
                          <span className="font-semibold">{skill.name}</span>
                        </div>
                        {skill.trending && (
                          <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">热门</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{skill.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{skill.totalUsers} 学习者</span>
                        <span>{skill.projects} 项目</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 代码分享展示 */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <FileCode className="h-5 w-5 mr-2 text-blue-500" />
                  代码分享展示
                </h3>
                <div className="mb-6">
                  <p className="text-gray-600">分享你的代码作品，展示编程技能，获得社区反馈和认可</p>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  <CodeShowcase />
                </div>
              </div>

              {/* 技能进度追踪 */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-green-500" />
                  技能进度追踪
                </h3>
                <div className="mb-6">
                  <p className="text-gray-600">可视化你的学习进度，记录成长轨迹，制定明确的学习目标</p>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  <SkillProgress />
                </div>
              </div>

              {/* 社区互动交流 */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2 text-purple-500" />
                  社区互动交流
                </h3>
                <div className="mb-6">
                  <p className="text-gray-600">与编程伙伴交流学习心得，分享技术经验，共同成长进步</p>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  <CommunityInteraction />
                </div>
              </div>

              {/* Quick Learning Paths */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Target className="h-5 w-5 mr-2 text-blue-500" />
                  推荐学习路径
                </h3>
                <div className="space-y-4">
                  {learningPaths.slice(0, 2).map((path) => (
                    <div key={path.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900">{path.title}</h4>
                        <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(path.difficulty)}`}>
                          {path.difficulty}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{path.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{path.duration} • {path.modules} 模块</span>
                        <span>{path.enrolledUsers} 人学习</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 技能分类内容 */}
          {activeTab === 'skills' && (
            <div className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  编程技能分类
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  选择你感兴趣的技术领域，开始学习之旅
                </p>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-6 py-3 rounded-full font-medium transition-all ${
                    selectedCategory === 'all'
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  全部技能
                </button>
                {programmingCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-6 py-3 rounded-full font-medium transition-all flex items-center space-x-2 ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category.icon}
                    <span>{category.name}</span>
                  </button>
                ))}
              </div>

              {/* Category Cards */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {programmingCategories.map((category) => (
                  <div
                    key={category.id}
                    className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                    onClick={() => handleCategoryClick(category.id)}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-90 group-hover:opacity-100 transition-opacity`} />
                    
                    <div className="relative p-6 text-white">
                      <div className="flex items-center mb-4">
                        {category.icon}
                        <h3 className="text-xl font-bold ml-3">{category.name}</h3>
                      </div>
                      <p className="text-white/90 text-sm mb-4">{category.description}</p>
                      
                      <div className="mb-4">
                        <div className="text-xs text-white/80 mb-2">热门技术：</div>
                        <div className="flex flex-wrap gap-1">
                          {category.skills.slice(0, 4).map((skill, skillIndex) => (
                            <span key={skillIndex} className="px-2 py-1 bg-white/20 backdrop-blur rounded-full text-xs">
                              {skill}
                            </span>
                          ))}
                          {category.skills.length > 4 && (
                            <span className="px-2 py-1 bg-white/20 backdrop-blur rounded-full text-xs">
                              +{category.skills.length - 4}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center text-white font-medium text-sm">
                        探索技能
                        <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 学习路径内容 */}
          {activeTab === 'paths' && (
            <div className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  推荐学习路径
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  精心设计的学习路线，助你系统掌握编程技能
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {learningPaths.map((path) => (
                  <div key={path.id} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(path.difficulty)}`}>
                        {path.difficulty}
                      </span>
                      <div className="text-blue-500">
                        <Clock className="h-5 w-5" />
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{path.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{path.description}</p>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">学习时长</span>
                        <span className="font-medium">{path.duration}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">课程模块</span>
                        <span className="font-medium">{path.modules} 个</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">学习人数</span>
                        <span className="font-medium">{path.enrolledUsers.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">完成率</span>
                        <span className="font-medium text-green-600">{path.completionRate}%</span>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="text-xs text-gray-500 mb-2">技能覆盖：</div>
                      <div className="flex flex-wrap gap-1">
                        {path.skills.map((skill, index) => (
                          <span key={index} className="px-2 py-1 bg-white text-gray-700 rounded text-xs border border-gray-200">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all">
                      开始学习
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 学习资源内容 */}
          {activeTab === 'resources' && (
            <div className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  学习资源
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  精选的编程学习资源，助你高效学习
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <BookOpen className="h-8 w-8 text-blue-500 mr-3" />
                    <h3 className="text-xl font-bold text-gray-900">官方文档</h3>
                  </div>
                  <p className="text-gray-600 mb-4">最权威的技术文档和API参考</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>React文档</span>
                      <span className="text-blue-500">查看</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Python文档</span>
                      <span className="text-blue-500">查看</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>MDN Web文档</span>
                      <span className="text-blue-500">查看</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <FileCode className="h-8 w-8 text-green-500 mr-3" />
                    <h3 className="text-xl font-bold text-gray-900">在线教程</h3>
                  </div>
                  <p className="text-gray-600 mb-4">优质编程教程和学习指南</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>JavaScript基础</span>
                      <span className="text-green-500">学习</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>React入门</span>
                      <span className="text-green-500">学习</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>算法与数据结构</span>
                      <span className="text-green-500">学习</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <Github className="h-8 w-8 text-purple-500 mr-3" />
                    <h3 className="text-xl font-bold text-gray-900">开源项目</h3>
                  </div>
                  <p className="text-gray-600 mb-4">学习优秀的开源项目代码</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>React项目集合</span>
                      <span className="text-purple-500">浏览</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Python项目库</span>
                      <span className="text-purple-500">浏览</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>全栈项目</span>
                      <span className="text-purple-500">浏览</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-500 to-purple-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur text-white px-4 py-2 rounded-full text-sm font-medium">
              <Zap className="h-4 w-4" />
              <span>加入编程社区</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              准备好改变世界了吗？
            </h2>
            
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              加入我们的编程开发社区，与成千上万的开发者一起学习、创造、成长。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg">
                <Code className="mr-2 h-5 w-5" />
                开始编码
              </button>
              <Link 
                href="/community"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-200"
              >
                <Users className="mr-2 h-5 w-5" />
                探索社区
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}