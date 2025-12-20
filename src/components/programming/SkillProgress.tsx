"use client";

import { useState } from "react";
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Target,
  Award,
  Calendar,
  CheckCircle,
  Code2,
  Database,
  Globe,
  Shield,
  Cpu
} from "lucide-react";

interface SkillProgress {
  id: string;
  name: string;
  category: string;
  level: number;
  currentXP: number;
  totalXP: number;
  hoursStudied: number;
  nextMilestone: string;
  streak: number;
  icon: React.ReactNode;
  recentActivities: Activity[];
}

interface Activity {
  id: string;
  type: 'completed' | 'practice' | 'milestone';
  title: string;
  timestamp: string;
  xpGained: number;
}

const mockSkillProgress: SkillProgress[] = [
  {
    id: "1",
    name: "JavaScript",
    category: "前端开发",
    level: 12,
    currentXP: 2450,
    totalXP: 3000,
    hoursStudied: 127,
    nextMilestone: "中级开发者",
    streak: 15,
    icon: <Code2 className="h-5 w-5" />,
    recentActivities: [
      {
        id: "1",
        type: "completed",
        title: "完成React Hooks课程",
        timestamp: "2小时前",
        xpGained: 150
      },
      {
        id: "2",
        type: "practice",
        title: "练习异步编程",
        timestamp: "5小时前",
        xpGained: 50
      },
      {
        id: "3",
        type: "milestone",
        title: "达到12级",
        timestamp: "1天前",
        xpGained: 200
      }
    ]
  },
  {
    id: "2",
    name: "Python",
    category: "后端开发",
    level: 8,
    currentXP: 1650,
    totalXP: 2000,
    hoursStudied: 89,
    nextMilestone: "数据处理专家",
    streak: 7,
    icon: <Cpu className="h-5 w-5" />,
    recentActivities: [
      {
        id: "4",
        type: "completed",
        title: "完成Django项目",
        timestamp: "1天前",
        xpGained: 180
      },
      {
        id: "5",
        type: "practice",
        title: "练习数据分析",
        timestamp: "2天前",
        xpGained: 75
      }
    ]
  },
  {
    id: "3",
    name: "React",
    category: "前端开发",
    level: 6,
    currentXP: 980,
    totalXP: 1500,
    hoursStudied: 56,
    nextMilestone: "React专家",
    streak: 3,
    icon: <Globe className="h-5 w-5" />,
    recentActivities: [
      {
        id: "6",
        type: "completed",
        title: "完成状态管理课程",
        timestamp: "3天前",
        xpGained: 120
      }
    ]
  }
];

const SkillProgress: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillProgress>(mockSkillProgress[0]);
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  const getProgressPercentage = (current: number, total: number) => {
    return Math.round((current / total) * 100);
  };

  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'practice': return <Target className="h-4 w-4 text-blue-500" />;
      case 'milestone': return <Award className="h-4 w-4 text-yellow-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">技能进度追踪</h3>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">时间范围:</span>
          {[
            { key: 'week', label: '本周' },
            { key: 'month', label: '本月' },
            { key: 'year', label: '今年' }
          ].map((range) => (
            <button
              key={range.key}
              onClick={() => setTimeRange(range.key as typeof timeRange)}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                timeRange === range.key
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* 技能选择 */}
      <div className="flex space-x-4 overflow-x-auto pb-2">
        {mockSkillProgress.map((skill) => (
          <button
            key={skill.id}
            onClick={() => setSelectedSkill(skill)}
            className={`flex items-center space-x-3 p-3 rounded-lg border transition-all whitespace-nowrap ${
              selectedSkill.id === skill.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            {skill.icon}
            <div className="text-left">
              <div className="font-medium text-gray-900">{skill.name}</div>
              <div className="text-sm text-gray-500">Level {skill.level}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* 进度概览 */}
        <div className="md:col-span-2 space-y-6">
          {/* 主要进度卡片 */}
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                {selectedSkill.icon}
                <div>
                  <h4 className="text-xl font-bold">{selectedSkill.name}</h4>
                  <p className="text-blue-100">{selectedSkill.category}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">Level {selectedSkill.level}</div>
                <div className="text-blue-100 text-sm">{selectedSkill.nextMilestone}</div>
              </div>
            </div>

            {/* XP进度条 */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span>经验值: {selectedSkill.currentXP}/{selectedSkill.totalXP}</span>
                <span>{getProgressPercentage(selectedSkill.currentXP, selectedSkill.totalXP)}%</span>
              </div>
              <div className="w-full bg-blue-900/50 rounded-full h-3">
                <div 
                  className="bg-white rounded-full h-3 transition-all duration-300"
                  style={{ width: `${getProgressPercentage(selectedSkill.currentXP, selectedSkill.totalXP)}%` }}
                />
              </div>
            </div>

            {/* 统计数据 */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Clock className="h-4 w-4 mr-1" />
                  <span className="font-semibold">{selectedSkill.hoursStudied}h</span>
                </div>
                <div className="text-xs text-blue-100">学习时长</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span className="font-semibold">{selectedSkill.streak}天</span>
                </div>
                <div className="text-xs text-blue-100">连续学习</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Target className="h-4 w-4 mr-1" />
                  <span className="font-semibold">{selectedSkill.recentActivities.length}</span>
                </div>
                <div className="text-xs text-blue-100">今日活动</div>
              </div>
            </div>
          </div>

          {/* 最近活动 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-4">最近活动</h4>
            <div className="space-y-3">
              {selectedSkill.recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  {getActivityIcon(activity.type)}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <p className="text-xs text-gray-500">{activity.timestamp}</p>
                  </div>
                  <div className="text-sm font-semibold text-green-600">+{activity.xpGained} XP</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 侧边栏统计 */}
        <div className="space-y-6">
          {/* 总体统计 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              本月统计
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">总学习时长</span>
                <span className="font-semibold">42.5小时</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">获得经验</span>
                <span className="font-semibold text-green-600">+1,250 XP</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">完成任务</span>
                <span className="font-semibold">18个</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">最长连续</span>
                <span className="font-semibold text-orange-600">15天</span>
              </div>
            </div>
          </div>

          {/* 成就徽章 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Award className="h-5 w-5 mr-2" />
              最新成就
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Star className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">代码大师</p>
                  <p className="text-xs text-gray-500">完成100个编程练习</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">学习达人</p>
                  <p className="text-xs text-gray-500">连续学习7天</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 添加Star图标的导入
import { Star } from "lucide-react";

export default SkillProgress;