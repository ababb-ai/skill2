"use client";

import { useState } from "react";
import { 
  MessageSquare, 
  Users, 
  ThumbsUp,
  MessageCircle,
  Share2,
  MoreHorizontal,
  Search,
  Filter,
  TrendingUp,
  Clock,
  User,
  Code2,
  HelpCircle,
  Lightbulb,
  Award
} from "lucide-react";

interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
    level: string;
    reputation: number;
  };
  title: string;
  content: string;
  category: string;
  tags: string[];
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  isLiked: boolean;
  isFollowing: boolean;
}

interface Comment {
  id: string;
  author: {
    name: string;
    avatar: string;
    level: string;
  };
  content: string;
  likes: number;
  timestamp: string;
  isLiked: boolean;
  replies?: Comment[];
}

const mockPosts: Post[] = [
  {
    id: "1",
    author: {
      name: "张小明",
      avatar: "/api/placeholder/40/40",
      level: "高级开发者",
      reputation: 2341
    },
    title: "React 18新特性深度解析：并发渲染实践",
    content: "最近深入研究了React 18的并发渲染特性，在这里分享一些实践心得。主要包括Suspense、自动批处理、Transitions等核心概念的实际应用...",
    category: "前端开发",
    tags: ["React", "JavaScript", "前端"],
    likes: 156,
    comments: 42,
    shares: 23,
    timestamp: "2小时前",
    isLiked: false,
    isFollowing: false
  },
  {
    id: "2",
    author: {
      name: "李小红",
      avatar: "/api/placeholder/40/40",
      level: "全栈工程师",
      reputation: 1876
    },
    title: "从零开始构建微服务架构：Docker + Kubernetes实战",
    content: "今天完成了公司的微服务重构项目，分享一下从单体应用到微服务架构的完整演进过程。包括服务拆分策略、容器化部署、服务治理等关键环节...",
    category: "DevOps",
    tags: ["Docker", "Kubernetes", "微服务"],
    likes: 234,
    comments: 67,
    shares: 45,
    timestamp: "5小时前",
    isLiked: true,
    isFollowing: false
  },
  {
    id: "3",
    author: {
      name: "王大力",
      avatar: "/api/placeholder/40/40",
      level: "AI研究员",
      reputation: 3212
    },
    title: "Python机器学习项目实战：构建智能推荐系统",
    content: "最近在做一个基于用户行为的推荐系统，使用了协同过滤和深度学习相结合的方法。数据预处理部分遇到了不少挑战，特别是处理稀疏数据...",
    category: "机器学习",
    tags: ["Python", "机器学习", "推荐系统"],
    likes: 189,
    comments: 53,
    shares: 31,
    timestamp: "1天前",
    isLiked: false,
    isFollowing: true
  }
];

const mockComments: Comment[] = [
  {
    id: "1",
    author: {
      name: "技术小白",
      avatar: "/api/placeholder/32/32",
      level: "初级开发者"
    },
    content: "非常详细的分析！关于并发渲染的部分，我在实际项目中遇到了一些性能问题，请问有什么优化建议吗？",
    likes: 12,
    timestamp: "1小时前",
    isLiked: false
  },
  {
    id: "2",
    author: {
      name: "前端专家",
      avatar: "/api/placeholder/32/32",
      level: "高级开发者"
    },
    content: "写得很好！补充一点，useTransition在处理大量数据渲染时特别有用，可以避免界面卡顿。",
    likes: 25,
    timestamp: "30分钟前",
    isLiked: true
  }
];

const CommunityInteraction: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [selectedPost, setSelectedPost] = useState<Post | null>(mockPosts[0]);
  const [activeFilter, setActiveFilter] = useState<'all' | 'following' | 'trending'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
    if (selectedPost?.id === postId) {
      setSelectedPost(prev => prev ? { ...prev, isLiked: !prev.isLiked, likes: prev.isLiked ? prev.likes - 1 : prev.likes + 1 } : null);
    }
  };

  const handleFollow = (authorName: string) => {
    setPosts(posts.map(post => 
      post.author.name === authorName 
        ? { ...post, isFollowing: !post.isFollowing }
        : post
    ));
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case '前端开发': return 'bg-blue-100 text-blue-800';
      case 'DevOps': return 'bg-green-100 text-green-800';
      case '机器学习': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">社区讨论</h3>
        <div className="flex items-center space-x-3">
          {/* 搜索框 */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索话题..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          {/* 过滤器 */}
          <div className="flex space-x-2">
            {[
              { key: 'all', label: '全部', icon: <MessageSquare className="h-4 w-4" /> },
              { key: 'following', label: '关注', icon: <Users className="h-4 w-4" /> },
              { key: 'trending', label: '热门', icon: <TrendingUp className="h-4 w-4" /> }
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key as typeof activeFilter)}
                className={`flex items-center space-x-1 px-3 py-2 text-sm rounded-lg transition-colors ${
                  activeFilter === filter.key
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filter.icon}
                <span>{filter.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* 帖子列表 */}
        <div className="md:col-span-2 space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className={`p-6 bg-white border rounded-lg cursor-pointer transition-all ${
                selectedPost?.id === post.id
                  ? 'border-blue-500 shadow-lg'
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
              }`}
            >
              {/* 作者信息 */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full" />
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-900">{post.author.name}</span>
                      <span className="text-xs text-gray-500">{post.author.level}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span>声望: {post.author.reputation}</span>
                      <span>•</span>
                      <span>{post.timestamp}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleFollow(post.author.name);
                  }}
                  className={`px-3 py-1 text-sm rounded-full transition-colors ${
                    post.isFollowing
                      ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                  }`}
                >
                  {post.isFollowing ? '已关注' : '关注'}
                </button>
              </div>

              {/* 帖子内容 */}
              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">{post.title}</h4>
                <p className="text-gray-600 line-clamp-3">{post.content}</p>
              </div>

              {/* 标签和分类 */}
              <div className="flex items-center space-x-2 mb-4">
                <span className={`px-2 py-1 text-xs rounded ${getCategoryColor(post.category)}`}>
                  {post.category}
                </span>
                {post.tags.map((tag, index) => (
                  <span key={index} className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* 互动按钮 */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLike(post.id);
                    }}
                    className={`flex items-center space-x-1 transition-colors ${
                      post.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                    }`}
                  >
                    <ThumbsUp className="h-4 w-4" fill={post.isLiked ? 'currentColor' : 'none'} />
                    <span className="text-sm">{post.likes}</span>
                  </button>
                  <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-500">
                    <MessageCircle className="h-4 w-4" />
                    <span className="text-sm">{post.comments}</span>
                  </button>
                  <button className="flex items-center space-x-1 text-gray-500 hover:text-green-500">
                    <Share2 className="h-4 w-4" />
                    <span className="text-sm">{post.shares}</span>
                  </button>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 侧边栏 */}
        <div className="space-y-6">
          {/* 热门话题 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              热门话题
            </h4>
            <div className="space-y-3">
              {[
                { tag: "React 18", count: 1234, growth: "+15%" },
                { tag: "微服务架构", count: 892, growth: "+12%" },
                { tag: "机器学习", count: 756, growth: "+8%" },
                { tag: "TypeScript", count: 623, growth: "+6%" },
                { tag: "Docker", count: 543, growth: "+5%" }
              ].map((topic, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-900">#{topic.tag}</span>
                    <span className="text-xs text-green-600">{topic.growth}</span>
                  </div>
                  <span className="text-xs text-gray-500">{topic.count} 讨论</span>
                </div>
              ))}
            </div>
          </div>

          {/* 活跃贡献者 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Award className="h-5 w-5 mr-2" />
              活跃贡献者
            </h4>
            <div className="space-y-3">
              {[
                { name: "技术大神", level: "资深架构师", reputation: 5432, contribution: 156 },
                { name: "代码工匠", level: "全栈专家", reputation: 4211, contribution: 142 },
                { name: "算法达人", level: "AI研究员", reputation: 3897, contribution: 128 }
              ].map((user, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <img src="/api/placeholder/32/32" alt={user.name} className="w-8 h-8 rounded-full" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">{user.name}</div>
                    <div className="text-xs text-gray-500">{user.level}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-blue-600">{user.contribution}</div>
                    <div className="text-xs text-gray-500">本周贡献</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 帮助资源 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
              <HelpCircle className="h-5 w-5 mr-2" />
              帮助资源
            </h4>
            <div className="space-y-3">
              <button className="w-full flex items-center space-x-2 text-left p-2 hover:bg-gray-50 rounded">
                <Lightbulb className="h-4 w-4 text-yellow-500" />
                <span className="text-sm text-gray-700">新手指南</span>
              </button>
              <button className="w-full flex items-center space-x-2 text-left p-2 hover:bg-gray-50 rounded">
                <Code2 className="h-4 w-4 text-blue-500" />
                <span className="text-sm text-gray-700">代码规范</span>
              </button>
              <button className="w-full flex items-center space-x-2 text-left p-2 hover:bg-gray-50 rounded">
                <MessageSquare className="h-4 w-4 text-green-500" />
                <span className="text-sm text-gray-700">提问技巧</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityInteraction;