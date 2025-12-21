"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Heart, MessageCircle, User, Calendar, TrendingUp } from "lucide-react";

// 模拟数据
const mockWorks = [
  {
    id: 1,
    title: "我的第100天绘画作品 - 山水画",
    author: "艺术家小明",
    avatar: "/api/placeholder/40/40",
    thumbnail: "/api/placeholder/300/200",
    category: "绘画",
    likes: 234,
    comments: 45,
    time: "2小时前",
    progress: 75
  },
  {
    id: 2,
    title: "JavaScript算法练习 - 排序算法优化",
    author: "程序员小红",
    avatar: "/api/placeholder/40/40",
    thumbnail: "/api/placeholder/300/200",
    category: "编程",
    likes: 156,
    comments: 23,
    time: "5小时前",
    progress: 60
  },
  {
    id: 3,
    title: "钢琴练习第30天 - 月光奏鸣曲",
    author: "音乐爱好者小张",
    avatar: "/api/placeholder/40/40",
    thumbnail: "/api/placeholder/300/200",
    category: "乐器",
    likes: 189,
    comments: 34,
    time: "1天前",
    progress: 45
  },
  {
    id: 4,
    title: "UI设计作品集整理",
    author: "设计师小李",
    avatar: "/api/placeholder/40/40",
    thumbnail: "/api/placeholder/300/200",
    category: "设计",
    likes: 267,
    comments: 56,
    time: "1天前",
    progress: 85
  }
];

const categories = ["全部", "绘画", "编程", "乐器", "设计", "写作", "摄影", "其他"];

export default function Community() {
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredWorks = mockWorks.filter(work => {
    const matchesCategory = selectedCategory === "全部" || work.category === selectedCategory;
    const matchesSearch = work.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          work.author.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">技能社区</h1>
        <p className="text-gray-600 mb-6">
          发现学习伙伴，分享进步成果，互相鼓励成长
        </p>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="搜索作品或用户..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedCategory === category
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100">今日活跃</p>
              <p className="text-2xl font-bold">1,234</p>
            </div>
            <TrendingUp className="h-8 w-8 text-orange-200" />
          </div>
        </div>
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">新作品</p>
              <p className="text-2xl font-bold">89</p>
            </div>
            <MessageCircle className="h-8 w-8 text-blue-200" />
          </div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">师徒配对</p>
              <p className="text-2xl font-bold">45</p>
            </div>
            <User className="h-8 w-8 text-purple-200" />
          </div>
        </div>
      </div>

      {/* Works Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWorks.map(work => (
          <div key={work.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            {/* Thumbnail */}
            <div className="relative">
              <img 
                src={work.thumbnail} 
                alt={work.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-full text-xs font-semibold text-orange-600">
                {work.category}
              </div>
              {/* Progress Bar */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-3">
                <div className="flex items-center justify-between text-white text-xs mb-1">
                  <span>学习进度</span>
                  <span>{work.progress}%</span>
                </div>
                <div className="w-full bg-white/30 rounded-full h-1.5">
                  <div 
                    className="bg-orange-500 h-1.5 rounded-full"
                    style={{ width: `${work.progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                {work.title}
              </h3>
              
              {/* Author Info */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <img 
                    src={work.avatar} 
                    alt={work.author}
                    className="w-6 h-6 rounded-full"
                  />
                  <span className="text-sm text-gray-600">{work.author}</span>
                </div>
                <div className="flex items-center text-xs text-gray-500">
                  <Calendar className="h-3 w-3 mr-1" />
                  {work.time}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <button className="flex items-center space-x-1 text-gray-600 hover:text-red-500 transition-colors">
                  <Heart className="h-4 w-4" />
                  <span className="text-sm">{work.likes}</span>
                </button>
                <button className="flex items-center space-x-1 text-gray-600 hover:text-blue-500 transition-colors">
                  <MessageCircle className="h-4 w-4" />
                  <span className="text-sm">{work.comments}</span>
                </button>
                <Link 
                  href={`/work/${work.id}`}
                  className="text-sm text-orange-500 hover:text-orange-600 font-medium"
                >
                  查看详情
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <button className="px-6 py-3 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors">
          加载更多作品
        </button>
      </div>
    </div>
  );
}