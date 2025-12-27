'use client';

import { useParams } from 'next/navigation';
import AIEvaluationCenterSimple from '@/components/AIEvaluationCenterSimple';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const skillsData = {
  'bian-cheng-kai-fa': {
    name: '编程开发',
    icon: '💻',
    category: '编程开发',
    totalUsers: 15420,
    description: '从前端到后端，全栈开发技能',
    color: 'from-blue-500 to-blue-600'
  },
  'yi-zhu-she-ji': {
    name: '艺术设计',
    icon: '🎨',
    category: '艺术设计',
    totalUsers: 8930,
    description: '传统绘画到数字艺术设计',
    color: 'from-purple-500 to-purple-600'
  },
  'yin-yue-le-qi': {
    name: '音乐乐器',
    icon: '🎵',
    category: '音乐乐器',
    totalUsers: 6780,
    description: '古典到现代音乐技能',
    color: 'from-green-500 to-green-600'
  },
  'xie-zuo-chuang-zao': {
    name: '写作创作',
    icon: '✍️',
    category: '写作创作',
    totalUsers: 4560,
    description: '文学创作到商业文案',
    color: 'from-orange-500 to-orange-600'
  },
  'yun-dong-jian-shen': {
    name: '运动健身',
    icon: '🏃',
    category: '运动健身',
    totalUsers: 7230,
    description: '体能训练到专业运动',
    color: 'from-red-500 to-red-600'
  },
  'yu-yan-xue-xi': {
    name: '语言学习',
    icon: '🗣️',
    category: '语言学习',
    totalUsers: 9870,
    description: '外语学习到口译翻译',
    color: 'from-indigo-500 to-indigo-600'
  },
  'shang-ye-ji-neng': {
    name: '商业技能',
    icon: '💼',
    category: '商业技能',
    totalUsers: 11230,
    description: '职场技能到商业管理',
    color: 'from-yellow-500 to-yellow-600'
  },
  'sheng-huo-ji-neng': {
    name: '生活技能',
    icon: '🏠',
    category: '生活技能',
    totalUsers: 5670,
    description: '日常生活到兴趣爱好',
    color: 'from-pink-500 to-pink-600'
  }
};

export default function SkillPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const skill = skillsData[slug as keyof typeof skillsData];

  if (!skill) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <Navigation />
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">技能页面未找到</h1>
            <p className="text-gray-600">请检查URL是否正确</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navigation />
      
      {/* Hero Section */}
      <div className={`bg-gradient-to-br ${skill.color} text-white py-16 md:py-24`}>
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="text-6xl md:text-8xl mb-6">{skill.icon}</div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{skill.name}</h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">{skill.description}</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="bg-white/20 backdrop-blur rounded-full px-4 py-2">
                <span className="font-semibold">{skill.totalUsers.toLocaleString()}</span> 人正在学习
              </div>
              <div className="bg-white/20 backdrop-blur rounded-full px-4 py-2">
                <span className="font-semibold">AI驱动</span> 个性化学习
              </div>
              <div className="bg-white/20 backdrop-blur rounded-full px-4 py-2">
                <span className="font-semibold">社区支持</span> 互助成长
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Evaluation Center */}
      <div className="container mx-auto px-4 py-12">
        <AIEvaluationCenterSimple
          skillType={skill.name}
          skillCategory={skill.category}
          skillIcon={skill.icon}
          totalUsers={skill.totalUsers}
          description={skill.description}
        />
      </div>

      <Footer />
    </div>
  );
}