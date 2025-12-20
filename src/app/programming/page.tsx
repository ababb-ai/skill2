"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Code2, 
  Database, 
  Smartphone, 
  Cloud, 
  Globe, 
  Shield, 
  Palette, 
  Terminal,
  Users, 
  Clock, 
  TrendingUp, 
  Star, 
  Award, 
  Target, 
  Play,
  Heart,
  MessageCircle,
  ArrowRight,
  Search,
  Filter,
  BookOpen,
  Github,
  Zap,
  GitBranch,
  Cpu,
  Bug,
  Lightbulb,
  BarChart3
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

interface Project {
  id: string;
  title: string;
  author: string;
  avatar: string;
  description: string;
  skill: string;
  likes: number;
  comments: number;
  stars: number;
  forks: number;
  language: string;
  updatedAt: string;
  featured: boolean;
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

const featuredProjects: Project[] = [
  {
    id: '1',
    title: 'React电商管理平台',
    author: '张小明',
    avatar: '👨‍💻',
    description: '基于React和TypeScript的现代化电商管理后台，包含商品管理、订单处理、数据分析等功能',
    skill: 'React',
    likes: 234,
    comments: 45,
    stars: 156,
    forks: 23,
    language: 'TypeScript',
    updatedAt: '2天前',
    featured: true
  },
  {
    id: '2',
    title: 'Python数据分析工具',
    author: '李数据',
    avatar: '👩‍💻',
    description: '使用Python开发的数据清洗和分析工具，支持多种数据源导入和可视化展示',
    skill: 'Python',
    likes: 189,
    comments: 32,
    stars: 98,
    forks: 15,
    language: 'Python',
    updatedAt: '3天前',
    featured: true
  },
  {
    id: '3',
    title: 'Flutter社交应用',
    author: '王移动',
    avatar: '👨‍💻',
    description: '跨平台社交应用，支持iOS和Android，实现即时通讯、动态发布等核心功能',
    skill: 'Flutter',
    likes: 167,
    comments: 28,
    stars: 89,
    forks: 12,
    language: 'Dart',
    updatedAt: '5天前',
    featured: true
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
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [likedProjects, setLikedProjects] = useState<Set<string>>(new Set());
  const [filteredSkills, setFilteredSkills] = useState(featuredSkills);
  const [filteredProjects, setFilteredProjects] = useState(featuredProjects);

  useEffect(() => {
    let skills = featuredSkills;
    let projects = featuredProjects;

    if (selectedCategory !== 'all') {
      skills = skills.filter(skill => skill.category === selectedCategory);
      projects = projects.filter(project => {
        const skill = featuredSkills.find(s => s.name === project.skill);
        return skill?.category === selectedCategory;
      });
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      skills = skills.filter(skill => 
        skill.name.toLowerCase().includes(query) ||
        skill.description.toLowerCase().includes(query) ||
        skill.tags.some(tag => tag.toLowerCase().includes(query))
      );
      projects = projects.filter(project =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.skill.toLowerCase().includes(query)
      );
    }

    setFilteredSkills(skills);
    setFilteredProjects(projects);
  }, [selectedCategory, searchQuery]);

  const handleLikeProject = (projectId: string) => {
    setLikedProjects(prev => {
      const newSet = new Set(prev);
      if (newSet.has(projectId)) {
        newSet.delete(projectId);
      } else {
        newSet.add(projectId);
      }
      return newSet;
    });
  };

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
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-purple-400/10" />
        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
              <Code2 className="h-4 w-4" />
              <span>编程技能探索</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                编程技能
                <br />
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                  成长社区
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                探索前端、后端、移动开发等技术栈，分享项目经验，与技术社区一起成长
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索编程技能、项目或技术栈..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-blue-500">15,420</div>
                <div className="text-sm text-gray-600 mt-1">活跃学习者</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-purple-500">2,345</div>
                <div className="text-sm text-gray-600 mt-1">开源项目</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-green-500">28</div>
                <div className="text-sm text-gray-600 mt-1">技术栈</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-orange-500">456</div>
                <div className="text-sm text-gray-600 mt-1">学习路径</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              编程技能分类
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              选择你感兴趣的技术领域，开始学习之旅
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => handleCategoryClick('all')}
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
                onClick={() => handleCategoryClick(category.id)}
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
      </section>

      {/* Featured Skills */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              热门编程技能
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              学习最受欢迎的编程技术，提升职业竞争力
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer p-6"
                onClick={() => handleSkillClick(skill.id)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {skill.icon}
                    <h3 className="font-bold text-gray-900">{skill.name}</h3>
                  </div>
                  {skill.trending && (
                    <div className="flex items-center text-red-500 text-sm">
                      <TrendingUp className="h-4 w-4" />
                      热门
                    </div>
                  )}
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{skill.description}</p>
                
                <div className="flex items-center justify-between text-sm mb-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(skill.difficulty)}`}>
                    {skill.difficulty}
                  </span>
                  <span className="text-gray-500">{skill.avgLearningTime}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-blue-500">
                    <Users className="h-4 w-4 mr-1" />
                    {skill.totalUsers.toLocaleString()}
                  </div>
                  <div className="flex items-center text-green-500">
                    <Github className="h-4 w-4 mr-1" />
                    {skill.projects}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1">
                  {skill.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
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
      </section>

      {/* Featured Projects */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              代码分享展示
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              来自社区的优秀代码项目，学习最佳实践，提升编程技能
            </p>
          </div>

          <CodeShowcase />
        </div>
      </section>

      {/* Skill Progress Tracking */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              技能进度追踪
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              可视化学习进度，跟踪技能成长，设定目标并达成成就
            </p>
          </div>

          <SkillProgress />
        </div>
      </section>

      {/* Community Interaction */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              社区互动交流
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              与其他开发者交流经验，分享学习心得，共同成长进步
            </p>
          </div>

          <CommunityInteraction />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-500 to-purple-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur text-white px-4 py-2 rounded-full text-sm font-medium">
              <Zap className="h-4 w-4" />
              <span>加入技术社区</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              准备好成为下一个编程大神了吗？
            </h2>
            
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              加入我们的编程技能社区，与成千上万的开发者一起学习、分享、成长。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg">
                <Play className="mr-2 h-5 w-5" />
                开始学习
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