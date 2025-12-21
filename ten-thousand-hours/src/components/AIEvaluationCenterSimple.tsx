'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  Target, 
  FileText, 
  Lightbulb,
  Clock,
  CheckCircle,
  Play,
  Users
} from 'lucide-react';

interface AIEvaluationCenterSimpleProps {
  skillType: string;
  skillCategory: string;
  skillIcon: string;
  totalUsers: number;
  description: string;
}

const AIEvaluationCenterSimple = ({ 
  skillType, 
  skillCategory, 
  skillIcon, 
  totalUsers, 
  description 
}: AIEvaluationCenterSimpleProps) => {
  const [activeTab, setActiveTab] = useState<'assessment' | 'standards' | 'report' | 'suggestions'>('assessment');
  const [isAssessing, setIsAssessing] = useState(false);

  const handleStartAssessment = () => {
    setIsAssessing(true);
    setTimeout(() => {
      setIsAssessing(false);
      setActiveTab('report');
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-4xl">{skillIcon}</div>
            <div>
              <h2 className="text-xl font-bold">AI评估中心</h2>
              <p className="text-blue-100 text-sm">{skillType}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-blue-100">学习人数</div>
            <div className="text-xl font-bold">{totalUsers.toLocaleString()}</div>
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
              className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* 技能评估入口 */}
        {activeTab === 'assessment' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              开始你的AI技能评估
            </h3>
            <p className="text-gray-600 mb-6">
              通过AI智能评估系统，全面分析你的{skillType}技能水平
            </p>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 rounded-lg p-4">
                <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <h4 className="font-semibold text-sm">15-20分钟</h4>
                <p className="text-gray-600 text-xs">完成评估时间</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <Brain className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <h4 className="font-semibold text-sm">AI智能分析</h4>
                <p className="text-gray-600 text-xs">多维度技能评估</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <FileText className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <h4 className="font-semibold text-sm">详细报告</h4>
                <p className="text-gray-600 text-xs">个性化学习建议</p>
              </div>
            </div>

            <button
              onClick={handleStartAssessment}
              disabled={isAssessing}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50"
            >
              {isAssessing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  AI正在评估中...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  开始评估
                </>
              )}
            </button>
          </motion.div>
        )}

        {/* 评估标准 */}
        {activeTab === 'standards' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">AI评估标准体系</h3>
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">基础技能掌握 (40%)</h4>
                <p className="text-gray-600 text-sm mb-2">评估核心概念和基本操作的理解程度</p>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>理论知识 (20%)</div>
                  <div>基础操作 (25%)</div>
                  <div>工具使用 (15%)</div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">实践应用能力 (40%)</h4>
                <p className="text-gray-600 text-sm mb-2">评估将知识应用到实际项目中的能力</p>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>项目经验 (20%)</div>
                  <div>问题解决 (25%)</div>
                  <div>创新能力 (15%)</div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">学习成长潜力 (20%)</h4>
                <p className="text-gray-600 text-sm mb-2">评估学习态度和未来发展潜力</p>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>学习态度 (15%)</div>
                  <div>进步速度 (10%)</div>
                  <div>团队协作 (10%)</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 示例报告 */}
        {activeTab === 'report' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">示例评估报告</h3>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6 mb-4">
              <div className="text-3xl font-bold text-green-600 mb-2">78</div>
              <div className="text-gray-900 font-semibold mb-1">中级水平</div>
              <div className="text-gray-600 text-sm">综合评分 · 超过85%的学习者</div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-green-50 rounded-lg p-4 text-left">
                <h4 className="font-semibold text-green-800 mb-2">优势分析</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• 理论基础扎实 (85分)</li>
                  <li>• 实践能力强 (82分)</li>
                  <li>• 学习态度积极 (88分)</li>
                </ul>
              </div>
              <div className="bg-yellow-50 rounded-lg p-4 text-left">
                <h4 className="font-semibold text-yellow-800 mb-2">改进建议</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• 增强高级应用能力</li>
                  <li>• 提升团队协作技能</li>
                  <li>• 参与更多实战项目</li>
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {/* 学习建议 */}
        {activeTab === 'suggestions' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">个性化学习建议</h3>
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">初级阶段</h4>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">3个建议</span>
                </div>
                <div className="space-y-2">
                  <div className="bg-gray-50 rounded p-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">基础概念学习</span>
                      <span className="text-xs text-gray-500">1-2周 ⭐</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded p-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">简单实践项目</span>
                      <span className="text-xs text-gray-500">2-4周 ⭐⭐</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg p-6 text-center">
                <Users className="h-12 w-12 text-purple-600 mx-auto mb-3" />
                <h4 className="text-lg font-bold text-gray-900 mb-2">加入学习社区</h4>
                <p className="text-gray-600 mb-4">
                  与{totalUsers.toLocaleString()}位学习者一起，在{skillType}领域共同成长
                </p>
                <button className="px-4 py-2 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors">
                  加入社区
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default AIEvaluationCenterSimple;