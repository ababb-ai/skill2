"use client";

import { useState } from "react";
import Link from "next/link";
import { Trophy, Clock, Users, Target, Calendar, Star, X, Plus } from "lucide-react";
import { request } from "@/lib/request";

// 模拟挑战数据
const challenges = [
  {
    id: 1,
    title: "30天JavaScript算法挑战",
    description: "每天一道算法题，提升编程思维和代码能力",
    category: "编程",
    difficulty: "中等",
    participants: 1234,
    duration: "30天",
    startDate: "2024-01-20",
    endDate: "2024-02-19",
    reward: "算法大师徽章 + 100积分",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=JavaScript%20algorithm%20challenge%20with%20code%20snippets%20and%20problem%20solving%20concepts%2C%20programming%20challenge%20banner&image_size=landscape_4_3",
    progress: 65,
    status: "ongoing"
  },
  {
    id: 2,
    title: "水彩画每日一练",
    description: "连续30天每天完成一幅水彩画作品，记录成长轨迹",
    category: "绘画",
    difficulty: "初级",
    participants: 856,
    duration: "30天",
    startDate: "2024-01-15",
    endDate: "2024-02-14",
    reward: "艺术新星徽章 + 50积分",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Watercolor%20painting%20practice%20with%20art%20supplies%20and%20colorful%20paintings%2C%20art%20challenge%20banner&image_size=landscape_4_3",
    progress: 40,
    status: "ongoing"
  },
  {
    id: 3,
    title: "钢琴入门21天",
    description: "从零基础到能弹奏简单曲目的21天挑战",
    category: "乐器",
    difficulty: "初级",
    participants: 567,
    duration: "21天",
    startDate: "2024-01-25",
    endDate: "2024-02-14",
    reward: "音乐新手徽章 + 30积分",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Piano%20beginner%20practice%20with%20musical%20notes%20and%20piano%20keys%2C%20music%20challenge%20banner&image_size=landscape_4_3",
    progress: 20,
    status: "upcoming"
  },
  {
    id: 4,
    title: "React项目开发马拉松",
    description: "7天内完成一个完整的React应用项目",
    category: "编程",
    difficulty: "高级",
    participants: 234,
    duration: "7天",
    startDate: "2024-02-01",
    endDate: "2024-02-07",
    reward: "全栈开发者徽章 + 200积分",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=React%20project%20development%20with%20code%20editor%20and%20React%20components%2C%20coding%20marathon%20banner&image_size=landscape_4_3",
    progress: 0,
    status: "upcoming"
  }
];

const categories = ["全部", "编程", "绘画", "乐器", "设计", "写作", "其他"];
const difficulties = ["全部", "初级", "中等", "高级"];

export default function Challenges() {
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [selectedDifficulty, setSelectedDifficulty] = useState("全部");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newChallenge, setNewChallenge] = useState({
    title: "",
    description: "",
    category: "编程",
    difficulty: "初级",
    duration: "7天",
    reward: "",
    startDate: new Date().toISOString().split('T')[0],
    image: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredChallenges = challenges.filter(challenge => {
    const matchesCategory = selectedCategory === "全部" || challenge.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "全部" || challenge.difficulty === selectedDifficulty;
    return matchesCategory && matchesDifficulty;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case "初级": return "text-green-600 bg-green-100";
      case "中等": return "text-yellow-600 bg-yellow-100";
      case "高级": return "text-red-600 bg-red-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusText = (status: string) => {
    switch(status) {
      case "ongoing": return "进行中";
      case "upcoming": return "即将开始";
      case "completed": return "已结束";
      default: return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "ongoing": return "text-blue-600 bg-blue-100";
      case "upcoming": return "text-green-600 bg-green-100";
      case "completed": return "text-gray-600 bg-gray-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const handleCreateChallenge = async () => {
    if (!newChallenge.title || !newChallenge.description || !newChallenge.reward) {
      alert("请填写必要的挑战信息");
      return;
    }

    setIsSubmitting(true);
    try {
      // 生成挑战图片
      const imagePrompt = `${newChallenge.title} ${newChallenge.description} challenge banner`;
      const imageUrl = `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(imagePrompt)}&image_size=landscape_4_3`;

      // 计算结束日期
      const startDate = new Date(newChallenge.startDate);
      const durationDays = parseInt(newChallenge.duration);
      const endDate = new Date(startDate);
      endDate.setDate(startDate.getDate() + durationDays);

      // 准备挑战数据
      const challengeData = {
        title: newChallenge.title,
        description: newChallenge.description,
        category: newChallenge.category,
        difficulty: newChallenge.difficulty,
        duration: newChallenge.duration,
        reward: newChallenge.reward,
        startDate: newChallenge.startDate,
        endDate: endDate.toISOString().split('T')[0],
        image: imageUrl,
        participants: 0,
        progress: 0,
        status: "upcoming"
      };

      // 调用后端API创建挑战
      const response = await request('/challenges/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(challengeData)
      });

      // 刷新页面或更新挑战列表
      alert("挑战创建成功！");
      setShowCreateModal(false);
      setNewChallenge({
        title: "",
        description: "",
        category: "编程",
        difficulty: "初级",
        duration: "7天",
        reward: "",
        startDate: new Date().toISOString().split('T')[0],
        image: ""
      });
    } catch (error) {
      console.error('创建挑战失败:', error);
      alert("创建挑战失败，请稍后重试");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80')] bg-cover bg-center bg-no-repeat" />
          <div className="absolute inset-0 bg-gradient-to-br from-orange-900/90 via-amber-900/80 to-yellow-900/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600/30 to-transparent" />
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-amber-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float-delayed" />
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-float-slow" />
        </div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
              <Trophy className="h-4 w-4 text-yellow-300" />
              <span className="text-sm font-medium text-white">技能挑战中心</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                技能挑战
                <br />
                <span className="bg-gradient-to-r from-orange-300 to-yellow-300 bg-clip-text text-transparent">
                  突破自我
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-orange-100 max-w-4xl mx-auto leading-relaxed">
                参与挑战，与社区成员一起成长，赢取奖励和荣誉，见证自己的进步
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">12</div>
                <div className="text-sm text-orange-200">进行中挑战</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">2,891</div>
                <div className="text-sm text-orange-200">总参与人数</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">156</div>
                <div className="text-sm text-orange-200">完成挑战</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">89%</div>
                <div className="text-sm text-orange-200">平均完成率</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4">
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
          <div className="flex gap-2 flex-wrap">
            {difficulties.map(difficulty => (
              <button
                key={difficulty}
                onClick={() => setSelectedDifficulty(difficulty)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedDifficulty === difficulty
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {difficulty}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Challenges List */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredChallenges.map(challenge => (
          <div key={challenge.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            {/* Challenge Image */}
            <div className="relative">
              <img 
                src={challenge.image} 
                alt={challenge.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-2 left-2 flex gap-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(challenge.difficulty)}`}>
                  {challenge.difficulty}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(challenge.status)}`}>
                  {getStatusText(challenge.status)}
                </span>
              </div>
              <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-full text-xs font-medium text-orange-600">
                {challenge.category}
              </div>
            </div>

            {/* Challenge Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{challenge.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-2">{challenge.description}</p>

              {/* Challenge Info */}
              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Users className="h-4 w-4" />
                  <span>{challenge.participants}人参与</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{challenge.duration}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span>{challenge.startDate}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Trophy className="h-4 w-4" />
                  <span className="text-orange-600 font-medium">{challenge.reward}</span>
                </div>
              </div>

              {/* Progress Bar (for ongoing challenges) */}
              {challenge.status === "ongoing" && (
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">挑战进度</span>
                    <span className="text-orange-600 font-medium">{challenge.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${challenge.progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Action Button */}
              <div className="flex gap-2">
                <button className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                  challenge.status === "ongoing" 
                    ? "bg-orange-500 text-white hover:bg-orange-600"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}>
                  {challenge.status === "ongoing" ? "继续挑战" : "立即参与"}
                </button>
                <Link 
                  href={`/challenge/${challenge.id}`}
                  className="flex-1 text-center py-2 px-4 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors font-medium"
                >
                  查看详情
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Challenge CTA */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">创建你自己的挑战</h2>
        <p className="mb-6">发起一个技能挑战，邀请社区成员一起学习和成长</p>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="px-8 py-3 bg-white text-orange-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
        >
          创建挑战
        </button>
      </div>

      {/* Create Challenge Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-xl font-bold text-gray-900">创建新挑战</h3>
              <button 
                onClick={() => setShowCreateModal(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">挑战标题</label>
                  <input
                    type="text"
                    value={newChallenge.title}
                    onChange={(e) => setNewChallenge({...newChallenge, title: e.target.value})}
                    placeholder="例如：30天JavaScript算法挑战"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">挑战类别</label>
                  <select
                    value={newChallenge.category}
                    onChange={(e) => setNewChallenge({...newChallenge, category: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    {categories.filter(cat => cat !== "全部").map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">难度等级</label>
                  <select
                    value={newChallenge.difficulty}
                    onChange={(e) => setNewChallenge({...newChallenge, difficulty: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    {difficulties.filter(diff => diff !== "全部").map(difficulty => (
                      <option key={difficulty} value={difficulty}>{difficulty}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">挑战时长</label>
                  <select
                    value={newChallenge.duration}
                    onChange={(e) => setNewChallenge({...newChallenge, duration: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="7天">7天</option>
                    <option value="14天">14天</option>
                    <option value="21天">21天</option>
                    <option value="30天">30天</option>
                    <option value="60天">60天</option>
                    <option value="90天">90天</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">挑战描述</label>
                <textarea
                  value={newChallenge.description}
                  onChange={(e) => setNewChallenge({...newChallenge, description: e.target.value})}
                  placeholder="详细描述你的挑战内容和目标..."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">挑战奖励</label>
                  <input
                    type="text"
                    value={newChallenge.reward}
                    onChange={(e) => setNewChallenge({...newChallenge, reward: e.target.value})}
                    placeholder="例如：算法大师徽章 + 100积分"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">开始日期</label>
                  <input
                    type="date"
                    value={newChallenge.startDate}
                    onChange={(e) => setNewChallenge({...newChallenge, startDate: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t flex justify-end space-x-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleCreateChallenge}
                disabled={isSubmitting}
                className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "创建中..." : "创建挑战"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}