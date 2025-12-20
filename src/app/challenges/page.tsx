"use client";

import { useState } from "react";
import Link from "next/link";
import { Trophy, Clock, Users, Target, Calendar, Star } from "lucide-react";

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
    image: "/api/placeholder/400/200",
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
    image: "/api/placeholder/400/200",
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
    image: "/api/placeholder/400/200",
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
    image: "/api/placeholder/400/200",
    progress: 0,
    status: "upcoming"
  }
];

const categories = ["全部", "编程", "绘画", "乐器", "设计", "写作", "其他"];
const difficulties = ["全部", "初级", "中等", "高级"];

export default function Challenges() {
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [selectedDifficulty, setSelectedDifficulty] = useState("全部");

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

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">技能挑战</h1>
        <p className="text-gray-600 mb-6">
          参与挑战，与社区成员一起成长，赢取奖励和荣誉
        </p>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <Trophy className="h-8 w-8 text-orange-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-orange-600">12</div>
            <div className="text-sm text-gray-600">进行中挑战</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <Users className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-600">2,891</div>
            <div className="text-sm text-gray-600">总参与人数</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <Star className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-600">156</div>
            <div className="text-sm text-gray-600">完成挑战</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <Target className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-600">89%</div>
            <div className="text-sm text-gray-600">平均完成率</div>
          </div>
        </div>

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
        <button className="px-8 py-3 bg-white text-orange-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors">
          创建挑战
        </button>
      </div>
    </div>
  );
}