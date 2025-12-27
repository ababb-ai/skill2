"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { 
  User, 
  Calendar, 
  MapPin, 
  Mail, 
  Award,
  TrendingUp,
  BookOpen,
  Target,
  Clock,
  Star,
  Settings,
  Edit,
  Heart,
  MessageCircle,
  Eye,
  Share2,
  MoreHorizontal,
  Trophy,
  Zap,
  Users,
  Activity,
  BarChart3,
  CheckCircle,
  Lock,
  Unlock,
  Gift,
  Flame
} from "lucide-react";

// 模拟用户数据
const mockUser = {
  id: "user123",
  name: "学习达人小李",
  avatar: "🏆",
  bio: "热爱学习，专注于设计和绘画技能提升。每天都在进步的路上！",
  joinDate: "2023-01-15",
  location: "北京",
  email: "xiaoli@example.com",
  level: 15,
  points: 9876,
  rank: "黄金学员",
  followers: 1234,
  following: 567,
  skills: ["UI设计", "插画", "水彩画", "产品设计"],
  achievements: [
    { id: 1, name: "连续学习30天", icon: "🔥", date: "2024-01-15", description: "坚持就是胜利！" },
    { id: 2, name: "作品获赞1000", icon: "❤️", date: "2024-01-10", description: "受到大家认可" },
    { id: 3, name: "社区活跃用户", icon: "⭐", date: "2024-01-05", description: "积极参与讨论" }
  ],
  learningPaths: [
    { 
      id: 1, 
      title: "UI设计从入门到精通", 
      progress: 75, 
      totalLessons: 120, 
      completedLessons: 90,
      difficulty: "中级",
      timeSpent: "45小时",
      estimatedTime: "60小时"
    },
    { 
      id: 2, 
      title: "水彩画基础课程", 
      progress: 45, 
      totalLessons: 80, 
      completedLessons: 36,
      difficulty: "初级",
      timeSpent: "20小时",
      estimatedTime: "40小时"
    },
    { 
      id: 3, 
      title: "产品思维培养", 
      progress: 60, 
      totalLessons: 60, 
      completedLessons: 36,
      difficulty: "高级",
      timeSpent: "30小时",
      estimatedTime: "50小时"
    }
  ],
  recentWorks: [
    {
      id: 1,
      title: "UI设计作品集整理",
      thumbnail: "/api/placeholder/300/200",
      category: "设计",
      likes: 267,
      comments: 56,
      views: 1456,
      time: "2天前",
      progress: 85
    },
    {
      id: 2,
      title: "水彩风景画练习",
      thumbnail: "/api/placeholder/300/200",
      category: "绘画",
      likes: 189,
      comments: 34,
      views: 892,
      time: "5天前",
      progress: 70
    },
    {
      id: 3,
      title: "移动端APP设计",
      thumbnail: "/api/placeholder/300/200",
      category: "设计",
      likes: 156,
      comments: 23,
      views: 678,
      time: "1周前",
      progress: 95
    }
  ],
  stats: {
    totalWorks: 45,
    totalLikes: 3456,
    totalComments: 789,
    totalViews: 12345,
    studyDays: 234,
    certificates: 12
  }
};

export default function ProfilePage() {
  const params = useParams();
  const userId = params.userId as string;
  
  const [activeTab, setActiveTab] = useState("overview");
  const [isFollowing, setIsFollowing] = useState(false);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const tabs = [
    { id: "overview", label: "概览", icon: <User className="h-4 w-4" /> },
    { id: "works", label: "作品", icon: <Star className="h-4 w-4" /> },
    { id: "paths", label: "学习路径", icon: <BookOpen className="h-4 w-4" /> },
    { id: "achievements", label: "成就", icon: <Trophy className="h-4 w-4" /> },
    { id: "activity", label: "动态", icon: <Activity className="h-4 w-4" /> }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
            {/* Avatar */}
            <div className="relative">
              <div className="w-32 h-32 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-6xl border-4 border-white/30">
                {mockUser.avatar}
              </div>
              <div className="absolute bottom-0 right-0 bg-yellow-400 text-yellow-900 rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm">
                Lv.{mockUser.level}
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold mb-2">{mockUser.name}</h1>
              <p className="text-xl text-white/90 mb-4">{mockUser.rank}</p>
              <p className="text-white/80 mb-6 max-w-2xl">{mockUser.bio}</p>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                <span className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  {mockUser.joinDate} 加入
                </span>
                <span className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {mockUser.location}
                </span>
                <span className="flex items-center">
                  <Mail className="h-4 w-4 mr-1" />
                  {mockUser.email}
                </span>
              </div>
            </div>

            {/* Stats and Actions */}
            <div className="flex flex-col items-center md:items-end space-y-4">
              <div className="flex space-x-6 text-center">
                <div>
                  <p className="text-2xl font-bold">{mockUser.followers.toLocaleString()}</p>
                  <p className="text-white/80 text-sm">关注者</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{mockUser.following.toLocaleString()}</p>
                  <p className="text-white/80 text-sm">关注中</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{mockUser.points.toLocaleString()}</p>
                  <p className="text-white/80 text-sm">积分</p>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={handleFollow}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                    isFollowing 
                      ? "bg-white/20 text-white hover:bg-white/30" 
                      : "bg-white text-purple-600 hover:bg-gray-100"
                  }`}
                >
                  {isFollowing ? "已关注" : "关注"}
                </button>
                <button className="px-6 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>私信</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Award className="h-5 w-5 mr-2 text-orange-500" />
            技能标签
          </h2>
          <div className="flex flex-wrap gap-2">
            {mockUser.skills.map((skill, index) => (
              <span key={index} className="px-4 py-2 bg-gradient-to-r from-orange-100 to-pink-100 text-orange-700 rounded-full text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-8">
          <div className="flex flex-wrap p-4">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? "bg-purple-500 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === "overview" && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 统计卡片 */}
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100">总作品数</p>
                    <p className="text-3xl font-bold">{mockUser.stats.totalWorks}</p>
                  </div>
                  <Star className="h-8 w-8 text-blue-200" />
                </div>
              </div>

              <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100">总获赞</p>
                    <p className="text-3xl font-bold">{mockUser.stats.totalLikes.toLocaleString()}</p>
                  </div>
                  <Heart className="h-8 w-8 text-orange-200" />
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100">学习天数</p>
                    <p className="text-3xl font-bold">{mockUser.stats.studyDays}</p>
                  </div>
                  <Flame className="h-8 w-8 text-green-200" />
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100">获得证书</p>
                    <p className="text-3xl font-bold">{mockUser.stats.certificates}</p>
                  </div>
                  <Trophy className="h-8 w-8 text-purple-200" />
                </div>
              </div>

              <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-pink-100">总评论数</p>
                    <p className="text-3xl font-bold">{mockUser.stats.totalComments}</p>
                  </div>
                  <MessageCircle className="h-8 w-8 text-pink-200" />
                </div>
              </div>

              <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-indigo-100">总浏览量</p>
                    <p className="text-3xl font-bold">{mockUser.stats.totalViews.toLocaleString()}</p>
                  </div>
                  <Eye className="h-8 w-8 text-indigo-200" />
                </div>
              </div>
            </div>
          )}

          {activeTab === "works" && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockUser.recentWorks.map(work => (
                <div key={work.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="relative">
                    <img 
                      src={work.thumbnail} 
                      alt={work.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-full text-xs font-semibold text-purple-600">
                      {work.category}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{work.title}</h3>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                      <span>{work.time}</span>
                      <span className="text-purple-500 font-medium">{work.progress}% 完成</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Heart className="h-3 w-3 mr-1" />
                          {work.likes}
                        </span>
                        <span className="flex items-center">
                          <MessageCircle className="h-3 w-3 mr-1" />
                          {work.comments}
                        </span>
                        <span className="flex items-center">
                          <Eye className="h-3 w-3 mr-1" />
                          {work.views}
                        </span>
                      </div>
                      <button className="text-purple-500 hover:text-purple-600 font-medium text-sm">
                        查看
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "paths" && (
            <div className="space-y-6">
              {mockUser.learningPaths.map(path => (
                <div key={path.id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{path.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">
                          {path.difficulty}
                        </span>
                        <span className="flex items-center">
                          <BookOpen className="h-4 w-4 mr-1" />
                          {path.completedLessons}/{path.totalLessons} 课时
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          已学 {path.timeSpent}
                        </span>
                        <span className="flex items-center">
                          <Target className="h-4 w-4 mr-1" />
                          预计 {path.estimatedTime}
                        </span>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors">
                      继续学习
                    </button>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                      <span>学习进度</span>
                      <span>{path.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-purple-400 to-purple-500 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${path.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "achievements" && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockUser.achievements.map(achievement => (
                <div key={achievement.id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">
                      {achievement.icon}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{achievement.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>
                    <div className="flex items-center justify-center text-xs text-gray-500">
                      <Calendar className="h-3 w-3 mr-1" />
                      {achievement.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "activity" && (
            <div className="space-y-4">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Star className="h-5 w-5 text-blue-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900">
                      <span className="font-medium">{mockUser.name}</span> 完成了学习路径 
                      <span className="text-purple-500 font-medium">《UI设计从入门到精通》</span>
                    </p>
                    <p className="text-sm text-gray-500 mt-1">2小时前</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Trophy className="h-5 w-5 text-green-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900">
                      <span className="font-medium">{mockUser.name}</span> 获得了成就 
                      <span className="text-orange-500 font-medium">《连续学习30天》</span>
                    </p>
                    <p className="text-sm text-gray-500 mt-1">1天前</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}