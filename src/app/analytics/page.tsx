"use client";

import { useState } from "react";
import { LineChart, Line, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, Clock, Award, Target, Download, BarChart3 } from "lucide-react";

// 模拟数据
const learningData = [
  { date: "01-01", hours: 2.5, skills: 1 },
  { date: "01-02", hours: 3, skills: 2 },
  { date: "01-03", hours: 1.5, skills: 1 },
  { date: "01-04", hours: 4, skills: 2 },
  { date: "01-05", hours: 2, skills: 1 },
  { date: "01-06", hours: 3.5, skills: 2 },
  { date: "01-07", hours: 2.8, skills: 1 },
];

const skillProgressData = [
  { skill: "JavaScript", current: 75, target: 85, hours: 1200 },
  { skill: "React", current: 60, target: 80, hours: 800 },
  { skill: "水彩画", current: 45, target: 60, hours: 600 },
  { skill: "钢琴", current: 30, target: 50, hours: 400 },
];

const radarData = [
  { subject: "技术能力", A: 75, fullMark: 100 },
  { subject: "创造力", A: 65, fullMark: 100 },
  { subject: "坚持性", A: 85, fullMark: 100 },
  { subject: "学习效率", A: 70, fullMark: 100 },
  { subject: "作品质量", A: 60, fullMark: 100 },
  { subject: "社区互动", A: 80, fullMark: 100 },
];

const categoryData = [
  { name: "编程", value: 45, color: "#f97316" },
  { name: "绘画", value: 30, color: "#3b82f6" },
  { name: "乐器", value: 25, color: "#10b981" },
];

const weeklyData = [
  { day: "周一", hours: 2.5 },
  { day: "周二", hours: 3 },
  { day: "周三", hours: 1.5 },
  { day: "周四", hours: 4 },
  { day: "周五", hours: 2 },
  { day: "周六", hours: 3.5 },
  { day: "周日", hours: 2.8 },
];

const achievements = [
  { id: 1, name: "编程新手", date: "2024-01-01", type: "milestone" },
  { id: 2, name: "连续学习7天", date: "2024-01-08", type: "streak" },
  { id: 3, name: "作品分享者", date: "2024-01-15", type: "social" },
  { id: 4, name: "技能达人", date: "2024-01-20", type: "skill" },
];

export default function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState("week");
  const [selectedChart, setSelectedChart] = useState("overview");

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80')] bg-cover bg-center bg-no-repeat" />
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/90 via-blue-900/80 to-indigo-900/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/30 to-transparent" />
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float-delayed" />
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-float-slow" />
        </div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
              <BarChart3 className="h-4 w-4 text-cyan-300" />
              <span className="text-sm font-medium text-white">数据洞察中心</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                数据分析
                <br />
                <span className="bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                  智慧决策
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-cyan-100 max-w-4xl mx-auto leading-relaxed">
                深入了解你的学习轨迹，数据驱动成长，让每一次进步都看得见
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">数据分析</h1>
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="h-4 w-4" />
              <span>导出报告</span>
            </button>
          </div>
        </div>

        {/* Period Selector */}
        <div className="flex space-x-2 mb-6">
          {["week", "month", "quarter", "year"].map(period => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedPeriod === period
                  ? "bg-cyan-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {period === "week" ? "本周" : period === "month" ? "本月" : period === "quarter" ? "本季度" : "本年"}
            </button>
          ))}
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">总学习时长</p>
                <p className="text-2xl font-bold">127.5h</p>
              </div>
              <Clock className="h-8 w-8 text-orange-200" />
            </div>
            <div className="flex items-center mt-2 text-xs">
              <TrendingUp className="h-3 w-3 mr-1" />
              <span>比上周增长 12%</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">技能提升</p>
                <p className="text-2xl font-bold">+15%</p>
              </div>
              <Award className="h-8 w-8 text-blue-200" />
            </div>
            <div className="flex items-center mt-2 text-xs">
              <TrendingUp className="h-3 w-3 mr-1" />
              <span>4项技能进步</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">完成作品</p>
                <p className="text-2xl font-bold">23</p>
              </div>
              <Target className="h-8 w-8 text-green-200" />
            </div>
            <div className="flex items-center mt-2 text-xs">
              <TrendingUp className="h-3 w-3 mr-1" />
              <span>本周新增 5个</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">获得成就</p>
                <p className="text-2xl font-bold">8</p>
              </div>
              <Award className="h-8 w-8 text-purple-200" />
            </div>
            <div className="flex items-center mt-2 text-xs">
              <TrendingUp className="h-3 w-3 mr-1" />
              <span>本月新增 3个</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Tabs */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex space-x-2 mb-6 border-b border-gray-200">
          {["overview", "skills", "habits", "achievements"].map(chart => (
            <button
              key={chart}
              onClick={() => setSelectedChart(chart)}
              className={`px-4 py-2 font-medium transition-colors border-b-2 ${
                selectedChart === chart
                  ? "text-orange-500 border-orange-500"
                  : "text-gray-600 border-transparent hover:text-gray-900"
              }`}
            >
              {chart === "overview" ? "总览" : chart === "skills" ? "技能分析" : chart === "habits" ? "学习习惯" : "成就记录"}
            </button>
          ))}
        </div>

        {/* Overview Charts */}
        {selectedChart === "overview" && (
          <div className="space-y-6">
            {/* Learning Trend */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">学习趋势</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={learningData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="hours" stroke="#f97316" name="学习时长(小时)" strokeWidth={2} />
                  <Line type="monotone" dataKey="skills" stroke="#3b82f6" name="技能练习次数" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Category Distribution */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">技能分布</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">学习习惯雷达图</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar name="能力值" dataKey="A" stroke="#f97316" fill="#f97316" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Skills Analysis */}
        {selectedChart === "skills" && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">技能进度分析</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={skillProgressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="skill" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="current" fill="#f97316" name="当前水平" />
                <Bar dataKey="target" fill="#e5e7eb" name="目标水平" />
              </BarChart>
            </ResponsiveContainer>

            <div className="grid md:grid-cols-2 gap-4">
              {skillProgressData.map((skill, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{skill.skill}</span>
                    <span className="text-sm text-gray-600">{skill.hours}小时</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex-1">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${skill.current}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-sm font-medium text-orange-600">{skill.current}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Learning Habits */}
        {selectedChart === "habits" && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">本周学习习惯</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="hours" fill="#f97316" name="学习时长(小时)" />
              </BarChart>
            </ResponsiveContainer>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600 mb-1">19.3h</div>
                <div className="text-sm text-gray-600">本周总学习时长</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 mb-1">2.8h</div>
                <div className="text-sm text-gray-600">日均学习时长</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600 mb-1">周四</div>
                <div className="text-sm text-gray-600">最高效学习日</div>
              </div>
            </div>
          </div>
        )}

        {/* Achievements */}
        {selectedChart === "achievements" && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">成就时间线</h3>
            <div className="space-y-3">
              {achievements.map(achievement => (
                <div key={achievement.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className={`w-3 h-3 rounded-full ${
                    achievement.type === "milestone" ? "bg-orange-500" :
                    achievement.type === "streak" ? "bg-blue-500" :
                    achievement.type === "social" ? "bg-green-500" : "bg-purple-500"
                  }`} />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{achievement.name}</div>
                    <div className="text-sm text-gray-600">{achievement.date}</div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    achievement.type === "milestone" ? "bg-orange-100 text-orange-600" :
                    achievement.type === "streak" ? "bg-blue-100 text-blue-600" :
                    achievement.type === "social" ? "bg-green-100 text-green-600" : "bg-purple-100 text-purple-600"
                  }`}>
                    {achievement.type === "milestone" ? "里程碑" :
                     achievement.type === "streak" ? "连续" :
                     achievement.type === "social" ? "社交" : "技能"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}