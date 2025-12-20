"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  PenTool, 
  BookOpen, 
  FileText, 
  Sparkles, 
  TrendingUp,
  MessageSquare,
  Target,
  Lightbulb,
  DollarSign,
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
  Copy,
  ThumbsUp,
  Edit3,
  BookMarked,
  Hash
} from "lucide-react";

interface WritingSkill {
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

interface WritingProject {
  id: string;
  title: string;
  author: string;
  avatar: string;
  description: string;
  skill: string;
  likes: number;
  comments: number;
  views: number;
  content: string;
  genre: string;
  createdAt: string;
  featured: boolean;
}

interface StyleAnalysis {
  score: number;
  strengths: string[];
  improvements: string[];
  suggestions: string[];
}

interface Inspiration {
  id: string;
  type: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
}

interface MonetizationPath {
  id: string;
  title: string;
  description: string;
  potential: '低' | '中' | '高';
  difficulty: '初级' | '中级' | '高级';
  requirements: string[];
  examples: string[];
  avgIncome: string;
}

const writingCategories = [
  {
    id: 'fiction',
    name: '小说创作',
    icon: <BookOpen className="h-6 w-6" />,
    description: '长篇小说、短篇小说、网络小说创作',
    color: 'from-blue-500 to-blue-600',
    skills: ['小说写作', '网络小说', '悬疑推理', '科幻小说', '言情小说', '历史小说']
  },
  {
    id: 'poetry',
    name: '诗歌创作',
    icon: <Sparkles className="h-6 w-6" />,
    description: '现代诗、古体诗、散文诗创作',
    color: 'from-purple-500 to-purple-600',
    skills: ['现代诗', '古体诗', '散文诗', '歌词创作', '朗诵诗', '儿童诗']
  },
  {
    id: 'script',
    name: '剧本写作',
    icon: <FileText className="h-6 w-6" />,
    description: '电影剧本、话剧剧本、短视频脚本',
    color: 'from-green-500 to-green-600',
    skills: ['电影剧本', '话剧剧本', '短视频', '广告文案', '游戏剧本', '动漫脚本']
  },
  {
    id: 'nonfiction',
    name: '非虚构写作',
    icon: <Edit3 className="h-6 w-6" />,
    description: '散文、评论、传记、新闻写作',
    color: 'from-orange-500 to-orange-600',
    skills: ['散文写作', '文学评论', '传记写作', '新闻写作', '学术论文', '报告文学']
  },
  {
    id: 'business',
    name: '商业文案',
    icon: <DollarSign className="h-6 w-6" />,
    description: '营销文案、品牌文案、商业写作',
    color: 'from-red-500 to-red-600',
    skills: ['营销文案', '品牌故事', '产品文案', '广告语', '软文写作', '电商文案']
  },
  {
    id: 'creative',
    name: '创意写作',
    icon: <Lightbulb className="h-6 w-6" />,
    description: '童话、寓言、创意故事写作',
    color: 'from-pink-500 to-pink-600',
    skills: ['童话写作', '寓言故事', '微小说', '创意写作', '治愈系文字', '心灵鸡汤']
  }
];

const featuredSkills: WritingSkill[] = [
  {
    id: 'novel-writing',
    name: '小说创作',
    category: 'fiction',
    icon: <BookOpen className="h-5 w-5" />,
    description: '学习小说创作的核心技巧，从构思到完稿的完整流程',
    difficulty: '中级',
    avgLearningTime: '6-12个月',
    totalUsers: 3456,
    trending: true,
    projects: 892,
    tags: ['小说', '故事创作', '人物塑造'],
    relatedSkills: ['剧本写作', '散文写作', '创意写作']
  },
  {
    id: 'poetry',
    name: '现代诗创作',
    category: 'poetry',
    icon: <Sparkles className="h-5 w-5" />,
    description: '掌握现代诗歌的韵律和意象，表达内心情感',
    difficulty: '初级',
    avgLearningTime: '2-4个月',
    totalUsers: 2103,
    trending: true,
    projects: 567,
    tags: ['诗歌', '韵律', '意象'],
    relatedSkills: ['歌词创作', '散文诗', '朗诵技巧']
  },
  {
    id: 'script-writing',
    name: '剧本写作',
    category: 'script',
    icon: <FileText className="h-5 w-5" />,
    description: '学习剧本结构和对话技巧，创作影视剧本',
    difficulty: '高级',
    avgLearningTime: '8-15个月',
    totalUsers: 1567,
    trending: false,
    projects: 234,
    tags: ['剧本', '对话', '结构'],
    relatedSkills: ['小说创作', '短视频制作', '导演基础']
  },
  {
    id: 'copywriting',
    name: '营销文案',
    category: 'business',
    icon: <DollarSign className="h-5 w-5" />,
    description: '掌握商业文案写作技巧，提升营销转化效果',
    difficulty: '初级',
    avgLearningTime: '3-5个月',
    totalUsers: 2890,
    trending: true,
    projects: 456,
    tags: ['营销', '转化', '品牌'],
    relatedSkills: ['品牌策略', '用户心理', '市场营销']
  }
];

const featuredProjects: WritingProject[] = [
  {
    id: '1',
    title: '《城市之光》- 都市情感小说',
    author: '文字追梦人',
    avatar: '✍️',
    description: '讲述都市白领在快节奏生活中寻找真爱的故事，情节跌宕起伏，人物刻画深刻',
    skill: '小说创作',
    likes: 567,
    comments: 123,
    views: 3456,
    content: '第一章：初遇\n\n林小雨站在写字楼的窗前，望着川流不息的人群...',
    genre: '都市情感',
    createdAt: '2天前',
    featured: true
  },
  {
    id: '2',
    title: '《春天的诗行》',
    author: '诗意栖居',
    avatar: '🌸',
    description: '一组描写春天美好景象的现代诗歌，语言优美，意境深远',
    skill: '现代诗创作',
    likes: 423,
    comments: 89,
    views: 2340,
    content: '春来了\n\n细雨润物无声\n嫩芽破土而出\n\n这是生命的礼赞...',
    genre: '现代诗',
    createdAt: '3天前',
    featured: true
  },
  {
    id: '3',
    title: '《创业者的独白》- 短视频剧本',
    author: '剧本创作师',
    avatar: '🎬',
    description: '讲述年轻创业者奋斗故事的短视频剧本，节奏紧凑，情感真挚',
    skill: '剧本写作',
    likes: 389,
    comments: 67,
    views: 1890,
    content: '场景：创业公司办公室\n\n人物：小王，25岁，创业者\n\n【开场】\n小王疲惫地坐在电脑前...',
    genre: '短视频剧本',
    createdAt: '5天前',
    featured: true
  }
];

const monetizationPaths: MonetizationPath[] = [
  {
    id: 'traditional-publishing',
    title: '传统出版',
    description: '通过出版社出版的传统路径，享有较高的社会认可度',
    potential: '高',
    difficulty: '高级',
    requirements: ['完整作品', '出版提案', '版权意识', '耐心等待'],
    examples: ['《活着》余华', '《三体》刘慈欣', '《白夜行》东野圭吾'],
    avgIncome: '版税5-15%，收入因销量而异'
  },
  {
    id: 'self-publishing',
    title: '自主出版',
    description: '通过网络平台自主出版，自由度高，收益直接',
    potential: '中',
    difficulty: '中级',
    requirements: ['基础排版', '封面设计', '平台运营', '营销推广'],
    examples: ['网络小说平台', '自出版电子书', '微信公众号连载'],
    avgIncome: '月收入500-50000元不等'
  },
  {
    id: 'content-writing',
    title: '内容写作',
    description: '为企业、媒体、个人提供内容创作服务',
    potential: '中',
    difficulty: '初级',
    requirements: ['写作技巧', '行业理解', '沟通能力', '按时交付'],
    examples: ['企业公众号', '品牌软文', '新闻稿', '产品文案'],
    avgIncome: '每千字50-500元'
  },
  {
    id: 'course-creation',
    title: '知识付费',
    description: '将写作技能转化为在线课程，教授他人写作',
    potential: '高',
    difficulty: '高级',
    requirements: ['专业知识', '教学能力', '课程设计', '平台运营'],
    examples: ['写作技巧课程', '创作指导', '一对一辅导'],
    avgIncome: '课程收入1000-50000元/月'
  }
];

const inspirations: Inspiration[] = [
  {
    id: '1',
    type: '情景提示',
    title: '雨夜的咖啡馆',
    description: '一个陌生人在雨夜的咖啡馆里给你讲了一个改变你一生的秘密...',
    category: '小说创作',
    tags: ['悬疑', '人生', '秘密']
  },
  {
    id: '2',
    type: '意象联想',
    title: '破碎的镜子',
    description: '一面破碎的镜子，每一片都映照出不同的人生片段...',
    category: '诗歌创作',
    tags: ['意象', '人生', '碎片化']
  },
  {
    id: '3',
    type: '角色设定',
    title: '失忆的侦探',
    description: '一名侦探在一次案件中失忆了，却发现自己可能就是凶手...',
    category: '剧本创作',
    tags: ['悬疑', '推理', '心理']
  },
  {
    id: '4',
    type: '主题探索',
    title: '科技与人性',
    description: '在人工智能时代，人类的独特价值是什么？',
    category: '非虚构写作',
    tags: ['科技', '人性', '思考']
  }
];

export default function WritingCreationPage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [likedProjects, setLikedProjects] = useState<Set<string>>(new Set());
  const [savedProjects, setSavedProjects] = useState<Set<string>>(new Set());
  const [filteredSkills, setFilteredSkills] = useState(featuredSkills);
  const [filteredProjects, setFilteredProjects] = useState(featuredProjects);
  const [activeTab, setActiveTab] = useState<'tools' | 'inspiration' | 'monetization'>('tools');
  const [analyzingText, setAnalyzingText] = useState('');
  const [styleAnalysis, setStyleAnalysis] = useState<StyleAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentInspiration, setCurrentInspiration] = useState<Inspiration | null>(null);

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

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case '初级': return 'bg-green-100 text-green-800';
      case '中级': return 'bg-yellow-100 text-yellow-800';
      case '高级': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPotentialColor = (potential: string) => {
    switch (potential) {
      case '低': return 'bg-gray-100 text-gray-800';
      case '中': return 'bg-yellow-100 text-yellow-800';
      case '高': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStyleAnalysis = () => {
    if (!analyzingText.trim()) return;
    
    setIsAnalyzing(true);
    
    // 模拟分析过程
    setTimeout(() => {
      const analysis: StyleAnalysis = {
        score: Math.floor(Math.random() * 30) + 70, // 70-100分
        strengths: [
          '语言表达流畅，词汇运用丰富',
          '句式变化多样，节奏感好',
          '情感表达真挚，感染力强',
          '结构清晰，逻辑性强'
        ].slice(0, Math.floor(Math.random() * 3) + 2),
        improvements: [
          '可以适当增加修辞手法的运用',
          '部分段落可进一步精炼',
          '注意标点符号的规范使用',
          '可以尝试更多样化的表达方式'
        ].slice(0, Math.floor(Math.random() * 2) + 1),
        suggestions: [
          '建议阅读更多优秀作品，提升文学素养',
          '可以尝试不同的文体，拓展写作技巧',
          '注重日常生活的观察和积累',
          '建立自己的写作风格和特色'
        ].slice(0, Math.floor(Math.random() * 2) + 1)
      };
      
      setStyleAnalysis(analysis);
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleGenerateInspiration = () => {
    const randomIndex = Math.floor(Math.random() * inspirations.length);
    setCurrentInspiration(inspirations[randomIndex]);
  };

  useEffect(() => {
    handleGenerateInspiration();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400/10 to-blue-400/10" />
        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium">
              <PenTool className="h-4 w-4" />
              <span>写作创造技能探索</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                写作创造
                <br />
                <span className="bg-gradient-to-r from-orange-500 to-blue-500 bg-clip-text text-transparent">
                  文字艺术社区
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                从小说创作到商业文案，掌握写作技巧，释放文字魅力，实现创作梦想
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索写作技能、作品或技巧..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-orange-500">4,560</div>
                <div className="text-sm text-gray-600 mt-1">写作者</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-blue-500">1,234</div>
                <div className="text-sm text-gray-600 mt-1">作品发布</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-green-500">15</div>
                <div className="text-sm text-gray-600 mt-1">写作类型</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-purple-500">89</div>
                <div className="text-sm text-gray-600 mt-1">成功出版</div>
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
              写作创造分类
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              选择你感兴趣的写作领域，开启创作之旅
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => handleCategoryClick('all')}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-orange-500 to-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              全部技能
            </button>
            {writingCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all flex items-center space-x-2 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-orange-500 to-blue-500 text-white'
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
            {writingCategories.map((category) => (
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

      {/* Core Tools Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              写作创作工具
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              AI驱动的写作辅助工具，提升创作效率和质量
            </p>
          </div>

          {/* Tool Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-xl shadow-md p-1 flex space-x-2">
              <button
                onClick={() => setActiveTab('tools')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'tools'
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                分析工具
              </button>
              <button
                onClick={() => setActiveTab('inspiration')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'inspiration'
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                灵感生成器
              </button>
              <button
                onClick={() => setActiveTab('monetization')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'monetization'
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                变现路径
              </button>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'tools' && (
            <div className="grid md:grid-cols-2 gap-8">
              {/* Writing Style Analysis */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center mb-6">
                  <BarChart3 className="h-8 w-8 text-orange-500 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-900">写作风格分析</h3>
                </div>
                
                <p className="text-gray-600 mb-6">
                  上传你的作品，AI会分析你的写作风格，提供专业的改进建议
                </p>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    输入你的文字内容（至少100字）
                  </label>
                  <textarea
                    value={analyzingText}
                    onChange={(e) => setAnalyzingText(e.target.value)}
                    placeholder="请输入你想要分析的文字内容..."
                    className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                  />
                </div>

                <button
                  onClick={handleStyleAnalysis}
                  disabled={isAnalyzing || analyzingText.length < 100}
                  className="w-full py-3 bg-gradient-to-r from-orange-500 to-blue-500 text-white font-medium rounded-lg hover:from-orange-600 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isAnalyzing ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      分析中...
                    </>
                  ) : (
                    <>
                      <Target className="h-4 w-4 mr-2" />
                      开始分析
                    </>
                  )}
                </button>

                {styleAnalysis && (
                  <div className="mt-6 space-y-4">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center mb-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                        <span className="font-medium text-green-900">综合评分：{styleAnalysis.score}/100</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                        <ThumbsUp className="h-4 w-4 mr-2 text-green-500" />
                        优点分析
                      </h4>
                      <ul className="space-y-1">
                        {styleAnalysis.strengths.map((strength, index) => (
                          <li key={index} className="text-sm text-gray-600 flex items-start">
                            <span className="text-green-500 mr-2">•</span>
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-2 text-yellow-500" />
                        改进建议
                      </h4>
                      <ul className="space-y-1">
                        {styleAnalysis.improvements.map((improvement, index) => (
                          <li key={index} className="text-sm text-gray-600 flex items-start">
                            <span className="text-yellow-500 mr-2">•</span>
                            {improvement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                        <Lightbulb className="h-4 w-4 mr-2 text-blue-500" />
                        学习建议
                      </h4>
                      <ul className="space-y-1">
                        {styleAnalysis.suggestions.map((suggestion, index) => (
                          <li key={index} className="text-sm text-gray-600 flex items-start">
                            <span className="text-blue-500 mr-2">•</span>
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Text Polishing */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center mb-6">
                  <Edit3 className="h-8 w-8 text-blue-500 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-900">作品润色改进</h3>
                </div>
                
                <p className="text-gray-600 mb-6">
                  专业的文字润色服务，提升作品质量，让你的文字更加出色
                </p>

                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-2">润色项目</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        语法错误修正
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        标点符号规范
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        用词准确性提升
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        句式优化建议
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        逻辑结构梳理
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        表达效果增强
                      </li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <Info className="h-5 w-5 text-blue-600 mr-2 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-blue-900 mb-1">润色流程</h4>
                        <ol className="text-sm text-blue-800 space-y-1">
                          <li>1. 上传或输入你的作品</li>
                          <li>2. AI智能分析语言特点</li>
                          <li>3. 提供多维度润色建议</li>
                          <li>4. 一键应用或选择性采纳</li>
                        </ol>
                      </div>
                    </div>
                  </div>

                  <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all">
                    开始润色
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'inspiration' && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center mb-4">
                  <Sparkles className="h-8 w-8 text-purple-500 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-900">写作灵感生成器</h3>
                </div>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  突破创作瓶颈，获得源源不断的创作灵感和创意点子
                </p>
              </div>

              {currentInspiration && (
                <div className="mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-purple-500 text-white text-xs font-medium rounded-full">
                      {currentInspiration.type}
                    </span>
                    <span className="px-3 py-1 bg-white text-purple-700 text-xs font-medium rounded-full border border-purple-200">
                      {currentInspiration.category}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-gray-900 mb-3">
                    {currentInspiration.title}
                  </h4>

                  <p className="text-gray-700 mb-4">
                    {currentInspiration.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {currentInspiration.tags.map((tag, index) => (
                      <span key={index} className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-3">
                    <button className="flex-1 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors text-sm font-medium">
                      基于此创作
                    </button>
                    <button 
                      onClick={handleGenerateInspiration}
                      className="px-4 py-2 border border-purple-500 text-purple-500 rounded-lg hover:bg-purple-50 transition-colors"
                    >
                      <RefreshCw className="h-4 w-4" />
                    </button>
                    <button className="px-4 py-2 border border-gray-300 text-gray-500 rounded-lg hover:bg-gray-50 transition-colors">
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              <div className="grid md:grid-cols-3 gap-4">
                <div className="border border-gray-200 rounded-lg p-4 text-center">
                  <div className="text-3xl mb-2">📚</div>
                  <h4 className="font-medium text-gray-900 mb-1">情景提示</h4>
                  <p className="text-sm text-gray-600">具体的场景设定，激发故事创作灵感</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4 text-center">
                  <div className="text-3xl mb-2">🎭</div>
                  <h4 className="font-medium text-gray-900 mb-1">角色设定</h4>
                  <p className="text-sm text-gray-600">独特的人物角色，构建丰富的人物关系</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4 text-center">
                  <div className="text-3xl mb-2">💡</div>
                  <h4 className="font-medium text-gray-900 mb-1">主题探索</h4>
                  <p className="text-sm text-gray-600">深度主题思考，挖掘创作内涵价值</p>
                </div>
              </div>

              <div className="mt-6 text-center">
                <button 
                  onClick={handleGenerateInspiration}
                  className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
                >
                  获取新灵感
                </button>
              </div>
            </div>
          )}

          {activeTab === 'monetization' && (
            <div className="grid md:grid-cols-2 gap-8">
              {monetizationPaths.map((path) => (
                <div key={path.id} className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{path.title}</h3>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${getPotentialColor(path.potential)}`}>
                      收入潜力: {path.potential}
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4">{path.description}</p>

                  <div className="mb-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(path.difficulty)}`}>
                      {path.difficulty}
                    </span>
                    <span className="ml-3 text-sm text-gray-500">{path.avgIncome}</span>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">必备条件：</h4>
                    <ul className="space-y-1">
                      {path.requirements.map((req, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start">
                          <CheckCircle className="h-3 w-3 text-green-500 mr-2 mt-0.5" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">成功案例：</h4>
                    <div className="flex flex-wrap gap-1">
                      {path.examples.map((example, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                          {example}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="w-full py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white font-medium rounded-lg hover:from-green-600 hover:to-blue-600 transition-all">
                    了解详情
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Skills */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              热门写作技能
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              学习最受欢迎的写作技能，提升文字表达能力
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
                  <div className="flex items-center text-orange-500">
                    <Users className="h-4 w-4 mr-1" />
                    {skill.totalUsers.toLocaleString()}
                  </div>
                  <div className="flex items-center text-blue-500">
                    <BookMarked className="h-4 w-4 mr-1" />
                    {skill.projects}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1">
                  {skill.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-orange-50 text-orange-700 rounded text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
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
              精选写作作品
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              来自社区的优秀作品，学习创作技巧，获得灵感启发
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded-full">
                      {project.skill}
                    </span>
                    <span className="text-xs text-gray-500">{project.createdAt}</span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{project.description}</p>

                  <div className="bg-gray-50 rounded-lg p-3 mb-4">
                    <p className="text-sm text-gray-700 italic line-clamp-3">
                      {project.content}
                    </p>
                  </div>

                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-sm mr-2">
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
                    <button className="flex-1 py-2 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors text-sm font-medium">
                      阅读全文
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
      <section className="py-16 bg-gradient-to-r from-orange-500 to-blue-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur text-white px-4 py-2 rounded-full text-sm font-medium">
              <Zap className="h-4 w-4" />
              <span>加入写作社区</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              准备好用文字改变世界了吗？
            </h2>
            
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              加入我们的写作创作社区，与成千上万的写作者一起学习、创作、成长。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center px-8 py-4 bg-white text-orange-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg">
                <PenTool className="mr-2 h-5 w-5" />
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
    </div>
  );
}