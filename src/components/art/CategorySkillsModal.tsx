"use client";

import { useState } from "react";
import { 
  X, 
  Users, 
  Clock, 
  Star, 
  BookOpen, 
  Play,
  TrendingUp,
  Award,
  Target,
  Lightbulb
} from "lucide-react";

interface Skill {
  id: string;
  name: string;
  description: string;
  difficulty: '初级' | '中级' | '高级';
  duration: string;
  students: number;
  rating: number;
  modules: number;
  tags: string[];
  trending?: boolean;
}

interface CategorySkillsModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: {
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    skills: string[];
  };
}

const mockSkills: Record<string, Skill[]> = {
  painting: [
    {
      id: 'watercolor',
      name: '水彩画基础',
      description: '学习水彩画的基本技法，包括湿画法、干画法、渐变等',
      difficulty: '初级',
      duration: '2-3个月',
      students: 3456,
      rating: 4.8,
      modules: 8,
      tags: ['色彩理论', '技法', '透明水彩'],
      trending: true
    },
    {
      id: 'oil-painting',
      name: '油画入门',
      description: '掌握油画材料的特性和基本绘画技巧',
      difficulty: '中级',
      duration: '4-6个月',
      students: 2341,
      rating: 4.7,
      modules: 12,
      tags: ['油画技法', '色彩', '构图']
    },
    {
      id: 'sketching',
      name: '素描基础',
      description: '从基础线条到明暗关系，建立扎实的素描功底',
      difficulty: '初级',
      duration: '2-4个月',
      students: 4567,
      rating: 4.9,
      modules: 10,
      tags: ['线条', '明暗', '透视']
    }
  ],
  digital: [
    {
      id: 'procreate',
      name: 'Procreate数字绘画',
      description: '使用iPad进行数字绘画创作',
      difficulty: '初级',
      duration: '1-2个月',
      students: 2103,
      rating: 4.8,
      modules: 6,
      tags: ['iPad', '数字绘画', '便携'],
      trending: true
    },
    {
      id: 'photoshop',
      name: 'Photoshop绘画',
      description: '专业数字绘画软件应用技巧',
      difficulty: '中级',
      duration: '3-5个月',
      students: 3678,
      rating: 4.6,
      modules: 15,
      tags: ['数字绘画', '后期', '合成']
    }
  ],
  design: [
    {
      id: 'ui-design',
      name: 'UI设计基础',
      description: '用户界面设计的核心原理和实践',
      difficulty: '中级',
      duration: '4-6个月',
      students: 2890,
      rating: 4.7,
      modules: 12,
      tags: ['界面设计', '用户体验', '软件'],
      trending: true
    },
    {
      id: 'graphic-design',
      name: '平面设计',
      description: '视觉传达设计的基本理论和技巧',
      difficulty: '初级',
      duration: '3-4个月',
      students: 3234,
      rating: 4.6,
      modules: 10,
      tags: ['视觉设计', '排版', '色彩']
    }
  ]
};

export default function CategorySkillsModal({ 
  isOpen, 
  onClose, 
  category 
}: CategorySkillsModalProps) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  if (!isOpen) return null;

  const skills = mockSkills[category.id] || [];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case '初级': return 'bg-green-100 text-green-800';
      case '中级': return 'bg-yellow-100 text-yellow-800';
      case '高级': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStartLearning = (skillId: string) => {
    setSelectedSkill(skillId);
    // 这里可以添加跳转到学习页面的逻辑
    console.log('开始学习:', skillId);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className={`bg-gradient-to-r ${category.color} p-6 text-white`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              {category.icon}
              <h2 className="text-2xl font-bold">{category.name} - 技能探索</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <p className="text-white/90">{category.description}</p>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              可学习的技能 ({skills.length})
            </h3>
            <p className="text-gray-600">
              选择一个技能开始你的学习之旅
            </p>
          </div>

          <div className="grid gap-4">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="border border-gray-200 rounded-xl p-6 hover:border-purple-300 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">{skill.name}</h4>
                      {skill.trending && (
                        <div className="flex items-center text-red-500 text-sm">
                          <TrendingUp className="h-4 w-4 mr-1" />
                          热门
                        </div>
                      )}
                    </div>
                    <p className="text-gray-600 mb-3">{skill.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {skill.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(skill.difficulty)}`}>
                    {skill.difficulty}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center text-purple-500 mb-1">
                      <Users className="h-4 w-4 mr-1" />
                      <span className="font-semibold">{skill.students}</span>
                    </div>
                    <div className="text-xs text-gray-500">学习人数</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center text-blue-500 mb-1">
                      <Clock className="h-4 w-4 mr-1" />
                      <span className="font-semibold">{skill.duration}</span>
                    </div>
                    <div className="text-xs text-gray-500">学习时长</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center text-yellow-500 mb-1">
                      <Star className="h-4 w-4 mr-1 fill-current" />
                      <span className="font-semibold">{skill.rating}</span>
                    </div>
                    <div className="text-xs text-gray-500">用户评分</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center text-green-500 mb-1">
                      <BookOpen className="h-4 w-4 mr-1" />
                      <span className="font-semibold">{skill.modules}</span>
                    </div>
                    <div className="text-xs text-gray-500">课程模块</div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => handleStartLearning(skill.id)}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                      selectedSkill === skill.id
                        ? 'bg-green-500 text-white'
                        : 'bg-purple-500 text-white hover:bg-purple-600'
                    }`}
                  >
                    {selectedSkill === skill.id ? (
                      <>
                        <Award className="inline h-4 w-4 mr-2" />
                        已选择
                      </>
                    ) : (
                      <>
                        <Play className="inline h-4 w-4 mr-2" />
                        开始学习
                      </>
                    )}
                  </button>
                  
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    <Target className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {skills.length === 0 && (
            <div className="text-center py-12">
              <Lightbulb className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">该分类暂时没有可学习的技能</p>
              <p className="text-gray-400 text-sm mt-2">敬请期待更多精彩内容</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}