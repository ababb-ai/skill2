'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  TrendingUp, 
  Target, 
  Award, 
  FileText, 
  BarChart3, 
  Clock, 
  Star, 
  CheckCircle, 
  AlertCircle,
  ChevronRight,
  Play,
  Download,
  Share2,
  BookOpen,
  Zap,
  Lightbulb,
  ArrowUpRight,
  Users,
  Calendar
} from 'lucide-react';

interface AIEvaluationCenterProps {
  skillType: string;
  skillCategory: string;
  skillIcon: string;
  totalUsers: number;
  description: string;
}

const AIEvaluationCenter = ({ 
  skillType, 
  skillCategory, 
  skillIcon, 
  totalUsers, 
  description 
}: AIEvaluationCenterProps) => {
  const [activeTab, setActiveTab] = useState<'assessment' | 'standards' | 'report' | 'suggestions'>('assessment');
  const [isAssessing, setIsAssessing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const evaluationStandards = [
    {
      category: '基础技能掌握',
      description: '评估核心概念和基本操作的理解程度',
      dimensions: [
        { name: '理论知识', weight: 20, description: '对相关理论知识的掌握程度' },
        { name: '基础操作', weight: 25, description: '基本技能操作的熟练度' },
        { name: '工具使用', weight: 15, description: '相关工具和软件的使用能力' }
      ]
    },
    {
      category: '实践应用能力',
      description: '评估将知识应用到实际项目中的能力',
      dimensions: [
        { name: '项目经验', weight: 20, description: '实际项目参与和完成情况' },
        { name: '问题解决', weight: 25, description: '分析和解决实际问题的能力' },
        { name: '创新能力', weight: 15, description: '创新思维和创造性解决方案' }
      ]
    },
    {
      category: '学习成长潜力',
      description: '评估学习态度和未来发展潜力',
      dimensions: [
        { name: '学习态度', weight: 15, description: '学习主动性和坚持性' },
        { name: '进步速度', weight: 10, description: '技能提升的速度和效率' },
        { name: '团队协作', weight: 10, description: '与他人合作的能力' }
      ]
    }
  ];

  const sampleReport = {
    overallScore: 78,
    level: '中级',
    assessedAt: '2024-01-15',
    strengths: [
      { skill: '理论基础扎实', score: 85, improvement: '+5%' },
      { skill: '实践能力强', score: 82, improvement: '+8%' },
      { skill: '学习态度积极', score: 88, improvement: '+12%' }
    ],
    weaknesses: [
      { skill: '高级应用', score: 65, suggestion: '增加复杂项目练习' },
      { skill: '团队协作', score: 70, suggestion: '参与更多团队项目' }
    ],
    recommendations: [
      {
        priority: 'high',
        title: '强化高级技能',
        description: '建议学习进阶课程，完成3-5个复杂项目',
        estimatedTime: '2-3个月',
        resources: ['高级教程', '实战项目', '导师指导']
      },
      {
        priority: 'medium',
        title: '提升协作能力',
        description: '参与社区项目，学习团队协作技巧',
        estimatedTime: '1-2个月',
        resources: ['协作指南', '团队项目', '沟通技巧']
      }
    ]
  };

  const learningSuggestions = [
    {
      level: '初级',
      description: '适合初学者的学习路径',
      suggestions: [
        { title: '基础概念学习', duration: '1-2周', difficulty: '⭐' },
        { title: '简单实践项目', duration: '2-4周', difficulty: '⭐⭐' },
        { title: '基础技能巩固', duration: '4-6周', difficulty: '⭐⭐' }
      ]
    },
    {
      level: '中级',
      description: '进阶技能提升计划',
      suggestions: [
        { title: '深度理论学习', duration: '2-3周', difficulty: '⭐⭐⭐' },
        { title: '综合项目实践', duration: '4-6周', difficulty: '⭐⭐⭐⭐' },
        { title: '专项技能强化', duration: '6-8周', difficulty: '⭐⭐⭐' }
      ]
    },
    {
      level: '高级',
      description: '专业技能精通路径',
      suggestions: [
        { title: '前沿技术探索', duration: '3-4周', difficulty: '⭐⭐⭐⭐⭐' },
        { title: '创新项目开发', duration: '8-12周', difficulty: '⭐⭐⭐⭐⭐' },
        { title: '导师能力培养', duration: '持续进行', difficulty: '⭐⭐⭐⭐' }
      ]
    }
  ];

  const handleStartAssessment = () => {
    setIsAssessing(true);
    setTimeout(() => {
      setIsAssessing(false);
      setShowResults(true);
      setActiveTab('report');
    }, 3000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-green-600';
    if (score >= 70) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 md:p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-5xl">{skillIcon}</div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">AI评估中心</h2>
              <p className="text-blue-100 mt-1">{skillType} - {skillCategory}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-blue-100">学习人数</div>
            <div className="text-2xl font-bold">{totalUsers.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 bg-gray-50">
        <div className="flex overflow-x-auto">
          {[
            { id: 'assessment', label: '技能评估', icon: Brain },
            { id: 'standards', label: '评估标准', icon: Target },
            { id: 'report', label: '示例报告', icon: FileText },
            { id: 'suggestions', label: '学习建议', icon: Lightbulb }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-4 md:px-6 py-4 text-sm md:text-base font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        {/* 技能评估入口 */}
        {activeTab === 'assessment' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <div className="text-center max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                开始你的AI技能评估
              </h3>
              <p className="text-gray-600 leading-relaxed mb-8">
                通过我们的AI智能评估系统，全面分析你的{skillType}技能水平，获得个性化的学习建议和发展路径。
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-blue-50 rounded-xl p-6 text-center">
                  <Clock className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-gray-900 mb-2">15-20分钟</h4>
                  <p className="text-gray-600 text-sm">完成评估时间</p>
                </div>
                <div className="bg-green-50 rounded-xl p-6 text-center">
                  <Brain className="h-12 w-12 text-green-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-gray-900 mb-2">AI智能分析</h4>
                  <p className="text-gray-600 text-sm">多维度技能评估</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-6 text-center">
                  <FileText className="h-12 w-12 text-purple-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-gray-900 mb-2">详细报告</h4>
                  <p className="text-gray-600 text-sm">个性化学习建议</p>
                </div>
              </div>

              {!showResults ? (
                <button
                  onClick={handleStartAssessment}
                  disabled={isAssessing}
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isAssessing ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                      AI正在评估中...
                    </>
                  ) : (
                    <>
                      <Play className="h-5 w-5 mr-2" />
                      开始评估
                    </>
                  )}
                </button>
              ) : (
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                  <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-gray-900 mb-2">评估完成！</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    你的综合评分：<span className="font-bold text-green-600">78分</span>
                  </p>
                  <button
                    onClick={() => setActiveTab('report')}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    查看详细报告 →
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* 评估标准和维度 */}
        {activeTab === 'standards' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                AI评估标准体系
              </h3>
              <p className="text-gray-600 max-w-3xl mx-auto">
                我们采用多维度评估体系，全面分析你的技能水平和发展潜力
              </p>
            </div>

            {evaluationStandards.map((category, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{category.category}</h4>
                    <p className="text-gray-600 text-sm mt-1">{category.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">
                      {category.dimensions.reduce((sum, d) => sum + d.weight, 0)}%
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {category.dimensions.map((dimension, dimIndex) => (
                    <div key={dimIndex} className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium text-gray-900">{dimension.name}</h5>
                        <span className="text-sm font-semibold text-blue-600">{dimension.weight}%</span>
                      </div>
                      <p className="text-gray-600 text-sm">{dimension.description}</p>
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                            style={{ width: `${dimension.weight}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-6 w-6 text-blue-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">评估说明</h4>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• 评估采用多维度综合评分体系，确保结果的客观性和准确性</li>
                    <li>• AI系统会根据你的答题情况实时调整难度，提供最适合的评估体验</li>
                    <li>• 评估结果会与同技能学习者进行对比，提供相对位置参考</li>
                    <li>• 所有评估数据严格保密，仅用于个人学习建议生成</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 示例评估报告 */}
        {activeTab === 'report' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                示例评估报告
              </h3>
              <p className="text-gray-600">
                查看完整的AI评估报告示例，了解你能获得的详细分析
              </p>
            </div>

            {/* 报告概览 */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">综合评估结果</h4>
                  <p className="text-gray-600">评估时间：{sampleReport.assessedAt}</p>
                </div>
                <div className="text-right">
                  <div className={`text-4xl font-bold ${getScoreColor(sampleReport.overallScore)}`}>
                    {sampleReport.overallScore}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">综合得分</div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-gray-900">{sampleReport.level}</div>
                  <div className="text-gray-600 text-sm">技能等级</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">+15%</div>
                  <div className="text-gray-600 text-sm">月度进步</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">85%</div>
                  <div className="text-gray-600 text-sm">超过用户</div>
                </div>
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="flex flex-wrap gap-3 justify-center">
              <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="h-4 w-4 mr-2" />
                下载报告
              </button>
              <button className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <Share2 className="h-4 w-4 mr-2" />
                分享结果
              </button>
              <button className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <Calendar className="h-4 w-4 mr-2" />
                预约下次评估
              </button>
            </div>
          </motion.div>
        )}

        {/* 学习建议 */}
        {activeTab === 'suggestions' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                个性化学习建议
              </h3>
              <p className="text-gray-600">
                基于你的评估结果，我们为你制定了专门的学习计划
              </p>
            </div>

            {learningSuggestions.map((level, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{level.level}阶段</h4>
                    <p className="text-gray-600 text-sm mt-1">{level.description}</p>
                  </div>
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {level.suggestions.length}个建议
                  </div>
                </div>

                <div className="space-y-3">
                  {level.suggestions.map((suggestion, sIndex) => (
                    <div key={sIndex} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors cursor-pointer">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="text-2xl">{suggestion.difficulty}</div>
                          <div>
                            <h5 className="font-medium text-gray-900">{suggestion.title}</h5>
                            <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                              <span className="flex items-center">
                                <Clock className="h-4 w-4 mr-1" />
                                {suggestion.duration}
                              </span>
                              <span className="flex items-center">
                                <Users className="h-4 w-4 mr-1" />
                                {Math.floor(Math.random() * 500 + 100)}人正在学习
                              </span>
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default AIEvaluationCenter;