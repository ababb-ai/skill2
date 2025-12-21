"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Dumbbell, 
  Activity, 
  Heart,
  Target,
  Search,
  TrendingUp,
  Users,
  Clock,
  ArrowRight,
  Zap,
  Play,
  AlertCircle,
  CheckCircle,
  Calendar,
  Award,
  BookOpen,
  Utensils,
  Brain,
  Trophy,
  Star,
  ChevronRight,
  Filter,
  User,
  Timer,
  Flame
} from "lucide-react";

export default function FitnessPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('demonstration');

  const fitnessSkills = [
    {
      id: 'yoga',
      name: '瑜伽',
      icon: <Heart className="h-6 w-6" />,
      description: '身心平衡，柔韧性训练，压力缓解',
      difficulty: '初级',
      avgLearningTime: '2-3个月',
      totalUsers: 3456,
      tags: ['柔韧性', '冥想', '身心健康']
    },
    {
      id: 'fitness',
      name: '健身训练',
      icon: <Dumbbell className="h-6 w-6" />,
      description: '力量训练，体能提升，身材塑造',
      difficulty: '初级',
      avgLearningTime: '3-6个月',
      totalUsers: 2890,
      tags: ['力量', '体能', '塑形']
    },
    {
      id: 'running',
      name: '跑步',
      icon: <Activity className="h-6 w-6" />,
      description: '耐力训练，心肺功能提升，马拉松训练',
      difficulty: '初级',
      avgLearningTime: '2-4个月',
      totalUsers: 2234,
      tags: ['耐力', '心肺', '马拉松']
    }
  ];

  // 动作示范和纠正数据
  const exerciseDemonstrations = [
    {
      id: 'squat',
      name: '深蹲',
      category: '力量训练',
      difficulty: '初级',
      duration: '45秒',
      calories: 8,
      equipment: '无器械',
      steps: [
        '双脚与肩同宽站立',
        '背部挺直，核心收紧',
        '慢慢下蹲至大腿与地面平行',
        '保持膝盖与脚尖方向一致',
        '用力站起回到起始位置'
      ],
      commonMistakes: [
        { mistake: '膝盖内扣', correction: '保持膝盖与脚尖方向一致' },
        { mistake: '过度前倾', correction: '保持背部挺直，抬头挺胸' },
        { mistake: '下蹲不够深', correction: '大腿应至少与地面平行' }
      ],
      benefits: ['强化股四头肌', '提升臀大肌力量', '改善核心稳定性']
    },
    {
      id: 'plank',
      name: '平板支撑',
      category: '核心训练',
      difficulty: '初级',
      duration: '60秒',
      calories: 5,
      equipment: '无器械',
      steps: [
        '俯卧，双肘撑地',
        '身体呈一条直线',
        '收紧核心和臀部',
        '保持自然呼吸',
        '坚持指定时间'
      ],
      commonMistakes: [
        { mistake: '臀部过高或过低', correction: '保持身体呈一条直线' },
        { mistake: '憋气', correction: '保持自然均匀的呼吸' },
        { mistake: '肩膀下沉', correction: '保持肩膀与肘部垂直' }
      ],
      benefits: ['强化核心肌群', '改善姿势', '降低背部疼痛风险']
    },
    {
      id: 'pushup',
      name: '俯卧撑',
      category: '力量训练',
      difficulty: '中级',
      duration: '30秒',
      calories: 7,
      equipment: '无器械',
      steps: [
        '双手撑地，与肩同宽',
        '身体呈一条直线',
        '弯曲手肘下降身体',
        '胸部接近地面',
        '用力推起回到起始位置'
      ],
      commonMistakes: [
        { mistake: '臀部塌陷', correction: '保持身体呈一条直线' },
        { mistake: '动作幅度不够', correction: '胸部应接近地面' },
        { mistake: '头部过度抬起或低下', correction: '保持颈部与脊柱自然对齐' }
      ],
      benefits: ['增强胸肌', '锻炼三头肌', '提升核心力量']
    }
  ];

  // 训练计划生成器数据
  const trainingPlans = [
    {
      id: 'beginner',
      name: '新手入门计划',
      duration: '4周',
      level: '初级',
      sessions: 3,
      timePerSession: '30分钟',
      goals: ['基础体能提升', '动作标准掌握', '习惯养成'],
      weeklyPlan: [
        { day: '周一', focus: '全身力量训练', exercises: ['深蹲', '俯卧撑', '平板支撑'] },
        { day: '周二', focus: '休息', exercises: ['轻度拉伸', '散步'] },
        { day: '周三', focus: '心肺训练', exercises: ['慢跑', '跳绳', '高抬腿'] },
        { day: '周四', focus: '休息', exercises: ['瑜伽', '冥想'] },
        { day: '周五', focus: '全身力量训练', exercises: ['深蹲', '俯卧撑', '平板支撑'] },
        { day: '周六', focus: '有氧运动', exercises: ['游泳', '骑行', '快走'] },
        { day: '周日', focus: '完全休息', exercises: [] }
      ]
    },
    {
      id: 'muscle',
      name: '增肌塑形计划',
      duration: '8周',
      level: '中级',
      sessions: 4,
      timePerSession: '45分钟',
      goals: ['肌肉增长', '力量提升', '身材雕塑'],
      weeklyPlan: [
        { day: '周一', focus: '胸部+三头肌', exercises: ['俯卧撑', '钻石俯卧撑', '臂屈伸'] },
        { day: '周二', focus: '背部+二头肌', exercises: ['引体向上', '划船', '弯举'] },
        { day: '周三', focus: '腿部', exercises: ['深蹲', '箭步蹲', '提踵'] },
        { day: '周四', focus: '肩部+核心', exercises: ['推举', '平板支撑', '俄罗斯转体'] },
        { day: '周五', focus: '全身综合', exercises: ['波比跳', '登山者', '深蹲跳'] },
        { day: '周六', focus: '有氧恢复', exercises: ['慢跑', '游泳', '骑行'] },
        { day: '周日', focus: '完全休息', exercises: [] }
      ]
    }
  ];

  // 营养和恢复建议数据
  const nutritionAdvice = [
    {
      category: '训练前营养',
      tips: [
        { food: '香蕉', benefit: '快速补充能量', timing: '训练前30分钟' },
        { food: '燕麦', benefit: '持续释放能量', timing: '训练前1-2小时' },
        { food: '黑咖啡', benefit: '提升运动表现', timing: '训练前30分钟' }
      ]
    },
    {
      category: '训练后营养',
      tips: [
        { food: '蛋白质奶昔', benefit: '肌肉修复', timing: '训练后30分钟内' },
        { food: '鸡胸肉', benefit: '高质量蛋白', timing: '训练后1-2小时' },
        { food: '米饭', benefit: '补充糖原', timing: '训练后1小时内' }
      ]
    },
    {
      category: '日常营养',
      tips: [
        { food: '西兰花', benefit: '维生素和纤维', timing: '日常饮食' },
        { food: '三文鱼', benefit: 'Omega-3脂肪酸', timing: '每周2-3次' },
        { food: '鸡蛋', benefit: '完整氨基酸', timing: '日常饮食' }
      ]
    }
  ];

  const recoveryTips = [
    {
      type: '睡眠恢复',
      icon: <Clock className="h-5 w-5" />,
      tips: ['保证7-9小时睡眠', '保持规律作息', '睡前避免剧烈运动'],
      importance: 95
    },
    {
      type: '拉伸放松',
      icon: <Activity className="h-5 w-5" />,
      tips: ['训练后静态拉伸', '每周2-3次深度拉伸', '使用泡沫轴放松'],
      importance: 85
    },
    {
      type: '水分补充',
      icon: <Dumbbell className="h-5 w-5" />,
      tips: ['每天2-3升水', '训练中及时补水', '运动后补充电解质'],
      importance: 90
    }
  ];

  // 比赛和挑战信息数据
  const competitions = [
    {
      id: 'monthly_challenge',
      name: '月度健身挑战',
      type: '挑战',
      startDate: '2024-01-01',
      endDate: '2024-01-31',
      participants: 1234,
      difficulty: '中级',
      prize: '健身器材套装',
      description: '30天连续训练挑战，培养健身习惯'
    },
    {
      id: 'marathon',
      name: '城市马拉松',
      type: '比赛',
      startDate: '2024-03-15',
      endDate: '2024-03-15',
      participants: 5678,
      difficulty: '高级',
      prize: '奖牌+奖金',
      description: '42公里全程马拉松，挑战极限'
    },
    {
      id: 'strength_competition',
      name: '力量举大赛',
      type: '比赛',
      startDate: '2024-02-10',
      endDate: '2024-02-11',
      participants: 456,
      difficulty: '高级',
      prize: '专业装备',
      description: '深蹲、卧推、硬拉三项力量比拼'
    }
  ];

  const challenges = [
    {
      id: 'plank_challenge',
      name: '平板支撑挑战',
      duration: '7天',
      difficulty: '初级',
      participants: 2345,
      reward: '挑战徽章',
      dailyTargets: ['30秒', '45秒', '60秒', '90秒', '120秒', '150秒', '180秒']
    },
    {
      id: 'running_challenge',
      name: '跑步里程挑战',
      duration: '30天',
      difficulty: '中级',
      participants: 1876,
      reward: '跑步装备',
      dailyTargets: ['2公里', '2.5公里', '3公里', '3.5公里', '4公里', '4.5公里', '5公里']
    }
  ];

  const leaderboard = [
    { rank: 1, name: '张明', points: 2450, avatar: '🏆', trend: 'up' },
    { rank: 2, name: '李华', points: 2380, avatar: '🥈', trend: 'up' },
    { rank: 3, name: '王芳', points: 2290, avatar: '🥉', trend: 'down' },
    { rank: 4, name: '刘强', points: 2180, avatar: '💪', trend: 'up' },
    { rank: 5, name: '陈静', points: 2050, avatar: '🌟', trend: 'stable' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-white to-orange-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-400/10 to-orange-400/10" />
        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-medium">
              <Dumbbell className="h-4 w-4" />
              <span>运动健身技能探索</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                运动健身
                <br />
                <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                  健康社区
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                从基础训练到专业运动，提升身体素质，追求健康生活
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索运动技能或训练方式..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-red-500">7,230</div>
                <div className="text-sm text-gray-600 mt-1">运动爱好者</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-orange-500">1,567</div>
                <div className="text-sm text-gray-600 mt-1">训练计划</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-green-500">18</div>
                <div className="text-sm text-gray-600 mt-1">运动类型</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-md">
                <div className="text-2xl md:text-3xl font-bold text-blue-500">234</div>
                <div className="text-sm text-gray-600 mt-1">专业教练</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 功能标签页 */}
      <section className="py-12 bg-white sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { id: 'demonstration', label: '动作示范纠正', icon: <Play className="h-4 w-4" /> },
              { id: 'training', label: '训练计划', icon: <Calendar className="h-4 w-4" /> },
              { id: 'nutrition', label: '营养恢复', icon: <Utensils className="h-4 w-4" /> },
              { id: 'competition', label: '比赛挑战', icon: <Trophy className="h-4 w-4" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 动作示范和纠正 */}
      {activeTab === 'demonstration' && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                动作示范和纠正
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                标准动作演示，避免运动损伤，提升训练效果
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {exerciseDemonstrations.map((exercise) => (
                <div key={exercise.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className="bg-gradient-to-r from-red-500 to-orange-500 p-4">
                    <div className="flex items-center justify-between text-white">
                      <h3 className="text-xl font-bold">{exercise.name}</h3>
                      <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                        {exercise.difficulty}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 mt-2 text-white/90 text-sm">
                      <span className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {exercise.duration}
                      </span>
                      <span className="flex items-center">
                        <Flame className="h-4 w-4 mr-1" />
                        {exercise.calories}卡
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                        动作要领
                      </h4>
                      <ol className="space-y-2">
                        {exercise.steps.map((step, index) => (
                          <li key={index} className="flex items-start">
                            <span className="flex-shrink-0 w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-sm font-medium mr-2">
                              {index + 1}
                            </span>
                            <span className="text-gray-600 text-sm">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <AlertCircle className="h-5 w-5 text-yellow-500 mr-2" />
                        常见错误纠正
                      </h4>
                      <div className="space-y-3">
                        {exercise.commonMistakes.map((mistake, index) => (
                          <div key={index} className="bg-yellow-50 border-l-4 border-yellow-400 p-3">
                            <p className="text-sm text-yellow-800 font-medium">
                              ❌ {mistake.mistake}
                            </p>
                            <p className="text-sm text-green-700 mt-1">
                              ✅ {mistake.correction}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-3">训练效果</h4>
                      <div className="flex flex-wrap gap-2">
                        {exercise.benefits.map((benefit, index) => (
                          <span key={index} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                            {benefit}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button className="w-full bg-red-500 text-white py-3 rounded-lg font-medium hover:bg-red-600 transition-colors flex items-center justify-center">
                      <Play className="h-4 w-4 mr-2" />
                      观看视频示范
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 训练计划生成器 */}
      {activeTab === 'training' && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                训练计划生成器
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                个性化训练计划，科学健身，高效达成目标
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              {trainingPlans.map((plan) => (
                <div key={plan.id} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div>
                        <p className="text-white/80 text-sm">训练周期</p>
                        <p className="text-lg font-semibold">{plan.duration}</p>
                      </div>
                      <div>
                        <p className="text-white/80 text-sm">每周训练</p>
                        <p className="text-lg font-semibold">{plan.sessions}次</p>
                      </div>
                      <div>
                        <p className="text-white/80 text-sm">每次时长</p>
                        <p className="text-lg font-semibold">{plan.timePerSession}</p>
                      </div>
                      <div>
                        <p className="text-white/80 text-sm">适合水平</p>
                        <p className="text-lg font-semibold">{plan.level}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">训练目标</h4>
                      <div className="flex flex-wrap gap-2">
                        {plan.goals.map((goal, index) => (
                          <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                            {goal}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">每周安排</h4>
                      <div className="space-y-2">
                        {plan.weeklyPlan.map((day, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="font-medium text-gray-900">{day.day}</p>
                              <p className="text-sm text-gray-600">{day.focus}</p>
                            </div>
                            <ChevronRight className="h-4 w-4 text-gray-400" />
                          </div>
                        ))}
                      </div>
                    </div>

                    <button className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors">
                      选择此计划
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* 个性化计划生成器 */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                生成你的专属训练计划
              </h3>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    健身目标
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>减脂塑形</option>
                    <option>增肌增重</option>
                    <option>提升体能</option>
                    <option>健康维持</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    训练水平
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>纯新手</option>
                    <option>初级</option>
                    <option>中级</option>
                    <option>高级</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    每周时间
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>2-3次</option>
                    <option>3-4次</option>
                    <option>4-5次</option>
                    <option>5-6次</option>
                  </select>
                </div>
              </div>

              <div className="text-center mt-6">
                <button className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-200">
                  生成训练计划
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 营养和恢复建议 */}
      {activeTab === 'nutrition' && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                营养和恢复建议
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                科学饮食搭配，合理恢复策略，加速运动效果
              </p>
            </div>

            {/* 营养建议 */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                <Utensils className="inline-block h-8 w-8 mr-2 text-green-500" />
                营养指南
              </h3>
              
              <div className="grid md:grid-cols-3 gap-8">
                {nutritionAdvice.map((category) => (
                  <div key={category.category} className="bg-white rounded-xl shadow-lg p-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-4">
                      {category.category}
                    </h4>
                    <div className="space-y-4">
                      {category.tips.map((tip, index) => (
                        <div key={index} className="border-l-4 border-green-500 pl-4">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-gray-900">{tip.food}</span>
                            <span className="text-xs text-gray-500">{tip.timing}</span>
                          </div>
                          <p className="text-sm text-gray-600">{tip.benefit}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 恢复建议 */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                <Brain className="inline-block h-8 w-8 mr-2 text-blue-500" />
                恢复策略
              </h3>
              
              <div className="grid md:grid-cols-3 gap-8">
                {recoveryTips.map((recovery) => (
                  <div key={recovery.type} className="bg-white rounded-xl shadow-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="p-3 bg-blue-100 rounded-lg mr-4">
                        {recovery.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900">{recovery.type}</h4>
                        <div className="flex items-center mt-1">
                          <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full" 
                              style={{ width: `${recovery.importance}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-600">{recovery.importance}%</span>
                        </div>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {recovery.tips.map((tip, index) => (
                        <li key={index} className="flex items-start text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 每日营养计算器 */}
            <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                每日营养需求计算器
              </h3>
              
              <div className="grid md:grid-cols-4 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    性别
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                    <option>男</option>
                    <option>女</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    年龄
                  </label>
                  <input type="number" placeholder="25" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    体重 (kg)
                  </label>
                  <input type="number" placeholder="70" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    身高 (cm)
                  </label>
                  <input type="number" placeholder="175" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                </div>
              </div>

              <div className="text-center mt-6">
                <button className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-200">
                  计算营养需求
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 比赛和挑战信息 */}
      {activeTab === 'competition' && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                比赛和挑战信息
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                参与竞赛挑战，突破自我极限，赢取丰厚奖励
              </p>
            </div>

            {/* 即将开始的比赛 */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                <Trophy className="inline-block h-8 w-8 mr-2 text-yellow-500" />
                即将开始的比赛
              </h3>
              
              <div className="grid lg:grid-cols-3 gap-8">
                {competitions.map((competition) => (
                  <div key={competition.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-4">
                      <div className="flex items-center justify-between text-white">
                        <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                          {competition.type}
                        </span>
                        <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                          {competition.difficulty}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mt-2">{competition.name}</h3>
                    </div>
                    
                    <div className="p-6">
                      <p className="text-gray-600 mb-4">{competition.description}</p>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="h-4 w-4 mr-2" />
                          {competition.startDate} 至 {competition.endDate}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Users className="h-4 w-4 mr-2" />
                          {competition.participants.toLocaleString()} 人参与
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Award className="h-4 w-4 mr-2" />
                          奖品：{competition.prize}
                        </div>
                      </div>

                      <div className="flex space-x-3">
                        <button className="flex-1 bg-yellow-500 text-white py-2 rounded-lg font-medium hover:bg-yellow-600 transition-colors">
                          立即报名
                        </button>
                        <button className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                          查看详情
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 活跃挑战 */}
            <div className="grid lg:grid-cols-2 gap-8 mb-16">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  <Target className="inline-block h-8 w-8 mr-2 text-green-500" />
                  活跃挑战
                </h3>
                
                <div className="space-y-4">
                  {challenges.map((challenge) => (
                    <div key={challenge.id} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-bold text-gray-900">{challenge.name}</h4>
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                          {challenge.duration}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-6 mb-4 text-sm text-gray-600">
                        <span className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          {challenge.participants}人参与
                        </span>
                        <span className="flex items-center">
                          <Award className="h-4 w-4 mr-1" />
                          {challenge.reward}
                        </span>
                      </div>

                      <div className="mb-4">
                        <p className="text-sm font-medium text-gray-700 mb-2">每日目标递增：</p>
                        <div className="flex flex-wrap gap-2">
                          {challenge.dailyTargets.slice(0, 5).map((target, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                              第{index + 1}天: {target}
                            </span>
                          ))}
                          {challenge.dailyTargets.length > 5 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded text-xs">
                              ...
                            </span>
                          )}
                        </div>
                      </div>

                      <button className="w-full bg-green-500 text-white py-2 rounded-lg font-medium hover:bg-green-600 transition-colors">
                        接受挑战
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* 排行榜 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  <Star className="inline-block h-8 w-8 mr-2 text-blue-500" />
                  实时排行榜
                </h3>
                
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="space-y-4">
                    {leaderboard.map((user) => (
                      <div key={user.rank} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="text-2xl font-bold text-gray-500 w-8">
                            {user.rank <= 3 ? user.avatar : user.rank}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{user.name}</p>
                            <p className="text-sm text-gray-600">{user.points} 积分</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          {user.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-500" />}
                          {user.trend === 'down' && <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />}
                          {user.trend === 'stable' && <div className="h-4 w-4 bg-gray-400 rounded-full" />}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button className="w-full mt-6 border border-gray-300 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                    查看完整排行榜
                  </button>
                </div>
              </div>
            </div>

            {/* 创建挑战 */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                发起你的挑战
              </h3>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    挑战名称
                  </label>
                  <input type="text" placeholder="30天俯卧撑挑战" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    挑战时长
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                    <option>7天</option>
                    <option>30天</option>
                    <option>60天</option>
                    <option>90天</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    参与人数限制
                  </label>
                  <input type="number" placeholder="100" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                </div>
              </div>

              <div className="text-center mt-6">
                <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-200">
                  创建挑战
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Skills Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              热门运动技能
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              选择适合你的运动方式，开始健康之旅
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {fitnessSkills.map((skill) => (
              <div key={skill.id} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="text-red-500 mb-4">{skill.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{skill.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{skill.description}</p>
                <div className="flex items-center justify-between text-sm mb-4">
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                    {skill.difficulty}
                  </span>
                  <span className="text-gray-500">{skill.avgLearningTime}</span>
                </div>
                <div className="flex items-center text-red-500 text-sm">
                  <Users className="h-4 w-4 mr-1" />
                  {skill.totalUsers.toLocaleString()} 人学习
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-red-500 to-orange-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              准备好挑战自己了吗？
            </h2>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center px-8 py-4 bg-white text-red-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg">
                <Dumbbell className="mr-2 h-5 w-5" />
                开始训练
              </button>
              <Link 
                href="/community"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-200"
              >
                <Users className="mr-2 h-5 w-5" />
                探索社区
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}