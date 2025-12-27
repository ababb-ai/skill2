"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark,
  Eye,
  Download,
  Calendar,
  User,
  Palette,
  Star,
  MoreVertical,
  Send,
  Flag,
  Edit3,
  Camera,
  Award,
  TrendingUp
} from "lucide-react";

interface Comment {
  id: string;
  author: string;
  avatar: string;
  content: string;
  createdAt: string;
  likes: number;
  isLiked: boolean;
  replies?: Comment[];
}

interface Artwork {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  author: {
    id: string;
    name: string;
    avatar: string;
    bio: string;
    followers: number;
    following: number;
    artworks: number;
    isFollowing: boolean;
  };
  skill: string;
  technique: string;
  dimensions: string;
  materials: string;
  createdAt: string;
  likes: number;
  comments: number;
  views: number;
  isLiked: boolean;
  isSaved: boolean;
  tags: string[];
  featured: boolean;
  commentsData: Comment[];
  relatedArtworks: {
    id: string;
    title: string;
    imageUrl: string;
    author: string;
    likes: number;
    skill: string;
  }[];
}

const mockArtworks: Record<string, Artwork> = {
  '1': {
    id: '1',
    title: '梦幻水彩风景',
    description: '这幅作品运用了水彩湿画法，表现了晨雾中的山景。色彩层次丰富，从远山的淡紫到近树的深绿，营造出梦幻般的氛围。创作灵感来源于清晨登山时看到的日出景色，希望通过画笔捕捉那种转瞬即逝的美感。技法上主要运用了大面积的湿画法和局部干画法结合，创造出虚实结合的效果。',
    imageUrl: '/api/placeholder/800/600',
    author: {
      id: 'author1',
      name: '艺小雨',
      avatar: '🎨',
      bio: '专业水彩画画家，擅长风景和静物创作',
      followers: 1234,
      following: 234,
      artworks: 56,
      isFollowing: false
    },
    skill: '水彩画',
    technique: '水彩湿画法',
    dimensions: '38cm × 26cm',
    materials: '阿诗水彩纸、史明克水彩颜料',
    createdAt: '1天前',
    likes: 456,
    comments: 89,
    views: 2340,
    isLiked: false,
    isSaved: false,
    tags: ['水彩画', '风景', '湿画法', '山景', '晨雾'],
    featured: true,
    commentsData: [
      {
        id: 'c1',
        author: '艺术爱好者',
        avatar: '🖼️',
        content: '这个色彩搭配太美了！特别是雾气的处理，很有层次感。',
        createdAt: '12小时前',
        likes: 23,
        isLiked: false
      },
      {
        id: 'c2',
        author: '水彩学习者',
        avatar: '🎨',
        content: '请问湿画法是怎么控制的？我总是控制不好水的量。',
        createdAt: '8小时前',
        likes: 15,
        isLiked: false,
        replies: [
          {
            id: 'c2-1',
            author: '艺小雨',
            avatar: '🎨',
            content: '关键在于纸张的湿度和颜料的浓度，建议先在废纸上多练习几次。',
            createdAt: '6小时前',
            likes: 45,
            isLiked: false
          }
        ]
      },
      {
        id: 'c3',
        author: '画廊策展人',
        avatar: '🏛️',
        content: '很有收藏价值的作品，构图和色彩都很专业。',
        createdAt: '5小时前',
        likes: 67,
        isLiked: false
      }
    ],
    relatedArtworks: [
      {
        id: '2',
        title: '夕阳山景',
        imageUrl: '/api/placeholder/200/200',
        author: '山水画家',
        likes: 234,
        skill: '水彩画'
      },
      {
        id: '3',
        title: '雨后彩虹',
        imageUrl: '/api/placeholder/200/200',
        author: '色彩大师',
        likes: 189,
        skill: '水彩画'
      },
      {
        id: '4',
        title: '森林晨曦',
        imageUrl: '/api/placeholder/200/200',
        author: '自然画家',
        likes: 156,
        skill: '水彩画'
      }
    ]
  },
  '2': {
    id: '2',
    title: '现代UI界面设计',
    description: '为金融APP设计的用户界面，采用简洁现代的设计风格。主要考虑用户体验和视觉层次的平衡，通过色彩心理学原理，使用蓝色系传达信任感和专业性。界面布局遵循设计规范，确保用户能够快速找到所需功能。',
    imageUrl: '/api/placeholder/800/600',
    author: {
      id: 'author2',
      name: '设计小王',
      avatar: '💻',
      bio: 'UI/UX设计师，专注于移动应用设计',
      followers: 892,
      following: 156,
      artworks: 34,
      isFollowing: true
    },
    skill: 'UI设计',
    technique: 'Figma设计',
    dimensions: '375px × 812px (iPhone X)',
    materials: 'Figma、设计系统组件库',
    createdAt: '2天前',
    likes: 389,
    comments: 67,
    views: 1890,
    isLiked: true,
    isSaved: false,
    tags: ['UI设计', 'APP设计', '金融科技', '现代简约'],
    featured: true,
    commentsData: [
      {
        id: 'c4',
        author: '产品经理',
        avatar: '📱',
        content: '这个设计很棒！用户体验考虑得很周到。',
        createdAt: '1天前',
        likes: 34,
        isLiked: true
      }
    ],
    relatedArtworks: []
  },
  '3': {
    id: '3',
    title: 'Procreate角色插画',
    description: '使用Procreate在iPad上创作的奇幻角色插画。角色设计灵感来源于神话传说，结合现代审美重新诠释。色彩上采用对比强烈的配色方案，突出角色的个性特点。技法上运用了多种画笔效果，创造出丰富的纹理层次。',
    imageUrl: '/api/placeholder/800/600',
    author: {
      id: 'author3',
      name: '数字画家',
      avatar: '🖌️',
      bio: '专业数字插画师，擅长角色设计和概念艺术',
      followers: 2341,
      following: 345,
      artworks: 78,
      isFollowing: false
    },
    skill: 'Procreate绘画',
    technique: '数字绘画',
    dimensions: '2048px × 2732px',
    materials: 'iPad Pro、Apple Pencil、Procreate',
    createdAt: '3天前',
    likes: 334,
    comments: 45,
    views: 1567,
    isLiked: false,
    isSaved: true,
    tags: ['数字插画', '角色设计', 'Procreate', '奇幻'],
    featured: true,
    commentsData: [],
    relatedArtworks: []
  }
};

export default function ArtworkDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [artwork, setArtwork] = useState<Artwork | null>(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [isFollowingAuthor, setIsFollowingAuthor] = useState(false);
  const [showMoreOptions, setShowMoreOptions] = useState(false);

  useEffect(() => {
    const artworkId = params.id as string;
    const data = mockArtworks[artworkId];
    
    if (data) {
      setArtwork(data);
      setIsFollowingAuthor(data.author.isFollowing);
      // 模拟增加浏览量
      data.views += 1;
    }
    
    setLoading(false);
  }, [params.id]);

  const handleLike = () => {
    if (artwork) {
      setArtwork({
        ...artwork,
        isLiked: !artwork.isLiked,
        likes: artwork.isLiked ? artwork.likes - 1 : artwork.likes + 1
      });
    }
  };

  const handleSave = () => {
    if (artwork) {
      setArtwork({
        ...artwork,
        isSaved: !artwork.isSaved
      });
    }
  };

  const handleFollow = () => {
    setIsFollowingAuthor(!isFollowingAuthor);
    if (artwork) {
      const newFollowersCount = isFollowingAuthor 
        ? artwork.author.followers - 1 
        : artwork.author.followers + 1;
      
      setArtwork({
        ...artwork,
        author: {
          ...artwork.author,
          followers: newFollowersCount,
          isFollowing: !isFollowingAuthor
        }
      });
    }
  };

  const handleComment = () => {
    if (commentText.trim() && artwork) {
      const newComment: Comment = {
        id: `c${Date.now()}`,
        author: '当前用户',
        avatar: '👤',
        content: commentText,
        createdAt: '刚刚',
        likes: 0,
        isLiked: false
      };
      
      setArtwork({
        ...artwork,
        commentsData: [newComment, ...artwork.commentsData],
        comments: artwork.comments + 1
      });
      
      setCommentText('');
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: artwork?.title,
        text: artwork?.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('链接已复制到剪贴板');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-600">加载作品详情中...</p>
        </div>
      </div>
    );
  }

  if (!artwork) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">作品未找到</h2>
          <p className="text-gray-600 mb-4">请检查链接是否正确</p>
          <Link 
            href="/skills/yi-zhu-she-ji"
            className="inline-flex items-center px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            返回艺术设计
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link 
                href="/skills/yi-zhu-she-ji"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </Link>
              <h1 className="text-lg font-semibold text-gray-900">作品详情</h1>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={handleShare}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Share2 className="h-5 w-5 text-gray-600" />
              </button>
              <button
                onClick={() => setShowMoreOptions(!showMoreOptions)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative"
              >
                <MoreVertical className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* 左侧 - 作品图片 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 作品图片 */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="relative">
                <img 
                  src={artwork.imageUrl} 
                  alt={artwork.title}
                  className="w-full h-auto"
                />
                {artwork.featured && (
                  <div className="absolute top-4 left-4 px-3 py-1 bg-yellow-400 text-yellow-900 text-sm font-medium rounded-full flex items-center">
                    <Award className="h-4 w-4 mr-1" />
                    精选作品
                  </div>
                )}
              </div>
            </div>

            {/* 作品信息 */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{artwork.title}</h1>
                  <p className="text-gray-600 leading-relaxed">{artwork.description}</p>
                </div>
              </div>

              {/* 标签 */}
              <div className="flex flex-wrap gap-2 mb-6">
                {artwork.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* 技术信息 */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">创作技法</h3>
                  <p className="text-gray-900">{artwork.technique}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">作品尺寸</h3>
                  <p className="text-gray-900">{artwork.dimensions}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">使用材料</h3>
                  <p className="text-gray-900">{artwork.materials}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">创作时间</h3>
                  <p className="text-gray-900">{artwork.createdAt}</p>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex items-center space-x-4 pb-6 border-b">
                <button
                  onClick={handleLike}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    artwork.isLiked
                      ? 'bg-red-50 text-red-500'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Heart className={`h-5 w-5 ${artwork.isLiked ? 'fill-current' : ''}`} />
                  <span>{artwork.likes}</span>
                </button>
                
                <button
                  onClick={handleSave}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    artwork.isSaved
                      ? 'bg-blue-50 text-blue-500'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Bookmark className={`h-5 w-5 ${artwork.isSaved ? 'fill-current' : ''}`} />
                  <span>收藏</span>
                </button>
                
                <button className="flex items-center space-x-2 px-4 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                  <Download className="h-5 w-5" />
                  <span>下载</span>
                </button>
                
                <div className="flex items-center text-gray-500">
                  <Eye className="h-5 w-5 mr-1" />
                  <span>{artwork.views}</span>
                </div>
              </div>

              {/* 评论区 */}
              <div className="pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  评论 ({artwork.comments})
                </h3>
                
                {/* 评论输入框 */}
                <div className="mb-6">
                  <div className="flex space-x-3">
                    <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                      👤
                    </div>
                    <div className="flex-1">
                      <textarea
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="写下你的评论..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        rows={3}
                      />
                      <div className="flex justify-end mt-2">
                        <button
                          onClick={handleComment}
                          disabled={!commentText.trim()}
                          className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                        >
                          <Send className="h-4 w-4 mr-2" />
                          发送
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* 评论列表 */}
                <div className="space-y-4">
                  {artwork.commentsData.map((comment) => (
                    <div key={comment.id} className="flex space-x-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-sm">
                        {comment.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-900">{comment.author}</h4>
                            <span className="text-sm text-gray-500">{comment.createdAt}</span>
                          </div>
                          <p className="text-gray-700">{comment.content}</p>
                        </div>
                        
                        <div className="flex items-center space-x-4 mt-2 text-sm">
                          <button
                            className={`flex items-center space-x-1 transition-colors ${
                              comment.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                            }`}
                          >
                            <Heart className={`h-4 w-4 ${comment.isLiked ? 'fill-current' : ''}`} />
                            <span>{comment.likes}</span>
                          </button>
                          <button className="text-gray-500 hover:text-purple-500">
                            回复
                          </button>
                        </div>
                        
                        {/* 回复 */}
                        {comment.replies && comment.replies.length > 0 && (
                          <div className="ml-4 mt-3 space-y-3">
                            {comment.replies.map((reply) => (
                              <div key={reply.id} className="flex space-x-3">
                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs">
                                  {reply.avatar}
                                </div>
                                <div className="flex-1">
                                  <div className="bg-gray-50 rounded-lg p-3">
                                    <div className="flex items-center justify-between mb-1">
                                      <h5 className="font-medium text-gray-900 text-sm">{reply.author}</h5>
                                      <span className="text-xs text-gray-500">{reply.createdAt}</span>
                                    </div>
                                    <p className="text-gray-700 text-sm">{reply.content}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 右侧 - 作者信息和相关作品 */}
          <div className="space-y-6">
            {/* 作者信息 */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">创作者</h3>
                <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                  <Flag className="h-4 w-4 text-gray-400" />
                </button>
              </div>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center text-2xl">
                  {artwork.author.avatar}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{artwork.author.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{artwork.author.bio}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{artwork.author.followers.toLocaleString()} 粉丝</span>
                    <span>{artwork.author.artworks} 作品</span>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={handleFollow}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                    isFollowingAuthor
                      ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      : 'bg-purple-500 text-white hover:bg-purple-600'
                  }`}
                >
                  {isFollowingAuthor ? '已关注' : '关注'}
                </button>
                <button className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <MessageCircle className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* 相关作品 */}
            {artwork.relatedArtworks.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">相关作品</h3>
                
                <div className="grid grid-cols-2 gap-3">
                  {artwork.relatedArtworks.map((related) => (
                    <Link
                      key={related.id}
                      href={`/artwork/${related.id}`}
                      className="group cursor-pointer"
                    >
                      <div className="aspect-square rounded-lg overflow-hidden mb-2">
                        <img 
                          src={related.imageUrl} 
                          alt={related.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <h4 className="text-sm font-medium text-gray-900 truncate group-hover:text-purple-600 transition-colors">
                        {related.title}
                      </h4>
                      <p className="text-xs text-gray-500">{related.author}</p>
                      <div className="flex items-center text-xs text-gray-500 mt-1">
                        <Heart className="h-3 w-3 mr-1" />
                        {related.likes}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* 作品统计 */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">作品数据</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">浏览量</span>
                  <span className="font-medium text-gray-900">{artwork.views.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">点赞数</span>
                  <span className="font-medium text-gray-900">{artwork.likes.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">评论数</span>
                  <span className="font-medium text-gray-900">{artwork.comments}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">收藏数</span>
                  <span className="font-medium text-gray-900">{Math.floor(artwork.likes * 0.3)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}