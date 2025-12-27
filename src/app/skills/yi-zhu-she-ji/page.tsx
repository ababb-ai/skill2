"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Palette, 
  Brush, 
  Camera, 
  PenTool, 
  Image, 
  Layers, 
  Eye, 
  Heart,
  MessageCircle,
  ArrowRight,
  Search,
  Filter,
  BookOpen,
  Star,
  Award,
  Target,
  Play,
  Users,
  Clock,
  TrendingUp,
  Zap,
  Lightbulb,
  BarChart3,
  Download,
  Share2,
  Bookmark
} from "lucide-react";
import CategorySkillsModal from "@/components/art/CategorySkillsModal";

interface ArtSkill {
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

interface ArtProject {
  id: string;
  title: string;
  author: string;
  avatar: string;
  description: string;
  skill: string;
  likes: number;
  comments: number;
  views: number;
  imageUrl: string;
  technique: string;
  createdAt: string;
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

const artCategories = [
  {
    id: 'painting',
    name: '传统绘画',
    icon: <Brush className="h-6 w-6" />,
    description: '水彩画、油画、素描等传统艺术形式',
    color: 'from-purple-500 to-purple-600',
    skills: ['水彩画', '油画', '素描', '彩铅', '国画', '版画']
  },
  {
    id: 'digital',
    name: '数字艺术',
    icon: <PenTool className="h-6 w-6" />,
    description: '数字绘画、概念设计、角色设计',
    color: 'from-blue-500 to-blue-600',
    skills: ['Photoshop', 'Illustrator', 'Procreate', 'SAI', 'CSP', 'Blender绘画']
  },
  {
    id: 'design',
    name: '设计创意',
    icon: <Layers className="h-6 w-6" />,
    description: '平面设计、UI设计、品牌设计',
    color: 'from-green-500 to-green-600',
    skills: ['UI设计', '平面设计', '品牌设计', '包装设计', '海报设计', 'LOGO设计']
  },
  {
    id: 'photography',
    name: '摄影艺术',
    icon: <Camera className="h-6 w-6" />,
    description: '人像摄影、风光摄影、后期处理',
    color: 'from-orange-500 to-orange-600',
    skills: ['人像摄影', '风光摄影', '街拍摄影', '后期调色', '构图技巧', '灯光运用']
  },
  {
    id: 'illustration',
    name: '插画创作',
    icon: <Image className="h-6 w-6" />,
    description: '商业插画、儿童插画、绘本创作',
    color: 'from-pink-500 to-pink-600',
    skills: ['儿童插画', '商业插画', '绘本创作', '角色设计', '场景插画', '版式设计']
  },
  {
    id: 'craft',
    name: '手工艺术',
    icon: <Heart className="h-6 w-6" />,
    description: '陶艺、编织、手工制作',
    color: 'from-indigo-500 to-indigo-600',
    skills: ['陶艺制作', '手工编织', '纸艺', '金工', '木工', '综合材料']
  }
];

const featuredSkills: ArtSkill[] = [
  {
    id: 'watercolor',
    name: '水彩画',
    category: 'painting',
    icon: <Brush className="h-5 w-5" />,
    description: '色彩透明、技法丰富的传统绘画形式，适合表现光影效果',
    difficulty: '初级',
    avgLearningTime: '2-4个月',
    totalUsers: 3456,
    trending: true,
    projects: 567,
    tags: ['传统绘画', '色彩', '透明技法'],
    relatedSkills: ['素描', '彩铅', '国画']
  },
  {
    id: 'ui-design',
    name: 'UI设计',
    category: 'design',
    icon: <Layers className="h-5 w-5" />,
    description: '用户界面设计，创造美观实用的数字产品界面',
    difficulty: '中级',
    avgLearningTime: '4-6个月',
    totalUsers: 2890,
    trending: true,
    projects: 423,
    tags: ['界面设计', '用户体验', '软件'],
    relatedSkills: ['Photoshop', 'Illustrator', 'Figma']
  },
  {
    id: 'procreate',
    name: 'Procreate绘画',
    category: 'digital',
    icon: <PenTool className="h-5 w-5" />,
    description: 'iPad数字绘画利器，支持压感和多种画笔',
    difficulty: '初级',
    avgLearningTime: '1-2个月',
    totalUsers: 2103,
    trending: true,
    projects: 389,
    tags: ['数字绘画', 'iPad', '便携'],
    relatedSkills: ['数字插画', '角色设计', '概念设计']
  },
  {
    id: 'photography',
    name: '摄影后期',
    category: 'photography',
    icon: <Camera className="h-5 w-5" />,
    description: '照片调色修图，提升照片质量和艺术效果',
    difficulty: '中级',
    avgLearningTime: '2-3个月',
    totalUsers: 1876,
    trending: true,
    projects: 298,
    tags: ['后期处理', '调色', '修图'],
    relatedSkills: ['摄影技巧', 'Lightroom', 'Photoshop']
  }
];

const featuredProjects: ArtProject[] = [
  {
    id: '1',
    title: '梦幻水彩风景',
    author: '艺小雨',
    avatar: '🎨',
    description: '运用湿画法创作的水彩风景画，表现晨雾中的山景，色彩层次丰富',
    skill: '水彩画',
    likes: 456,
    comments: 89,
    views: 2340,
    imageUrl: '/api/placeholder/400/300',
    technique: '水彩湿画法',
    createdAt: '1天前',
    featured: true
  },
  {
    id: '2',
    title: '现代UI界面设计',
    author: '设计小王',
    avatar: '💻',
    description: '为金融APP设计的用户界面，简洁现代，注重用户体验和视觉层次',
    skill: 'UI设计',
    likes: 389,
    comments: 67,
    views: 1890,
    imageUrl: '/api/placeholder/400/300',
    technique: 'Figma设计',
    createdAt: '2天前',
    featured: true
  },
  {
    id: '3',
    title: 'Procreate角色插画',
    author: '数字画家',
    avatar: '🖌️',
    description: '使用Procreate创作的奇幻角色插画，色彩鲜艳，造型独特',
    skill: 'Procreate绘画',
    likes: 334,
    comments: 45,
    views: 1567,
    imageUrl: '/api/placeholder/400/300',
    technique: '数字绘画',
    createdAt: '3天前',
    featured: true
  }
];

const learningPaths: LearningPath[] = [
  {
    id: '1',
    title: '水彩画基础入门',
    description: '从基础技法到完整作品创作，掌握水彩画的核心技能',
    duration: '3个月',
    difficulty: '初级',
    skills: ['水彩基础', '色彩理论', '构图技巧', '湿画法', '干画法'],
    enrolledUsers: 1234,
    completionRate: 82,
    modules: 10
  },
  {
    id: '2',
    title: 'UI设计师养成',
    description: '系统学习UI设计，从基础到专业，成为UI设计专家',
    duration: '6个月',
    difficulty: '中级',
    skills: ['设计基础', '色彩搭配', '排版设计', '用户体验', '软件技能'],
    enrolledUsers: 987,
    completionRate: 75,
    modules: 15
  },
  {
    id: '3',
    title: '数字插画创作',
    description: '掌握数字绘画技巧，创作商业级插画作品',
    duration: '4个月',
    difficulty: '中级',
    skills: ['数字绘画基础', '角色设计', '场景创作', '商业插画', '作品集制作'],
    enrolledUsers: 756,
    completionRate: 78,
    modules: 12
  }
];

export default function ArtDesignPage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [likedProjects, setLikedProjects] = useState<Set<string>>(new Set());
  const [savedProjects, setSavedProjects] = useState<Set<string>>(new Set());
  const [filteredSkills, setFilteredSkills] = useState(featuredSkills);
  const [filteredProjects, setFilteredProjects] = useState(featuredProjects);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [selectedCategoryForModal, setSelectedCategoryForModal] = useState<typeof artCategories[0] | null>(null);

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

  const handleSaveProject = (projectId: string) => {
    setSavedProjects(prev => {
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

  const handleExploreSkills = (category: typeof artCategories[0]) => {
    setSelectedCategoryForModal(category);
    setShowCategoryModal(true);
  };

  const handleStartLearning = (pathId: string) => {
    router.push(`/art-learning/${pathId}`);
  };

  const handleViewArtworkDetails = (artworkId: string) => {
    router.push(`/artwork/${artworkId}`);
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
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-pink-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 to-pink-400/10" />
        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium">
              <Palette className="h-4 w-4" />
              <span>艺术设计技能探索</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                艺术设计
                <br />
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                  创意社区
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                探索传统绘画到数字设计的艺术世界，分享创意作品，与艺术爱好者共同成长
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索艺术技能、作品或技术..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-purple-500">8,930</div>
                <div className="text-sm text-gray-600 mt-1">创作者</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-pink-500">3,456</div>
                <div className="text-sm text-gray-600 mt-1">艺术作品</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-blue-500">18</div>
                <div className="text-sm text-gray-600 mt-1">艺术类型</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-green-500">267</div>
                <div className="text-sm text-gray-600 mt-1">教程课程</div>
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
              艺术设计分类
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              选择你感兴趣的艺术领域，开始创意之旅
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => handleCategoryClick('all')}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              全部技能
            </button>
            {artCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all flex items-center space-x-2 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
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
            {artCategories.map((category) => (
              <div
                key={category.id}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-90 group-hover:opacity-100 transition-opacity`} />
                
                <div className="relative p-6 text-white">
                  <div className="flex items-center mb-4">
                    {category.icon}
                    <h3 className="text-xl font-bold ml-3">{category.name}</h3>
                  </div>
                  <p className="text-white/90 text-sm mb-4">{category.description}</p>
                  
                  <div className="mb-4">
                    <div className="text-xs text-white/80 mb-2">热门技能：</div>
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
                      handleExploreSkills(category);
                    }}
                    className="flex items-center text-white font-medium text-sm hover:underline"
                  >
                    探索技能
                    <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </button>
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
              热门艺术技能
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              学习最受欢迎的艺术技能，提升创意表达能力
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
                  <div className="flex items-center text-purple-500">
                    <Users className="h-4 w-4 mr-1" />
                    {skill.totalUsers.toLocaleString()}
                  </div>
                  <div className="flex items-center text-blue-500">
                    <Eye className="h-4 w-4 mr-1" />
                    {skill.projects}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1">
                  {skill.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-purple-50 text-purple-700 rounded text-xs">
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
              精心设计的学习路线，助你系统掌握艺术技能
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {learningPaths.map((path) => (
              <div key={path.id} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(path.difficulty)}`}>
                    {path.difficulty}
                  </span>
                  <div className="text-purple-500">
                    <BookOpen className="h-5 w-5" />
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
                  onClick={() => handleStartLearning(path.id)}
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
                >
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
              精选艺术作品
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              来自社区的优秀艺术作品，学习创作技巧，获得灵感启发
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                {/* Project Image */}
                <div className="relative h-48 bg-gray-200">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  {project.featured && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-medium rounded-full">
                      精选
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">
                      {project.skill}
                    </span>
                    <span className="text-xs text-gray-500">{project.createdAt}</span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{project.description}</p>

                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-sm mr-2">
                      {project.avatar}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{project.author}</div>
                      <div className="text-xs text-gray-500">{project.technique}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm mb-4">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => handleLikeProject(project.id)}
                        className={`flex items-center space-x-1 transition-colors ${
                          likedProjects.has(project.id) ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                        }`}
                      >
                        <Heart className={`h-4 w-4 ${likedProjects.has(project.id) ? 'fill-current' : ''}`} />
                        <span>{project.likes}</span>
                      </button>
                      <div className="flex items-center space-x-1 text-gray-500">
                        <MessageCircle className="h-4 w-4" />
                        <span>{project.comments}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-500">
                        <Eye className="h-4 w-4" />
                        <span>{project.views}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleSaveProject(project.id)}
                      className={`transition-colors ${
                        savedProjects.has(project.id) ? 'text-blue-500' : 'text-gray-500 hover:text-blue-500'
                      }`}
                    >
                      <Bookmark className={`h-4 w-4 ${savedProjects.has(project.id) ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="flex space-x-2">
                    <button 
                      onClick={() => handleViewArtworkDetails(project.id)}
                      className="flex-1 py-2 border border-purple-500 text-purple-500 rounded-lg hover:bg-purple-50 transition-colors text-sm font-medium"
                    >
                      查看详情
                    </button>
                    <button className="p-2 border border-gray-300 text-gray-500 rounded-lg hover:bg-gray-50 transition-colors">
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-500 to-pink-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur text-white px-4 py-2 rounded-full text-sm font-medium">
              <Zap className="h-4 w-4" />
              <span>加入艺术社区</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              准备好释放你的创意了吗？
            </h2>
            
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              加入我们的艺术设计社区，与成千上万的创作者一起学习、分享、成长。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center px-8 py-4 bg-white text-purple-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg">
                <Play className="mr-2 h-5 w-5" />
                开始创作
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

      {/* Category Skills Modal */}
      {selectedCategoryForModal && (
        <CategorySkillsModal
          isOpen={showCategoryModal}
          onClose={() => setShowCategoryModal(false)}
          category={selectedCategoryForModal}
        />
      )}
    </div>
  );
}