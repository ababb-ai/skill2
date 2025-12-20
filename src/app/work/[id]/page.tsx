"use client";

import { useState } from "react";
import { Heart, MessageCircle, Share2, Download, Eye, Clock, Calendar, Award } from "lucide-react";

// 模拟作品数据
const workData = {
  id: 1,
  title: "我的第100天绘画作品 - 山水画",
  description: "经过100天的水彩画练习，这是我的第一幅完整的山水画作品。从最初的线稿到最终的色彩渲染，每一步都充满了挑战和收获。",
  category: "绘画",
  author: {
    name: "艺术家小明",
    avatar: "/api/placeholder/40/40",
    id: "artist123"
  },
  images: [
    "/api/placeholder/800/600",
    "/api/placeholder/400/300",
    "/api/placeholder/400/300"
  ],
  tags: ["水彩画", "山水画", "第100天", "练习作品"],
  stats: {
    views: 1234,
    likes: 234,
    comments: 45,
    shares: 12
  },
  createdAt: "2024-01-15",
  learningHours: 120,
  skillLevel: "中级",
  materials: ["水彩纸", "水彩颜料", "画笔", "调色盘"],
  progress: 75,
  aiFeedback: {
    score: 85,
    strengths: ["色彩搭配和谐", "构图平衡", "笔触自然"],
    improvements: ["背景层次感可以更强", "细节处理可以更精细"],
    suggestions: ["尝试不同的纸张纹理", "增加色彩渐变练习"]
  }
};

// 模拟评论数据
const comments = [
  {
    id: 1,
    author: "小红",
    avatar: "/api/placeholder/32/32",
    content: "太棒了！色彩运用真的很棒，特别是远山的层次感。",
    time: "2小时前",
    likes: 12
  },
  {
    id: 2,
    author: "美术老师李",
    avatar: "/api/placeholder/32/32",
    content: "构图很好，建议可以试试在前景增加一些细节，让画面更有层次。",
    time: "5小时前",
    likes: 8
  }
];

export default function WorkDetail() {
  const [isLiked, setIsLiked] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [newComment, setNewComment] = useState("");

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleComment = () => {
    // 处理评论提交
    if (newComment.trim()) {
      console.log("提交评论:", newComment);
      setNewComment("");
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-medium">
            {workData.category}
          </span>
          <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
            练习作品
          </span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600">
          <Eye className="h-4 w-4" />
          <span className="text-sm">{workData.stats.views} 浏览</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title and Description */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{workData.title}</h1>
            <p className="text-gray-700 leading-relaxed">{workData.description}</p>
          </div>

          {/* Image Gallery */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative">
                <img 
                  src={workData.images[selectedImage]} 
                  alt={workData.title}
                  className="w-full h-96 object-contain bg-gray-50 rounded-lg"
                />
                <div className="absolute bottom-4 right-4 flex space-x-2">
                  <button className="p-2 bg-white/80 backdrop-blur rounded-lg hover:bg-white transition-colors">
                    <Download className="h-4 w-4" />
                  </button>
                  <button className="p-2 bg-white/80 backdrop-blur rounded-lg hover:bg-white transition-colors">
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              {/* Thumbnail Gallery */}
              <div className="flex space-x-2 overflow-x-auto">
                {workData.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? "border-orange-500" : "border-gray-200"
                    }`}
                  >
                    <img 
                      src={image} 
                      alt={`作品图片 ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Work Details */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">作品信息</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-orange-500" />
                  <span className="text-gray-600">学习时长：</span>
                  <span className="font-medium">{workData.learningHours}小时</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Award className="h-5 w-5 text-purple-500" />
                  <span className="text-gray-600">技能水平：</span>
                  <span className="font-medium">{workData.skillLevel}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-blue-500" />
                  <span className="text-gray-600">创作时间：</span>
                  <span className="font-medium">{workData.createdAt}</span>
                </div>
              </div>
              <div>
                <div className="text-gray-600 mb-2">使用材料：</div>
                <div className="flex flex-wrap gap-2">
                  {workData.materials.map((material, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      {material}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Progress */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">学习进度</span>
                <span className="text-orange-600 font-medium">{workData.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${workData.progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">标签</h3>
            <div className="flex flex-wrap gap-2">
              {workData.tags.map((tag, index) => (
                <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-orange-100 hover:text-orange-600 transition-colors cursor-pointer">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Comments Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">评论 ({workData.stats.comments})</h3>
            
            {/* Comment Input */}
            <div className="mb-6">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="分享你的想法..."
                className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                rows={3}
              />
              <div className="flex justify-end mt-2">
                <button 
                  onClick={handleComment}
                  className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                >
                  发表评论
                </button>
              </div>
            </div>

            {/* Comments List */}
            <div className="space-y-4">
              {comments.map(comment => (
                <div key={comment.id} className="flex space-x-3 p-4 bg-gray-50 rounded-lg">
                  <img 
                    src={comment.avatar} 
                    alt={comment.author}
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-900">{comment.author}</span>
                      <span className="text-sm text-gray-500">{comment.time}</span>
                    </div>
                    <p className="text-gray-700 mb-2">{comment.content}</p>
                    <button className="flex items-center space-x-1 text-gray-600 hover:text-red-500 transition-colors">
                      <Heart className="h-4 w-4" />
                      <span className="text-sm">{comment.likes}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Author Info */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">作者</h3>
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={workData.author.avatar} 
                alt={workData.author.name}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <div className="font-medium text-gray-900">{workData.author.name}</div>
                <div className="text-sm text-gray-600">艺术爱好者</div>
              </div>
            </div>
            <button className="w-full py-2 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors">
              关注作者
            </button>
          </div>

          {/* Stats */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">互动数据</h3>
            <div className="space-y-3">
              <button 
                onClick={handleLike}
                className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                  isLiked ? "bg-red-50 text-red-600" : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Heart className={`h-5 w-5 ${isLiked ? "fill-current" : ""}`} />
                  <span>点赞</span>
                </div>
                <span className="font-medium">{workData.stats.likes}</span>
              </button>
              <button className="w-full flex items-center justify-between p-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-2">
                  <MessageCircle className="h-5 w-5" />
                  <span>评论</span>
                </div>
                <span className="font-medium">{workData.stats.comments}</span>
              </button>
              <button className="w-full flex items-center justify-between p-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-2">
                  <Share2 className="h-5 w-5" />
                  <span>分享</span>
                </div>
                <span className="font-medium">{workData.stats.shares}</span>
              </button>
            </div>
          </div>

          {/* AI Feedback */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">AI 评估</h3>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500 mb-1">{workData.aiFeedback.score}</div>
                <div className="text-sm text-gray-600">综合评分</div>
              </div>
              
              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">亮点</div>
                <div className="space-y-1">
                  {workData.aiFeedback.strengths.map((strength, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm text-green-600">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                      <span>{strength}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">改进建议</div>
                <div className="space-y-1">
                  {workData.aiFeedback.improvements.map((improvement, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm text-blue-600">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                      <span>{improvement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}