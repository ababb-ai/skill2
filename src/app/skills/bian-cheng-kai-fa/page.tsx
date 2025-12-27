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
  MessageSquare,
  X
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

interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: '初级' | '中级' | '高级';
  participants: number;
  duration: string;
  prize: string;
  tags: string[];
  requirements: string[];
  rewards: string[];
  startDate: string;
  endDate: string;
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

const challenges: Challenge[] = [
  {
    id: '1',
    title: 'React组件设计挑战',
    description: '设计并实现一个复杂的React组件库，展示你的前端技能',
    difficulty: '中级',
    participants: 342,
    duration: '7天',
    prize: '5000积分 + 证书',
    tags: ['React', '组件设计', '前端'],
    requirements: [
      '熟悉React Hooks',
      '了解TypeScript',
      '有组件库开发经验者优先'
    ],
    rewards: [
      '获得5000积分奖励',
      '官方认证证书',
      '作品展示机会',
      '入职推荐机会'
    ],
    startDate: '2024-01-15',
    endDate: '2024-01-22'
  },
  {
    id: '2',
    title: '算法优化大赛',
    description: '优化给定算法的时间复杂度和空间复杂度，挑战极限性能',
    difficulty: '高级',
    participants: 256,
    duration: '14天',
    prize: '10000积分 + 奖杯',
    tags: ['算法', '性能优化', '数据结构'],
    requirements: [
      '扎实的算法基础',
      '熟悉多种编程语言',
      '有ACM经验者优先'
    ],
    rewards: [
      '获得10000积分奖励',
      '定制奖杯',
      '技术分享机会',
      '导师一对一指导'
    ],
    startDate: '2024-01-20',
    endDate: '2024-02-03'
  },
  {
    id: '3',
    title: '全栈项目实战',
    description: '从零开始构建一个完整的全栈应用，包含前后端和数据库',
    difficulty: '中级',
    participants: 189,
    duration: '21天',
    prize: '8000积分 + 实习机会',
    tags: ['全栈', '项目实战', 'Node.js'],
    requirements: [
      '掌握JavaScript/Node.js',
      '了解数据库设计',
      '有项目开发经验'
    ],
    rewards: [
      '获得8000积分奖励',
      '实习机会',
      '项目部署指导',
      '代码评审机会'
    ],
    startDate: '2024-01-25',
    endDate: '2024-02-15'
  }
];

export default function ProgrammingPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'paths' | 'resources'>('overview');
  const [showSkillModal, setShowSkillModal] = useState(false);
  const [showPathModal, setShowPathModal] = useState(false);
  const [showResourceModal, setShowResourceModal] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<any>(null);
  const [selectedPath, setSelectedPath] = useState<any>(null);
  const [selectedResource, setSelectedResource] = useState<any>(null);
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  const [showChallengeDetailModal, setShowChallengeDetailModal] = useState(false);
  const [showChallengeParticipateModal, setShowChallengeParticipateModal] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState<any>(null);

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

              {/* 编程挑战 */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <Trophy className="h-5 w-5 mr-2 text-yellow-500" />
                  编程挑战
                </h3>
                <div className="mb-6">
                  <p className="text-gray-600">参加编程挑战，提升技能水平，赢取丰厚奖励</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {challenges.map((challenge) => (
                    <div key={challenge.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-all hover:border-blue-300">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-gray-900 text-lg">{challenge.title}</h4>
                        <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(challenge.difficulty)}`}>
                          {challenge.difficulty}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{challenge.description}</p>
                      
                      <div className="flex flex-wrap gap-1 mb-4">
                        {challenge.tags.slice(0, 2).map((tag, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="space-y-2 mb-4 text-sm text-gray-600">
                        <div className="flex items-center justify-between">
                          <span>👥 {challenge.participants} 人参与</span>
                          <span>⏱️ {challenge.duration}</span>
                        </div>
                        <div className="flex items-center">
                          <span>🏆 {challenge.prize}</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <button 
                          onClick={() => {
                            setSelectedChallenge(challenge);
                            setShowChallengeModal(true);
                          }}
                          className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all text-sm"
                        >
                          立即挑战
                        </button>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => {
                              setSelectedChallenge(challenge);
                              setShowChallengeDetailModal(true);
                            }}
                            className="flex-1 px-3 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-all text-sm"
                          >
                            查看详情
                          </button>
                          <button 
                            onClick={() => {
                              setSelectedChallenge(challenge);
                              setShowChallengeParticipateModal(true);
                            }}
                            className="flex-1 px-3 py-2 border border-green-500 text-green-600 font-medium rounded-lg hover:bg-green-50 transition-all text-sm"
                          >
                            立即参与
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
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
                      
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedSkill(category);
                          setShowSkillModal(true);
                        }}
                        className="flex items-center text-white font-medium text-sm hover:text-blue-200 transition-colors"
                      >
                        探索技能
                        <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                      </button>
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
                    
                    <button 
                      onClick={() => {
                        setSelectedPath(path);
                        setShowPathModal(true);
                      }}
                      className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all"
                    >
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
                      <button 
                        onClick={() => {
                          setSelectedResource({ name: 'React文档', type: 'documentation', url: 'https://react.dev' });
                          setShowResourceModal(true);
                        }}
                        className="text-blue-500 hover:text-blue-600"
                      >
                        查看
                      </button>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Python文档</span>
                      <button 
                        onClick={() => {
                          setSelectedResource({ name: 'Python文档', type: 'documentation', url: 'https://docs.python.org' });
                          setShowResourceModal(true);
                        }}
                        className="text-blue-500 hover:text-blue-600"
                      >
                        查看
                      </button>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>MDN Web文档</span>
                      <button 
                        onClick={() => {
                          setSelectedResource({ name: 'MDN Web文档', type: 'documentation', url: 'https://developer.mozilla.org' });
                          setShowResourceModal(true);
                        }}
                        className="text-blue-500 hover:text-blue-600"
                      >
                        查看
                      </button>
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
                      <button 
                        onClick={() => {
                          setSelectedResource({ name: 'JavaScript基础', type: 'tutorial', url: '#' });
                          setShowResourceModal(true);
                        }}
                        className="text-green-500 hover:text-green-600"
                      >
                        学习
                      </button>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>React入门</span>
                      <button 
                        onClick={() => {
                          setSelectedResource({ name: 'React入门', type: 'tutorial', url: '#' });
                          setShowResourceModal(true);
                        }}
                        className="text-green-500 hover:text-green-600"
                      >
                        学习
                      </button>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>算法与数据结构</span>
                      <button 
                        onClick={() => {
                          setSelectedResource({ name: '算法与数据结构', type: 'tutorial', url: '#' });
                          setShowResourceModal(true);
                        }}
                        className="text-green-500 hover:text-green-600"
                      >
                        学习
                      </button>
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
                      <button 
                        onClick={() => {
                          setSelectedResource({ name: 'React项目集合', type: 'projects', url: 'https://github.com/topics/react' });
                          setShowResourceModal(true);
                        }}
                        className="text-purple-500 hover:text-purple-600"
                      >
                        浏览
                      </button>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Python项目库</span>
                      <button 
                        onClick={() => {
                          setSelectedResource({ name: 'Python项目库', type: 'projects', url: 'https://github.com/topics/python' });
                          setShowResourceModal(true);
                        }}
                        className="text-purple-500 hover:text-purple-600"
                      >
                        浏览
                      </button>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>全栈项目</span>
                      <button 
                        onClick={() => {
                          setSelectedResource({ name: '全栈项目', type: 'projects', url: 'https://github.com/topics/full-stack' });
                          setShowResourceModal(true);
                        }}
                        className="text-purple-500 hover:text-purple-600"
                      >
                        浏览
                      </button>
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

      {/* 技能探索模态框 */}
      {showSkillModal && selectedSkill && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h3 className="text-lg font-bold text-gray-900">探索 {selectedSkill.name}</h3>
                <p className="text-sm text-gray-600">深入了解这个编程领域</p>
              </div>
              <button
                onClick={() => setShowSkillModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center space-x-3">
                {selectedSkill.icon}
                <div>
                  <h4 className="font-semibold text-lg text-gray-900">{selectedSkill.name}</h4>
                  <p className="text-gray-600">{selectedSkill.description}</p>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-medium text-blue-900 mb-3">热门技术栈</h5>
                <div className="flex flex-wrap gap-2">
                  {selectedSkill.skills.map((skill: string, index: number) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-sm text-gray-500">难度等级</div>
                  <div className="font-medium text-gray-900">适合初学者</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-sm text-gray-500">学习周期</div>
                  <div className="font-medium text-gray-900">3-6个月</div>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-medium text-green-900 mb-2">学习建议</h5>
                <ul className="space-y-1 text-sm text-green-800">
                  <li>• 从基础概念开始，循序渐进</li>
                  <li>• 多实践，多动手编写代码</li>
                  <li>• 参与开源项目积累经验</li>
                  <li>• 加入社区，与其他开发者交流</li>
                </ul>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowSkillModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  关闭
                </button>
                <button
                  onClick={() => {
                    alert(`已开始学习 ${selectedSkill.name}！`);
                    setShowSkillModal(false);
                  }}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  开始学习
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 学习路径模态框 */}
      {showPathModal && selectedPath && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h3 className="text-lg font-bold text-gray-900">开始学习</h3>
                <p className="text-sm text-gray-600">{selectedPath.title}</p>
              </div>
              <button
                onClick={() => setShowPathModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <p className="text-gray-700 mb-4">{selectedPath.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-sm text-gray-500">学习时长</div>
                    <div className="font-medium text-gray-900">{selectedPath.duration}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-sm text-gray-500">课程模块</div>
                    <div className="font-medium text-gray-900">{selectedPath.modules} 个</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-sm text-gray-500">学习人数</div>
                    <div className="font-medium text-gray-900">{selectedPath.enrolledUsers.toLocaleString()} 人</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-sm text-gray-500">完成率</div>
                    <div className="font-medium text-green-600">{selectedPath.completionRate}%</div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 mb-4">
                  <h5 className="font-medium text-blue-900 mb-3">技能覆盖</h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedPath.skills.map((skill: string, index: number) => (
                      <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-yellow-50 rounded-lg p-4">
                  <h5 className="font-medium text-yellow-900 mb-2">学习计划</h5>
                  <div className="space-y-2 text-sm text-yellow-800">
                    <div>• 第1-2周：基础概念和环境搭建</div>
                    <div>• 第3-6周：核心技能学习</div>
                    <div>• 第7-10周：项目实践</div>
                    <div>• 第11-12周：进阶技巧和优化</div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowPathModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  再考虑一下
                </button>
                <button
                  onClick={() => {
                    alert(`已开始学习路径：${selectedPath.title}`);
                    setShowPathModal(false);
                  }}
                  className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  确认开始
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 学习资源模态框 */}
      {showResourceModal && selectedResource && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h3 className="text-lg font-bold text-gray-900">查看资源</h3>
                <p className="text-sm text-gray-600">{selectedResource.name}</p>
              </div>
              <button
                onClick={() => setShowResourceModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center space-x-3">
                {selectedResource.type === 'documentation' && <BookOpen className="h-8 w-8 text-blue-500" />}
                {selectedResource.type === 'tutorial' && <FileCode className="h-8 w-8 text-green-500" />}
                {selectedResource.type === 'projects' && <Github className="h-8 w-8 text-purple-500" />}
                <div>
                  <h4 className="font-semibold text-lg text-gray-900">{selectedResource.name}</h4>
                  <p className="text-gray-600 capitalize">{selectedResource.type}</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h5 className="font-medium text-gray-900 mb-2">资源简介</h5>
                {selectedResource.type === 'documentation' && (
                  <p className="text-sm text-gray-700">
                    官方文档是学习的最佳资源，包含最权威、最准确的技术信息，适合深入学习和参考。
                  </p>
                )}
                {selectedResource.type === 'tutorial' && (
                  <p className="text-sm text-gray-700">
                    系统化的教程帮助你循序渐进地掌握技能，包含理论讲解和实际练习。
                  </p>
                )}
                {selectedResource.type === 'projects' && (
                  <p className="text-sm text-gray-700">
                    通过学习优秀的开源项目，了解实际应用场景和最佳实践，提升实战能力。
                  </p>
                )}
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-medium text-blue-900 mb-2">学习建议</h5>
                <ul className="space-y-1 text-sm text-blue-800">
                  <li>• 制定学习计划，保持持续性</li>
                  <li>• 结合实践，理论联系实际</li>
                  <li>• 做好笔记，方便复习回顾</li>
                  <li>• 遇到问题时积极寻求帮助</li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-medium text-green-900 mb-2">预计学习时间</h5>
                <div className="text-sm text-green-800">
                  根据个人基础，预计需要 {selectedResource.type === 'documentation' ? '1-2周' : selectedResource.type === 'tutorial' ? '2-4周' : '3-6周'} 系统学习
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowResourceModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  关闭
                </button>
                <button
                  onClick={() => {
                    if (selectedResource.url && selectedResource.url !== '#') {
                      window.open(selectedResource.url, '_blank');
                    } else {
                      alert('资源链接暂时不可用');
                    }
                    setShowResourceModal(false);
                  }}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  {selectedResource.type === 'projects' ? '浏览项目' : selectedResource.type === 'tutorial' ? '开始学习' : '查看文档'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 立即挑战模态框 */}
      {showChallengeModal && selectedChallenge && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h3 className="text-lg font-bold text-gray-900">立即挑战</h3>
                <p className="text-sm text-gray-600">{selectedChallenge.title}</p>
              </div>
              <button
                onClick={() => setShowChallengeModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="text-center space-y-3">
                <Trophy className="h-16 w-16 text-yellow-500 mx-auto" />
                <h4 className="text-2xl font-bold text-gray-900">准备好接受挑战了吗？</h4>
                <p className="text-gray-600">这将是一次提升技能的绝佳机会！</p>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-medium text-blue-900 mb-2">挑战信息</h5>
                <div className="space-y-2 text-sm text-blue-800">
                  <div>• 挑战名称：{selectedChallenge.title}</div>
                  <div>• 难度等级：{selectedChallenge.difficulty}</div>
                  <div>• 挑战时长：{selectedChallenge.duration}</div>
                  <div>• 奖励：{selectedChallenge.prize}</div>
                </div>
              </div>

              <div className="bg-yellow-50 rounded-lg p-4">
                <h5 className="font-medium text-yellow-900 mb-2">挑战须知</h5>
                <ul className="space-y-1 text-sm text-yellow-800">
                  <li>• 确认参与后无法退出，请认真考虑</li>
                  <li>• 需要在规定时间内完成挑战任务</li>
                  <li>• 提交的作品将进行公开评审</li>
                  <li>• 优秀作品将获得额外奖励</li>
                </ul>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowChallengeModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  再想想
                </button>
                <button
                  onClick={() => {
                    alert(`已接受挑战：${selectedChallenge.title}！\n请准备开始你的挑战之旅！`);
                    setShowChallengeModal(false);
                  }}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all"
                >
                  确认挑战
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 查看详情模态框 */}
      {showChallengeDetailModal && selectedChallenge && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h3 className="text-lg font-bold text-gray-900">挑战详情</h3>
                <p className="text-sm text-gray-600">{selectedChallenge.title}</p>
              </div>
              <button
                onClick={() => setShowChallengeDetailModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <h4 className="font-semibold text-lg text-gray-900 mb-2">挑战描述</h4>
                <p className="text-gray-700">{selectedChallenge.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-sm text-gray-500">难度等级</div>
                  <div className="font-medium text-gray-900">{selectedChallenge.difficulty}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-sm text-gray-500">挑战时长</div>
                  <div className="font-medium text-gray-900">{selectedChallenge.duration}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-sm text-gray-500">参与人数</div>
                  <div className="font-medium text-gray-900">{selectedChallenge.participants} 人</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-sm text-gray-500">开始时间</div>
                  <div className="font-medium text-gray-900">{selectedChallenge.startDate}</div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-medium text-blue-900 mb-3">技术标签</h5>
                <div className="flex flex-wrap gap-2">
                  {selectedChallenge.tags.map((tag: string, index: number) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-orange-50 rounded-lg p-4">
                <h5 className="font-medium text-orange-900 mb-3">参与要求</h5>
                <ul className="space-y-1 text-sm text-orange-800">
                  {selectedChallenge.requirements.map((req: string, index: number) => (
                    <li key={index}>• {req}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-medium text-green-900 mb-3">挑战奖励</h5>
                <ul className="space-y-1 text-sm text-green-800">
                  {selectedChallenge.rewards.map((reward: string, index: number) => (
                    <li key={index}>• {reward}</li>
                  ))}
                </ul>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowChallengeDetailModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  关闭
                </button>
                <button
                  onClick={() => {
                    setShowChallengeDetailModal(false);
                    setSelectedChallenge(selectedChallenge);
                    setShowChallengeParticipateModal(true);
                  }}
                  className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  立即参与
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 立即参与模态框 */}
      {showChallengeParticipateModal && selectedChallenge && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h3 className="text-lg font-bold text-gray-900">立即参与</h3>
                <p className="text-sm text-gray-600">{selectedChallenge.title}</p>
              </div>
              <button
                onClick={() => setShowChallengeParticipateModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="text-center space-y-3">
                <Zap className="h-12 w-12 text-yellow-500 mx-auto" />
                <h4 className="text-xl font-bold text-gray-900">确认参与挑战</h4>
                <p className="text-gray-600">填写基本信息后即可开始挑战之旅</p>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-medium text-blue-900 mb-2">挑战信息确认</h5>
                <div className="space-y-2 text-sm text-blue-800">
                  <div>• 挑战：{selectedChallenge.title}</div>
                  <div>• 时长：{selectedChallenge.duration}</div>
                  <div>• 奖励：{selectedChallenge.prize}</div>
                  <div>• 截止时间：{selectedChallenge.endDate}</div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h5 className="font-medium text-gray-900 mb-3">参赛信息</h5>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-600 block mb-1">真实姓名</label>
                    <input 
                      type="text" 
                      placeholder="请输入真实姓名"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 block mb-1">联系方式</label>
                    <input 
                      type="text" 
                      placeholder="请输入手机号或邮箱"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 block mb-1">技术水平</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>请选择</option>
                      <option>初级</option>
                      <option>中级</option>
                      <option>高级</option>
                      <option>专家</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 rounded-lg p-4">
                <h5 className="font-medium text-yellow-900 mb-2">参赛须知</h5>
                <div className="space-y-1 text-sm text-yellow-800">
                  <div>• 提交信息后将收到参赛确认邮件</div>
                  <div>• 请确保所填信息真实有效</div>
                  <div>• 挑战期间请保持联系方式畅通</div>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowChallengeParticipateModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    alert(`恭喜！你已成功参与挑战：${selectedChallenge.title}\n请查收确认邮件，准备开始挑战！`);
                    setShowChallengeParticipateModal(false);
                  }}
                  className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  确认参与
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}