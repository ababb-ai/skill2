"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Music, 
  Guitar, 
  Piano, 
  Mic, 
  Drum,
  Headphones,
  TrendingUp,
  MessageSquare,
  Target,
  Lightbulb,
  Star,
  Users,
  Clock,
  Search,
  Filter,
  Heart,
  MessageCircle,
  Eye,
  Share2,
  Bookmark,
  ArrowRight,
  Zap,
  Award,
  BarChart3,
  Download,
  CheckCircle,
  AlertCircle,
  Info,
  RefreshCw,
  Play,
  Volume2,
  Music2
} from "lucide-react";

interface MusicSkill {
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

interface MusicProject {
  id: string;
  title: string;
  author: string;
  avatar: string;
  description: string;
  skill: string;
  likes: number;
  comments: number;
  views: number;
  audioUrl?: string;
  genre: string;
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

const musicCategories = [
  {
    id: 'classical',
    name: '古典乐器',
    icon: <Piano className="h-6 w-6" />,
    description: '钢琴、小提琴、古筝等古典乐器演奏',
    color: 'from-purple-500 to-purple-600',
    skills: ['钢琴', '小提琴', '大提琴', '古筝', '二胡', '竖琴', '长笛']
  },
  {
    id: 'modern',
    name: '现代乐器',
    icon: <Guitar className="h-6 w-6" />,
    description: '吉他、贝斯、架子鼓等现代乐器演奏',
    color: 'from-blue-500 to-blue-600',
    skills: ['吉他', '电吉他', '贝斯', '架子鼓', '萨克斯', '电子琴', 'MIDI键盘']
  },
  {
    id: 'vocal',
    name: '声乐演唱',
    icon: <Mic className="h-6 w-6" />,
    description: '流行、美声、民族等声乐技巧',
    color: 'from-green-500 to-green-600',
    skills: ['流行唱法', '美声唱法', '民族唱法', '声乐基础', '合唱技巧', '音乐剧演唱']
  },
  {
    id: 'production',
    name: '音乐制作',
    icon: <Headphones className="h-6 w-6" />,
    description: '编曲、混音、音乐制作技术',
    color: 'from-orange-500 to-orange-600',
    skills: ['音乐编曲', '混音技术', '母带处理', 'DAW操作', '电子音乐制作', '影视配乐']
  },
  {
    id: 'theory',
    name: '音乐理论',
    icon: <Music2 className="h-6 w-6" />,
    description: '乐理、和声、曲式等音乐基础知识',
    color: 'from-red-500 to-red-600',
    skills: ['基础乐理', '和声学', '曲式分析', '视唱练耳', '音乐史', '作曲技法']
  },
  {
    id: 'traditional',
    name: '传统音乐',
    icon: <Drum className="h-6 w-6" />,
    description: '民族乐器、传统音乐文化传承',
    color: 'from-pink-500 to-pink-600',
    skills: ['民族乐器', '传统戏曲', '民间音乐', '世界音乐', '民族声乐', '器乐合奏']
  }
];

const featuredSkills: MusicSkill[] = [
  {
    id: 'piano',
    name: '钢琴演奏',
    category: 'classical',
    icon: <Piano className="h-5 w-5" />,
    description: '从基础指法到复杂曲目，系统学习钢琴演奏技巧',
    difficulty: '初级',
    avgLearningTime: '6-12个月',
    totalUsers: 4567,
    trending: true,
    projects: 789,
    tags: ['钢琴', '古典音乐', '指法训练'],
    relatedSkills: ['音乐理论', '视唱练耳', '音乐制作']
  },
  {
    id: 'guitar',
    name: '吉他演奏',
    category: 'modern',
    icon: <Guitar className="h-5 w-5" />,
    description: '民谣吉他、电吉他演奏技巧，和弦到独奏全面掌握',
    difficulty: '初级',
    avgLearningTime: '4-8个月',
    totalUsers: 3234,
    trending: true,
    projects: 656,
    tags: ['吉他', '弹唱', '指弹'],
    relatedSkills: ['音乐理论', '声乐', '乐队合作']
  },
  {
    id: 'vocal',
    name: '流行演唱',
    category: 'vocal',
    icon: <Mic className="h-5 w-5" />,
    description: '流行歌曲演唱技巧，发声方法到舞台表现力',
    difficulty: '中级',
    avgLearningTime: '3-6个月',
    totalUsers: 2890,
    trending: true,
    projects: 445,
    tags: ['声乐', '流行音乐', '演唱技巧'],
    relatedSkills: ['音乐理论', '钢琴基础', '舞台表演']
  },
  {
    id: 'music-production',
    name: '音乐制作',
    category: 'production',
    icon: <Headphones className="h-5 w-5" />,
    description: '使用DAW进行音乐编曲、混音、母带处理',
    difficulty: '高级',
    avgLearningTime: '8-15个月',
    totalUsers: 1678,
    trending: true,
    projects: 234,
    tags: ['编曲', '混音', 'DAW'],
    relatedSkills: ['音乐理论', '乐器演奏', '录音技术']
  }
];

const featuredProjects: MusicProject[] = [
  {
    id: '1',
    title: '《卡农》钢琴演奏',
    author: '钢琴小达人',
    avatar: '🎹',
    description: '帕赫贝尔《D大调卡农》钢琴演奏，演奏流畅，情感丰富',
    skill: '钢琴演奏',
    likes: 567,
    comments: 89,
    views: 3456,
    audioUrl: '/api/audio/canon.mp3',
    genre: '古典音乐',
    createdAt: '2天前',
    featured: true
  },
  {
    id: '2',
    title: '《成都》吉他弹唱',
    author: '吉他诗人',
    avatar: '🎸',
    description: '赵雷《成都》吉他弹唱，和弦准确，声线温暖',
    skill: '吉他演奏',
    likes: 423,
    comments: 67,
    views: 2340,
    audioUrl: '/api/audio/chengdu.mp3',
    genre: '民谣',
    createdAt: '3天前',
    featured: true
  },
  {
    id: '3',
    title: '《光年之外》翻唱',
    author: '音乐梦想家',
    avatar: '🎤',
    description: '邓紫棋《光年之外》翻唱，高音稳定，感情投入',
    skill: '流行演唱',
    likes: 389,
    comments: 45,
    views: 1890,
    audioUrl: '/api/audio/guangnian.mp3',
    genre: '流行音乐',
    createdAt: '5天前',
    featured: true
  }
];

const learningPaths: LearningPath[] = [
  {
    id: '1',
    title: '钢琴基础入门',
    description: '从零开始学习钢琴，掌握基础演奏技巧和乐理知识',
    duration: '6个月',
    difficulty: '初级',
    skills: ['基础乐理', '手指练习', '简单曲目', '视奏训练', '节奏训练'],
    enrolledUsers: 1567,
    completionRate: 78,
    modules: 12
  },
  {
    id: '2',
    title: '吉他弹唱进阶',
    description: '掌握吉他弹唱技巧，能够独立演奏流行歌曲',
    duration: '4个月',
    difficulty: '中级',
    skills: ['和弦进阶', '指弹技巧', '节奏型训练', '演唱配合', '曲目积累'],
    enrolledUsers: 987,
    completionRate: 75,
    modules: 10
  },
  {
    id: '3',
    title: '流行声乐系统训练',
    description: '系统学习流行演唱技巧，提升演唱水平和表现力',
    duration: '5个月',
    difficulty: '中级',
    skills: ['发声基础', '呼吸技巧', '音域拓展', '情感表达', '台风训练'],
    enrolledUsers: 756,
    completionRate: 82,
    modules: 15
  }
];

export default function MusicPage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [likedProjects, setLikedProjects] = useState<Set<string>>(new Set());
  const [savedProjects, setSavedProjects] = useState<Set<string>>(new Set());
  const [filteredSkills, setFilteredSkills] = useState(featuredSkills);
  const [filteredProjects, setFilteredProjects] = useState(featuredProjects);
  const [isPlaying, setIsPlaying] = useState<string | null>(null);
  const [showExploreModal, setShowExploreModal] = useState(false);
  const [exploreCategory, setExploreCategory] = useState<typeof musicCategories[0] | null>(null);
  const [enrolledPaths, setEnrolledPaths] = useState<Set<string>>(new Set());
  const [showStartLearningModal, setShowStartLearningModal] = useState(false);
  const [selectedPath, setSelectedPath] = useState<LearningPath | null>(null);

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

  const handleExploreCategory = (categoryId: string) => {
    const category = musicCategories.find(cat => cat.id === categoryId);
    if (category) {
      setExploreCategory(category);
      setShowExploreModal(true);
    }
  };

  const handlePlayAudio = (projectId: string) => {
    if (isPlaying === projectId) {
      setIsPlaying(null);
    } else {
      setIsPlaying(projectId);
    }
  };

  const handleStartLearning = (path: LearningPath) => {
    setSelectedPath(path);
    setShowStartLearningModal(true);
  };

  const handleEnrollPath = () => {
    if (selectedPath) {
      setEnrolledPaths(prev => new Set(prev).add(selectedPath.id));
      setShowStartLearningModal(false);
      setSelectedPath(null);
    }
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
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 to-blue-400/10" />
        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
              <Music className="h-4 w-4" />
              <span>音乐乐器技能探索</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                音乐乐器
                <br />
                <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">
                  艺术社区
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                从古典到现代，从演奏到制作，探索音乐的无限可能，与音乐爱好者共同成长
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索音乐技能、作品或技巧..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-green-500">6,780</div>
                <div className="text-sm text-gray-600 mt-1">音乐人</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-blue-500">1,567</div>
                <div className="text-sm text-gray-600 mt-1">音乐作品</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-purple-500">24</div>
                <div className="text-sm text-gray-600 mt-1">乐器类型</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-orange-500">156</div>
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
              音乐技能分类
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              选择你感兴趣的音乐领域，开始音乐之旅
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => handleCategoryClick('all')}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              全部技能
            </button>
            {musicCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all flex items-center space-x-2 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white'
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
            {musicCategories.map((category) => (
              <div
                key={category.id}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                onClick={() => handleExploreCategory(category.id)}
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
              热门音乐技能
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              学习最受欢迎的音乐技能，提升演奏水平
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
                  <div className="flex items-center text-green-500">
                    <Users className="h-4 w-4 mr-1" />
                    {skill.totalUsers.toLocaleString()}
                  </div>
                  <div className="flex items-center text-blue-500">
                    <Headphones className="h-4 w-4 mr-1" />
                    {skill.projects}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1">
                  {skill.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-green-50 text-green-700 rounded text-xs">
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
              精心设计的学习路线，助你系统掌握音乐技能
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {learningPaths.map((path) => (
              <div key={path.id} className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6 border border-green-200">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(path.difficulty)}`}>
                    {path.difficulty}
                  </span>
                  <div className="text-green-500">
                    <Music className="h-5 w-5" />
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
                  onClick={() => handleStartLearning(path)}
                  className={`w-full py-3 font-medium rounded-lg transition-all ${
                    enrolledPaths.has(path.id)
                      ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                      : 'bg-gradient-to-r from-green-500 to-blue-500 text-white hover:from-green-600 hover:to-blue-600'
                  }`}
                  disabled={enrolledPaths.has(path.id)}
                >
                  {enrolledPaths.has(path.id) ? '已报名' : '开始学习'}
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
              精选音乐作品
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              来自社区的优秀音乐作品，学习演奏技巧，获得音乐灵感
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                      {project.skill}
                    </span>
                    <span className="text-xs text-gray-500">{project.createdAt}</span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{project.description}</p>

                  {/* Audio Player */}
                  {project.audioUrl && (
                    <div className="bg-gray-50 rounded-lg p-3 mb-4">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => handlePlayAudio(project.id)}
                          className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
                        >
                          {isPlaying === project.id ? (
                            <Volume2 className="h-5 w-5" />
                          ) : (
                            <Play className="h-5 w-5 ml-0.5" />
                          )}
                        </button>
                        <div className="flex-1">
                          <div className="h-1 bg-gray-300 rounded-full overflow-hidden">
                            <div className="h-full bg-green-500 w-1/3 rounded-full"></div>
                          </div>
                        </div>
                        <span className="text-xs text-gray-500">3:45</span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-sm mr-2">
                      {project.avatar}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{project.author}</div>
                      <div className="text-xs text-gray-500">{project.genre}</div>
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
                    <button className="flex-1 py-2 border border-green-500 text-green-500 rounded-lg hover:bg-green-50 transition-colors text-sm font-medium">
                      播放作品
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
      <section className="py-16 bg-gradient-to-r from-green-500 to-blue-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur text-white px-4 py-2 rounded-full text-sm font-medium">
              <Zap className="h-4 w-4" />
              <span>加入音乐社区</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              准备好用音乐感动世界了吗？
            </h2>
            
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              加入我们的音乐乐器社区，与成千上万的音乐爱好者一起学习、创作、成长。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center px-8 py-4 bg-white text-green-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg">
                <Music className="mr-2 h-5 w-5" />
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

      {/* Explore Skills Modal */}
      {showExploreModal && exploreCategory && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className={`bg-gradient-to-r ${exploreCategory.color} p-6 text-white rounded-t-2xl`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {exploreCategory.icon}
                  <div>
                    <h3 className="text-2xl font-bold">{exploreCategory.name}</h3>
                    <p className="text-white/80 mt-1">{exploreCategory.description}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowExploreModal(false)}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <h4 className="text-lg font-bold text-gray-900 mb-3">全部技能 ({exploreCategory.skills.length})</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {exploreCategory.skills.map((skill, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 hover:bg-green-50 border border-gray-200 hover:border-green-300 rounded-lg p-4 text-center cursor-pointer transition-all"
                      onClick={() => {
                        router.push(`/skills/${skill}`);
                        setShowExploreModal(false);
                      }}
                    >
                      <div className={`w-12 h-12 bg-gradient-to-br ${exploreCategory.color} rounded-full flex items-center justify-center text-white mx-auto mb-2`}>
                        {exploreCategory.icon}
                      </div>
                      <div className="font-medium text-gray-900 text-sm">{skill}</div>
                      <div className="text-xs text-gray-500 mt-1">点击学习</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-lg font-bold text-gray-900 mb-3">学习建议</h4>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Lightbulb className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-700">
                        对于{exploreCategory.name}的学习，建议从基础技能开始，循序渐进。
                        选择1-2个核心技能深入学习，再逐步扩展到相关技能。
                        每天保持30-60分钟的练习时间，坚持练习最重要。
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowExploreModal(false)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  关闭
                </button>
                <button
                  onClick={() => {
                    handleCategoryClick(exploreCategory.id);
                    setShowExploreModal(false);
                  }}
                  className="px-6 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg hover:from-green-600 hover:to-blue-600 transition-all"
                >
                  查看相关技能
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Start Learning Modal */}
      {showStartLearningModal && selectedPath && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full">
            <div className="bg-gradient-to-r from-green-500 to-blue-500 p-6 text-white rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold">开始学习</h3>
                  <p className="text-white/80 mt-1">{selectedPath.title}</p>
                </div>
                <button
                  onClick={() => setShowStartLearningModal(false)}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <h4 className="text-lg font-bold text-gray-900 mb-3">学习计划概览</h4>
                <p className="text-gray-600 mb-4">{selectedPath.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-sm text-gray-500">学习时长</div>
                    <div className="text-lg font-bold text-gray-900">{selectedPath.duration}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-sm text-gray-500">课程模块</div>
                    <div className="text-lg font-bold text-gray-900">{selectedPath.modules} 个</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-sm text-gray-500">当前学习人数</div>
                    <div className="text-lg font-bold text-gray-900">{selectedPath.enrolledUsers.toLocaleString()}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-sm text-gray-500">完成率</div>
                    <div className="text-lg font-bold text-green-600">{selectedPath.completionRate}%</div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-lg font-bold text-gray-900 mb-3">你将学习的技能</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedPath.skills.map((skill, index) => (
                    <span key={index} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-700">
                        <strong>学习须知：</strong>请确保你有足够的时间来完成学习任务。
                        建议每周至少投入3-5小时进行练习，坚持是成功的关键。
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowStartLearningModal(false)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  稍后再说
                </button>
                <button
                  onClick={handleEnrollPath}
                  className="px-6 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg hover:from-green-600 hover:to-blue-600 transition-all"
                >
                  确认报名
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}