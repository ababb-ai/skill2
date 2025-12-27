"use client";

import { useState } from "react";
import { 
  Briefcase, 
  TrendingUp, 
  Users, 
  BookOpen, 
  Target,
  CheckCircle,
  ArrowRight,
  Clock,
  DollarSign,
  Award,
  Lightbulb,
  Rocket,
  Shield,
  Heart,
  PlayCircle,
  X,
  Calendar,
  User
} from "lucide-react";

interface CareerPath {
  id: string;
  title: string;
  category: 'startup' | 'corporate' | 'freelance' | 'leadership';
  level: 'entry' | 'mid' | 'senior' | 'executive';
  duration: string;
  description: string;
  requirements: string[];
  skills: string[];
  salaryRange: string;
  growthRate: string;
  companies: string[];
  steps: {
    title: string;
    duration: string;
    description: string;
    skills: string[];
  }[];
  successStories: {
    name: string;
    role: string;
    company: string;
    achievement: string;
    timeframe: string;
  }[];
}

const CareerGuide = () => {
  const [selectedPath, setSelectedPath] = useState<CareerPath | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [showPlanningModal, setShowPlanningModal] = useState(false);
  const [planningData, setPlanningData] = useState({
    currentRole: '',
    experience: '',
    skills: '',
    goals: '',
    timeline: ''
  });

  const careerPaths: CareerPath[] = [
    {
      id: '1',
      title: '科技创业公司创始人',
      category: 'startup',
      level: 'executive',
      duration: '5-10年',
      description: '从零开始创建科技公司，打造创新产品，建立团队，获得融资并实现规模化增长。',
      requirements: [
        '有创新想法或技术背景',
        '强烈的风险承担能力',
        '优秀的领导力和沟通能力',
        '一定的启动资金或融资能力'
      ],
      skills: [
        '产品管理',
        '团队建设',
        '融资技巧',
        '市场策略',
        '财务管理'
      ],
      salaryRange: '0-无限（股权收益）',
      growthRate: '极高',
      companies: ['各类初创公司', '孵化器', '加速器'],
      steps: [
        {
          title: '想法验证阶段',
          duration: '6-12个月',
          description: '市场调研、产品原型、用户验证',
          skills: ['市场分析', '产品设计', '用户研究']
        },
        {
          title: '团队组建阶段',
          duration: '6-12个月',
          description: '招募核心团队、建立组织架构、文化建设',
          skills: ['人才招聘', '团队管理', '文化建设']
        },
        {
          title: '融资发展阶段',
          duration: '12-24个月',
          description: '种子轮、A轮、B轮融资，产品迭代',
          skills: ['融资路演', '投资人关系', '产品迭代']
        },
        {
          title: '规模化扩张阶段',
          duration: '2-5年',
          description: '市场扩张、团队扩张、盈利模式优化',
          skills: ['规模化运营', '国际化', '盈利优化']
        }
      ],
      successStories: [
        {
          name: '李明',
          role: 'CEO',
          company: 'AI科技公司',
          achievement: '3年内完成B轮融资，估值10亿',
          timeframe: '2021-2024'
        },
        {
          name: '王芳',
          role: '联合创始人',
          company: '电商平台',
          achievement: '用户突破100万，获得阿里巴巴投资',
          timeframe: '2020-2023'
        }
      ]
    },
    {
      id: '2',
      title: '企业高级管理者',
      category: 'corporate',
      level: 'executive',
      duration: '10-15年',
      description: '在大中型企业中担任高级管理职位，负责战略制定、团队领导和业务增长。',
      requirements: [
        '相关行业8年以上经验',
        '优秀的领导和管理能力',
        '强烈的商业敏锐度',
        '良好的沟通和协调能力'
      ],
      skills: [
        '战略规划',
        '团队管理',
        '财务分析',
        '项目管理',
        '变革管理'
      ],
      salaryRange: '50-200万',
      growthRate: '稳定',
      companies: ['世界500强', '大型国企', '知名民营企业'],
      steps: [
        {
          title: '基层管理阶段',
          duration: '2-3年',
          description: '担任团队主管或部门经理',
          skills: ['基础管理', '团队协调', '目标制定']
        },
        {
          title: '中层管理阶段',
          duration: '3-5年',
          description: '担任部门总监或区域负责人',
          skills: ['部门管理', '跨部门协作', '绩效管理']
        },
        {
          title: '高层管理阶段',
          duration: '3-5年',
          description: '担任副总裁或事业部总经理',
          skills: ['战略执行', '业务发展', '组织变革']
        },
        {
          title: '高管阶段',
          duration: '2-3年',
          description: '担任CEO、COO、CFO等高管职位',
          skills: ['战略制定', '资本运作', '公共关系']
        }
      ],
      successStories: [
        {
          name: '张伟',
          role: 'COO',
          company: '制造业巨头',
          achievement: '主导数字化转型，效率提升40%',
          timeframe: '2015-2023'
        },
        {
          name: '陈静',
          role: 'CFO',
          company: '互联网公司',
          achievement: '成功IPO，市值500亿',
          timeframe: '2018-2023'
        }
      ]
    },
    {
      id: '3',
      title: '自由职业专家',
      category: 'freelance',
      level: 'mid',
      duration: '3-8年',
      description: '在特定领域建立专业品牌，为客户提供高价值服务，实现工作自由和收入增长。',
      requirements: [
        '在专业领域有深厚积累',
        '良好的自我管理能力',
        '客户开发和维护能力',
        '持续学习适应变化'
      ],
      skills: [
        '专业技能',
        '客户管理',
        '项目管理',
        '财务管理',
        '个人品牌'
      ],
      salaryRange: '20-100万',
      growthRate: '中等',
      companies: ['自主创业', '咨询公司', '平台合作'],
      steps: [
        {
          title: '专业积累阶段',
          duration: '1-2年',
          description: '深度学习专业技能，建立作品集',
          skills: ['专业技能', '作品制作', '案例分析']
        },
        {
          title: '客户开发阶段',
          duration: '1-2年',
          description: '建立客户网络，提升服务质量',
          skills: ['客户开发', '服务交付', '口碑建设']
        },
        {
          title: '品牌建立阶段',
          duration: '1-3年',
          description: '打造个人品牌，提高议价能力',
          skills: ['品牌营销', '内容创作', '社交网络']
        },
        {
          title: '规模化阶段',
          duration: '1-2年',
          description: '团队化运作，服务多元化',
          skills: ['团队管理', '服务标准化', '产品化']
        }
      ],
      successStories: [
        {
          name: '赵磊',
          role: 'UI/UX设计师',
          company: '自由职业',
          achievement: '年入80万，服务50+知名品牌',
          timeframe: '2018-2024'
        },
        {
          name: '刘婷',
          role: '商业顾问',
          company: '独立咨询',
          achievement: '出版3本书，建立培训体系',
          timeframe: '2019-2024'
        }
      ]
    },
    {
      id: '4',
      title: '技术领导者',
      category: 'leadership',
      level: 'senior',
      duration: '8-12年',
      description: '在技术领域担任领导角色，负责技术战略制定、团队建设和创新驱动。',
      requirements: [
        '深厚的技术背景',
        '优秀的团队领导能力',
        '前瞻性的技术视野',
        '强烈的创新意识'
      ],
      skills: [
        '技术架构',
        '团队管理',
        '技术战略',
        '创新管理',
        '产品思维'
      ],
      salaryRange: '40-150万',
      growthRate: '高',
      companies: ['科技公司', '互联网公司', '金融科技'],
      steps: [
        {
          title: '技术专家阶段',
          duration: '2-3年',
          description: '成为某一技术领域的专家',
          skills: ['深度技术', '问题解决', '技术分享']
        },
        {
          title: '架构师阶段',
          duration: '2-3年',
          description: '负责系统架构设计和技术选型',
          skills: ['系统设计', '技术决策', '性能优化']
        },
        {
          title: '技术经理阶段',
          duration: '2-3年',
          description: '管理技术团队，制定技术规划',
          skills: ['团队管理', '技术规划', '项目管理']
        },
        {
          title: 'CTO阶段',
          duration: '2-3年',
          description: '制定技术战略，驱动技术创新',
          skills: ['技术战略', '创新管理', '商业洞察']
        }
      ],
      successStories: [
        {
          name: '周明',
          role: 'CTO',
          company: '独角兽公司',
          achievement: '带领团队从50人发展到500人',
          timeframe: '2016-2023'
        },
        {
          name: '吴霞',
          role: '技术VP',
          company: '上市公司',
          achievement: '主导技术架构重构，支撑10倍业务增长',
          timeframe: '2017-2023'
        }
      ]
    }
  ];

  const categories = [
    { id: 'all', name: '全部路径', icon: <Target className="h-4 w-4" /> },
    { id: 'startup', name: '创业路径', icon: <Rocket className="h-4 w-4" /> },
    { id: 'corporate', name: '企业路径', icon: <Briefcase className="h-4 w-4" /> },
    { id: 'freelance', name: '自由职业', icon: <Users className="h-4 w-4" /> },
    { id: 'leadership', name: '领导路径', icon: <Award className="h-4 w-4" /> }
  ];

  const levels = [
    { id: 'all', name: '全部级别' },
    { id: 'entry', name: '初级' },
    { id: 'mid', name: '中级' },
    { id: 'senior', name: '高级' },
    { id: 'executive', name: '高管' }
  ];

  const filteredPaths = careerPaths.filter(path => {
    const matchesCategory = selectedCategory === 'all' || path.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || path.level === selectedLevel;
    return matchesCategory && matchesLevel;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'startup': return <Rocket className="h-5 w-5 text-orange-600" />;
      case 'corporate': return <Briefcase className="h-5 w-5 text-blue-600" />;
      case 'freelance': return <Users className="h-5 w-5 text-green-600" />;
      case 'leadership': return <Award className="h-5 w-5 text-purple-600" />;
      default: return <Target className="h-5 w-5 text-gray-600" />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'entry': return 'bg-green-100 text-green-800';
      case 'mid': return 'bg-blue-100 text-blue-800';
      case 'senior': return 'bg-purple-100 text-purple-800';
      case 'executive': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderPathCard = (path: CareerPath) => (
    <div
      key={path.id}
      onClick={() => setSelectedPath(path)}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 cursor-pointer hover:shadow-xl transition-all duration-200 card-hover"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          {getCategoryIcon(path.category)}
          <div>
            <h4 className="text-lg font-bold text-gray-900">{path.title}</h4>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(path.level)}`}>
                {levels.find(l => l.id === path.level)?.name}
              </span>
              <span className="text-sm text-gray-600">{path.duration}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-green-600">{path.salaryRange}</div>
          <div className="text-sm text-gray-600">薪资范围</div>
        </div>
      </div>

      <p className="text-gray-700 text-sm mb-4 leading-relaxed">
        {path.description}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="flex items-center text-indigo-600 text-sm font-medium mb-1">
            <TrendingUp className="h-4 w-4 mr-1" />
            增长率
          </div>
          <div className="font-semibold text-gray-900">{path.growthRate}</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="flex items-center text-indigo-600 text-sm font-medium mb-1">
            <Briefcase className="h-4 w-4 mr-1" />
            适合企业
          </div>
          <div className="font-semibold text-gray-900">{path.companies.length}</div>
        </div>
      </div>

      <div className="mb-4">
        <div className="text-sm text-gray-600 mb-2">核心技能要求：</div>
        <div className="flex flex-wrap gap-1">
          {path.skills.slice(0, 4).map((skill, index) => (
            <span key={index} className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded text-xs">
              {skill}
            </span>
          ))}
          {path.skills.length > 4 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
              +{path.skills.length - 4}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center text-indigo-600 text-sm font-medium">
          <BookOpen className="h-4 w-4 mr-1" />
          {path.steps.length} 个发展阶段
        </div>
        <ArrowRight className="h-5 w-5 text-gray-400" />
      </div>
    </div>
  );

  const renderPathDetail = () => {
    if (!selectedPath) return null;

    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            {getCategoryIcon(selectedPath.category)}
            <div>
              <h3 className="text-xl font-bold text-gray-900">{selectedPath.title}</h3>
              <div className="flex items-center space-x-3 mt-1 text-sm text-gray-600">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(selectedPath.level)}`}>
                  {levels.find(l => l.id === selectedPath.level)?.name}
                </span>
                <span>{selectedPath.duration}</span>
                <span>{selectedPath.salaryRange}</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setSelectedPath(null)}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            返回列表
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
              <Target className="h-5 w-5 mr-2 text-indigo-600" />
              路径概述
            </h5>
            <p className="text-gray-700 leading-relaxed">{selectedPath.description}</p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 text-center">
              <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-lg font-bold text-green-600">{selectedPath.salaryRange}</div>
              <div className="text-sm text-gray-600">薪资范围</div>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 text-center">
              <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-lg font-bold text-blue-600">{selectedPath.growthRate}</div>
              <div className="text-sm text-gray-600">增长潜力</div>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 text-center">
              <Clock className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-lg font-bold text-purple-600">{selectedPath.duration}</div>
              <div className="text-sm text-gray-600">发展周期</div>
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
              <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
              入职要求
            </h5>
            <ul className="space-y-2">
              {selectedPath.requirements.map((requirement, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{requirement}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
              <Lightbulb className="h-5 w-5 mr-2 text-yellow-600" />
              核心技能
            </h5>
            <div className="flex flex-wrap gap-2">
              {selectedPath.skills.map((skill, index) => (
                <span key={index} className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Rocket className="h-5 w-5 mr-2 text-orange-600" />
              发展路径
            </h5>
            <div className="space-y-4">
              {selectedPath.steps.map((step, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1 bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h6 className="font-semibold text-gray-900">{step.title}</h6>
                      <span className="text-sm text-gray-600 bg-white px-2 py-1 rounded">
                        {step.duration}
                      </span>
                    </div>
                    <p className="text-gray-700 text-sm mb-3">{step.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {step.skills.map((skill, skillIndex) => (
                        <span key={skillIndex} className="px-2 py-1 bg-white text-indigo-700 rounded text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Award className="h-5 w-5 mr-2 text-purple-600" />
              成功案例
            </h5>
            <div className="space-y-3">
              {selectedPath.successStories.map((story, index) => (
                <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h6 className="font-semibold text-gray-900">{story.name}</h6>
                      <p className="text-sm text-gray-600">{story.role} • {story.company}</p>
                    </div>
                    <span className="text-xs text-purple-600 bg-white px-2 py-1 rounded">
                      {story.timeframe}
                    </span>
                  </div>
                  <p className="text-purple-800 text-sm">{story.achievement}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <button 
              onClick={() => {
                setShowPlanningModal(true);
                setPlanningData({
                  currentRole: '',
                  experience: '',
                  skills: '',
                  goals: '',
                  timeline: ''
                });
              }}
              className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <PlayCircle className="h-5 w-5" />
              <span>开始职业规划</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderPlanningModal = () => {
    if (!showPlanningModal || !selectedPath) return null;

    const handleStartPlanning = () => {
      if (!planningData.currentRole.trim() || !planningData.experience.trim() || 
          !planningData.skills.trim() || !planningData.goals.trim() || !planningData.timeline.trim()) {
        alert("请填写所有必填项");
        return;
      }

      // 模拟保存职业规划
      console.log("职业规划数据:", {
        path: selectedPath.title,
        ...planningData
      });
      
      // 关闭模态框
      setShowPlanningModal(false);
      
      // 显示成功提示
      alert(`职业规划已保存！您选择的路径是：${selectedPath.title}`);
    };

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h3 className="text-lg font-bold text-gray-900">开始职业规划</h3>
              <p className="text-sm text-gray-600">为 {selectedPath.title} 制定个人发展计划</p>
            </div>
            <button
              onClick={() => setShowPlanningModal(false)}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* 路径概览 */}
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                {getCategoryIcon(selectedPath.category)}
                <div>
                  <h4 className="font-semibold text-indigo-900">{selectedPath.title}</h4>
                  <p className="text-sm text-indigo-700">{selectedPath.duration} • {selectedPath.salaryRange}</p>
                </div>
              </div>
              <p className="text-sm text-indigo-800">{selectedPath.description}</p>
            </div>

            {/* 个人信息表单 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <User className="h-4 w-4 inline mr-1" />
                  当前职位 *
                </label>
                <input
                  type="text"
                  value={planningData.currentRole}
                  onChange={(e) => setPlanningData({...planningData, currentRole: e.target.value})}
                  placeholder="请输入您当前的职位"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Clock className="h-4 w-4 inline mr-1" />
                  工作经验 *
                </label>
                <input
                  type="text"
                  value={planningData.experience}
                  onChange={(e) => setPlanningData({...planningData, experience: e.target.value})}
                  placeholder="如：3年产品管理经验"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Lightbulb className="h-4 w-4 inline mr-1" />
                现有技能 *
              </label>
              <textarea
                value={planningData.skills}
                onChange={(e) => setPlanningData({...planningData, skills: e.target.value})}
                placeholder="请列出您目前掌握的技能，用逗号分隔"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Target className="h-4 w-4 inline mr-1" />
                职业目标 *
              </label>
              <textarea
                value={planningData.goals}
                onChange={(e) => setPlanningData({...planningData, goals: e.target.value})}
                placeholder="请描述您的短期和长期职业目标"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-1" />
                时间规划 *
              </label>
              <select
                value={planningData.timeline}
                onChange={(e) => setPlanningData({...planningData, timeline: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">请选择时间规划</option>
                <option value="6个月">6个月内</option>
                <option value="1年">1年内</option>
                <option value="2年">2年内</option>
                <option value="3年">3年内</option>
                <option value="5年">5年内</option>
                <option value="长期">长期规划</option>
              </select>
            </div>

            {/* 技能匹配分析 */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h5 className="font-medium text-gray-900 mb-3">技能匹配分析</h5>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">路径要求技能数量：</span>
                  <span className="font-medium">{selectedPath.skills.length} 项</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">当前已填写技能：</span>
                  <span className="font-medium">
                    {planningData.skills ? planningData.skills.split(',').filter(s => s.trim()).length : 0} 项
                  </span>
                </div>
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                onClick={() => setShowPlanningModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleStartPlanning}
                className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <PlayCircle className="h-4 w-4" />
                <span>开始规划</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {!selectedPath ? (
        <>
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-900">创业和职业发展指南</h3>
            <Briefcase className="h-5 w-5 text-indigo-500" />
          </div>

          {/* 筛选选项 */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex space-x-2 overflow-x-auto">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                    selectedCategory === category.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.icon}
                  <span className="text-sm font-medium">{category.name}</span>
                </button>
              ))}
            </div>

            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {levels.map((level) => (
                <option key={level.id} value={level.id}>
                  {level.name}
                </option>
              ))}
            </select>
          </div>

          {/* 路径列表 */}
          <div className="grid gap-6">
            {filteredPaths.map(renderPathCard)}
          </div>

          {filteredPaths.length === 0 && (
            <div className="text-center py-12">
              <Briefcase className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">没有找到匹配的职业路径</p>
              <p className="text-sm text-gray-400 mt-1">尝试调整筛选条件</p>
            </div>
          )}
        </>
      ) : (
        renderPathDetail()
      )}
      
      {/* 职业规划模态框 */}
      {renderPlanningModal()}
    </div>
  );
};

export default CareerGuide;