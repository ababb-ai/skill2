"use client";

import { useState } from "react";
import { 
  FileText, 
  TrendingUp, 
  Users, 
  Target, 
  PlayCircle, 
  CheckCircle, 
  AlertCircle,
  Lightbulb,
  BarChart3,
  Award,
  X,
  ArrowRight,
  RotateCcw
} from "lucide-react";

interface CaseStudy {
  id: string;
  title: string;
  company: string;
  industry: string;
  difficulty: '初级' | '中级' | '高级';
  duration: string;
  description: string;
  objectives: string[];
  challenges: string[];
  solutions: string[];
  results: {
    metric: string;
    value: string;
    change: string;
  }[];
  keyLearnings: string[];
  simulationAvailable: boolean;
}

const CaseAnalysis = () => {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'challenges' | 'solutions' | 'results'>('overview');
  const [showSimulation, setShowSimulation] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{[key: number]: string}>({});
  const [simulationCompleted, setSimulationCompleted] = useState(false);

  const caseStudies: CaseStudy[] = [
    {
      id: '1',
      title: '数字化转型成功案例：传统零售到电商巨头',
      company: 'TechMart',
      industry: '零售电商',
      difficulty: '中级',
      duration: '45分钟',
      description: '分析传统零售企业如何通过数字化转型实现业务增长，包括线上线下融合、供应链优化、用户体验提升等关键策略。',
      objectives: [
        '理解数字化转型的核心要素',
        '学习线上线下业务整合策略',
        '掌握客户体验优化方法'
      ],
      challenges: [
        '传统业务模式固化，员工抵触变革',
        '技术基础设施落后，数据孤岛严重',
        '竞争对手众多，市场份额下降'
      ],
      solutions: [
        '分阶段实施数字化转型计划',
        '建设统一的数据中台，打通信息孤岛',
        '推出会员体系，提升客户忠诚度'
      ],
      results: [
        { metric: '销售额', value: '2.5亿', change: '+120%' },
        { metric: '用户增长', value: '50万', change: '+200%' },
        { metric: '运营效率', value: '40%', change: '+40%' }
      ],
      keyLearnings: [
        '数字化转型需要全员参与和文化变革',
        '数据驱动决策是成功的关键',
        '用户体验是核心竞争力'
      ],
      simulationAvailable: true
    },
    {
      id: '2',
      title: '初创企业快速成长：从0到1亿用户',
      company: 'DataFlow',
      industry: 'SaaS',
      difficulty: '高级',
      duration: '60分钟',
      description: '深入分析SaaS初创企业如何在3年内实现从0到1亿用户的突破，包括产品策略、市场推广、团队建设等方面。',
      objectives: [
        '学习初创企业增长策略',
        '理解产品市场匹配（PMF）的重要性',
        '掌握规模化运营的方法'
      ],
      challenges: [
        '资金有限，需要精打细算',
        '市场竞争激烈，差异化不明显',
        '团队能力需要快速提升'
      ],
      solutions: [
        '采用PLG（Product-Led Growth）策略',
        '建立用户反馈闭环，快速迭代',
        '建设高效的销售团队和渠道'
      ],
      results: [
        { metric: '用户规模', value: '1亿', change: '+10000%' },
        { metric: '收入', value: '5000万', change: '+800%' },
        { metric: '市场份额', value: '15%', change: '+12%' }
      ],
      keyLearnings: [
        '产品体验是最好的营销',
        '数据驱动能够显著提升效率',
        '团队文化决定了企业天花板'
      ],
      simulationAvailable: true
    },
    {
      id: '3',
      title: '危机管理实践：品牌声誉修复案例',
      company: 'SafeFood',
      industry: '食品饮料',
      difficulty: '中级',
      duration: '30分钟',
      description: '学习企业在面临产品质量危机时，如何通过有效的危机管理和公关策略修复品牌声誉。',
      objectives: [
        '掌握危机管理的基本原则',
        '学习危机沟通的策略和技巧',
        '了解品牌修复的长期策略'
      ],
      challenges: [
        '产品质量问题引发媒体关注',
        '消费者信任度急剧下降',
        '股价大幅波动，投资者信心受挫'
      ],
      solutions: [
        '建立危机应对小组，快速响应',
        '公开透明处理问题，承担社会责任',
        '推出质量改进计划，重建消费者信任'
      ],
      results: [
        { metric: '品牌评分', value: '8.2', change: '+35%' },
        { metric: '用户信任', value: '75%', change: '+50%' },
        { metric: '股价', value: '45元', change: '+25%' }
      ],
      keyLearnings: [
        '危机处理的速度和透明度至关重要',
        '真诚的道歉和负责任的态度能够挽回信任',
        '危机后的长期修复需要持续的投入'
      ],
      simulationAvailable: false
    }
  ];

  const renderStars = (difficulty: string) => {
    const starCount = difficulty === '初级' ? 1 : difficulty === '中级' ? 2 : 3;
    return (
      <div className="flex items-center space-x-1">
        {[...Array(starCount)].map((_, i) => (
          <Award key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
        ))}
        <span className="text-sm text-gray-600 ml-1">{difficulty}</span>
      </div>
    );
  };

  const renderCaseCard = (caseStudy: CaseStudy) => (
    <div
      key={caseStudy.id}
      onClick={() => setSelectedCase(caseStudy)}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 cursor-pointer hover:shadow-xl transition-all duration-200 card-hover"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h4 className="text-lg font-bold text-gray-900 mb-2">{caseStudy.title}</h4>
          <p className="text-sm text-gray-600 mb-2">
            <span className="font-medium">{caseStudy.company}</span> • {caseStudy.industry}
          </p>
        </div>
        {caseStudy.simulationAvailable && (
          <div className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
            可模拟
          </div>
        )}
      </div>

      <p className="text-gray-700 text-sm mb-4 leading-relaxed">
        {caseStudy.description}
      </p>

      <div className="flex items-center justify-between mb-4">
        {renderStars(caseStudy.difficulty)}
        <div className="flex items-center text-gray-500 text-sm">
          <BarChart3 className="h-4 w-4 mr-1" />
          {caseStudy.duration}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center text-indigo-600 text-sm font-medium">
          <FileText className="h-4 w-4 mr-1" />
          {caseStudy.objectives.length} 个学习目标
        </div>
        <div className="text-gray-400">
          <PlayCircle className="h-5 w-5" />
        </div>
      </div>
    </div>
  );

  const renderCaseDetail = () => {
    if (!selectedCase) return null;

    const tabContent = {
      overview: (
        <div className="space-y-6">
          <div>
            <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
              <Target className="h-5 w-5 mr-2 text-indigo-600" />
              学习目标
            </h5>
            <ul className="space-y-2">
              {selectedCase.objectives.map((objective, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{objective}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
              <Lightbulb className="h-5 w-5 mr-2 text-yellow-600" />
              关键学习点
            </h5>
            <ul className="space-y-2">
              {selectedCase.keyLearnings.map((learning, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{learning}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ),
      challenges: (
        <div className="space-y-4">
          <h5 className="font-semibold text-gray-900 flex items-center">
            <AlertCircle className="h-5 w-5 mr-2 text-red-600" />
            面临的挑战
          </h5>
          {selectedCase.challenges.map((challenge, index) => (
            <div key={index} className="bg-red-50 rounded-lg p-4">
              <p className="text-red-800 text-sm">{challenge}</p>
            </div>
          ))}
        </div>
      ),
      solutions: (
        <div className="space-y-4">
          <h5 className="font-semibold text-gray-900 flex items-center">
            <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
            解决方案
          </h5>
          {selectedCase.solutions.map((solution, index) => (
            <div key={index} className="bg-green-50 rounded-lg p-4">
              <p className="text-green-800 text-sm">{solution}</p>
            </div>
          ))}
        </div>
      ),
      results: (
        <div className="space-y-4">
          <h5 className="font-semibold text-gray-900 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2 text-blue-600" />
            实施成果
          </h5>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {selectedCase.results.map((result, index) => (
              <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-600 mb-1">{result.value}</div>
                <div className="text-sm text-gray-600 mb-2">{result.metric}</div>
                <div className="text-green-600 font-semibold text-sm">{result.change}</div>
              </div>
            ))}
          </div>
        </div>
      )
    };

    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedCase.title}</h3>
            <p className="text-gray-600">
              <span className="font-medium">{selectedCase.company}</span> • {selectedCase.industry}
            </p>
          </div>
          <button
            onClick={() => setSelectedCase(null)}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            返回列表
          </button>
        </div>

        <div className="flex space-x-1 mb-6 bg-gray-100 rounded-lg p-1">
          {Object.keys(tabContent).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`flex-1 px-4 py-2 rounded-md transition-all text-sm font-medium ${
                activeTab === tab
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab === 'overview' ? '概览' : 
               tab === 'challenges' ? '挑战' :
               tab === 'solutions' ? '方案' : '成果'}
            </button>
          ))}
        </div>

        <div className="min-h-[400px]">
          {tabContent[activeTab as keyof typeof tabContent]}
        </div>

        {selectedCase.simulationAvailable && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <button 
              onClick={() => {
                setShowSimulation(true);
                setCurrentStep(0);
                setUserAnswers({});
                setSimulationCompleted(false);
              }}
              className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <PlayCircle className="h-5 w-5" />
              <span>开始模拟练习</span>
            </button>
          </div>
        )}
      </div>
    );
  };

  const simulationSteps = [
    {
      id: 1,
      title: "背景分析",
      description: "请分析当前案例的背景情况",
      question: "根据案例描述，你认为这个企业面临的核心问题是什么？",
      options: [
        "市场竞争激烈，增长放缓",
        "内部管理混乱，效率低下", 
        "技术落后，创新能力不足",
        "资金短缺，发展受限"
      ],
      correctAnswer: 0
    },
    {
      id: 2,
      title: "策略制定",
      description: "制定相应的解决方案",
      question: "面对这些问题，你会优先采取哪种策略？",
      options: [
        "加大市场推广投入",
        "优化内部管理流程",
        "加强技术创新投入", 
        "寻求外部融资支持"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      title: "资源配置",
      description: "合理分配有限资源",
      question: "如果预算有限，你会如何分配资源？",
      options: [
        "70%市场推广，30%内部优化",
        "50%市场推广，50%内部优化",
        "30%市场推广，70%内部优化",
        "全部投入到一个领域"
      ],
      correctAnswer: 1
    }
  ];

  const renderSimulationModal = () => {
    if (!showSimulation || !selectedCase) return null;

    const currentStepData = simulationSteps[currentStep];
    const isLastStep = currentStep === simulationSteps.length - 1;
    const userAnswer = userAnswers[currentStep];

    const handleSubmitAnswer = () => {
      if (userAnswer === undefined) {
        alert("请选择一个答案");
        return;
      }

      if (isLastStep) {
        setSimulationCompleted(true);
      } else {
        setCurrentStep(currentStep + 1);
      }
    };

    const calculateScore = () => {
      let correct = 0;
      simulationSteps.forEach((step, index) => {
        if (userAnswers[index] === step.correctAnswer.toString()) {
          correct++;
        }
      });
      return Math.round((correct / simulationSteps.length) * 100);
    };

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h3 className="text-xl font-bold text-gray-900">案例模拟练习</h3>
              <p className="text-sm text-gray-600 mt-1">{selectedCase.title}</p>
            </div>
            <button
              onClick={() => setShowSimulation(false)}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {!simulationCompleted ? (
            <div className="p-6 space-y-6">
              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / simulationSteps.length) * 100}%` }}
                />
              </div>

              {/* Step Info */}
              <div className="text-center">
                <div className="inline-flex items-center px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-4">
                  第 {currentStep + 1} 步 / 共 {simulationSteps.length} 步
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">{currentStepData.title}</h4>
                <p className="text-gray-600">{currentStepData.description}</p>
              </div>

              {/* Question */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 mb-3">{currentStepData.question}</h5>
                <div className="space-y-2">
                  {currentStepData.options.map((option, index) => (
                    <label
                      key={index}
                      className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-white transition-colors"
                    >
                      <input
                        type="radio"
                        name="answer"
                        value={index}
                        checked={userAnswer === index.toString()}
                        onChange={(e) => setUserAnswers({...userAnswers, [currentStep]: e.target.value})}
                        className="mr-3"
                      />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4">
                <button
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>上一步</span>
                </button>

                <button
                  onClick={handleSubmitAnswer}
                  className="flex items-center space-x-2 px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  <span>{isLastStep ? '完成练习' : '下一步'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6 space-y-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">练习完成！</h4>
                <div className="text-3xl font-bold text-indigo-600 mb-2">
                  得分：{calculateScore()}%
                </div>
                <p className="text-gray-600">
                  你已完成 {selectedCase.title} 的模拟练习
                </p>
              </div>

              <div className="bg-indigo-50 rounded-lg p-4">
                <h5 className="font-semibold text-indigo-900 mb-2">练习总结</h5>
                <div className="space-y-2 text-sm text-indigo-800">
                  <div className="flex justify-between">
                    <span>总题数：</span>
                    <span>{simulationSteps.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>正确数：</span>
                    <span>{simulationSteps.filter((step, index) => userAnswers[index] === step.correctAnswer.toString()).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>用时：</span>
                    <span>约5分钟</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setCurrentStep(0);
                    setUserAnswers({});
                    setSimulationCompleted(false);
                  }}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>重新练习</span>
                </button>
                <button
                  onClick={() => setShowSimulation(false)}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  <span>返回</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {!selectedCase ? (
        <>
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-900">案例分析和模拟练习</h3>
            <FileText className="h-5 w-5 text-indigo-500" />
          </div>

          <div className="grid gap-6">
            {caseStudies.map(renderCaseCard)}
          </div>
        </>
      ) : (
        renderCaseDetail()
      )}
      {renderSimulationModal()}
    </div>
  );
};

export default CaseAnalysis;