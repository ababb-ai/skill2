"use client";

import { useState } from "react";
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart, 
  Download,
  Calendar,
  Eye,
  Share2,
  Filter,
  Search,
  Globe,
  Zap,
  Rocket,
  Shield
} from "lucide-react";

interface TrendReport {
  id: string;
  title: string;
  industry: string;
  category: 'technology' | 'market' | 'regulation' | 'consumer';
  publishDate: string;
  author: string;
  readTime: string;
  summary: string;
  keyFindings: string[];
  dataPoints: {
    label: string;
    value: string;
    trend: 'up' | 'down' | 'stable';
    percentage: string;
  }[];
  tags: string[];
  featured: boolean;
}

const IndustryTrends = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReport, setSelectedReport] = useState<TrendReport | null>(null);
  const [sortBy, setSortBy] = useState<'date' | 'popularity'>('date');

  const trendReports: TrendReport[] = [
    {
      id: '1',
      title: '2024年人工智能产业发展报告',
      industry: '人工智能',
      category: 'technology',
      publishDate: '2024-11-15',
      author: '张明博士',
      readTime: '15分钟',
      summary: '深度分析2024年AI产业的技术突破、市场应用、投资趋势和未来发展机会，涵盖大模型、AGI、AI芯片等关键领域。',
      keyFindings: [
        '大模型训练成本下降60%，推动AI应用普及',
        'AGI研究获得重大突破，预计5年内实现初级形态',
        'AI芯片市场规模增长120%，国产化进程加速',
        '企业AI采用率从35%提升至78%'
      ],
      dataPoints: [
        { label: '市场规模', value: '8500亿', trend: 'up', percentage: '+45%' },
        { label: '投资金额', value: '2300亿', trend: 'up', percentage: '+67%' },
        { label: '企业数量', value: '12万', trend: 'up', percentage: '+89%' }
      ],
      tags: ['人工智能', '大模型', 'AGI', '芯片'],
      featured: true
    },
    {
      id: '2',
      title: '新能源汽车行业趋势与竞争格局',
      industry: '新能源汽车',
      category: 'market',
      publishDate: '2024-11-12',
      author: '李华分析师',
      readTime: '12分钟',
      summary: '全面分析新能源汽车市场现状、技术发展、政策影响和未来趋势，重点关注电池技术、智能驾驶和充电基础设施。',
      keyFindings: [
        '全球新能源汽车销量突破1400万辆，同比增长35%',
        '固态电池技术取得突破，能量密度提升40%',
        '智能驾驶L4级别商业化加速，2025年将大规模落地',
        '充电桩数量增长120%，但仍存在区域性短缺'
      ],
      dataPoints: [
        { label: '销量增长', value: '35%', trend: 'up', percentage: '+35%' },
        { label: '市场份额', value: '18%', trend: 'up', percentage: '+5%' },
        { label: '充电桩', value: '800万', trend: 'up', percentage: '+120%' }
      ],
      tags: ['新能源汽车', '电池技术', '智能驾驶', '充电'],
      featured: true
    },
    {
      id: '3',
      title: '数字经济监管政策解读与影响分析',
      industry: '数字经济',
      category: 'regulation',
      publishDate: '2024-11-08',
      author: '王芳律师',
      readTime: '10分钟',
      summary: '解读最新的数字经济监管政策，分析对企业经营的影响，提供合规建议和风险防控策略。',
      keyFindings: [
        '数据安全法规日趋严格，合规成本增加30%',
        '平台经济反垄断常态化，巨头面临分拆风险',
        '数字税在全球范围内推广，跨国企业税负增加',
        '隐私保护要求提升，用户体验与合规平衡成挑战'
      ],
      dataPoints: [
        { label: '合规成本', value: '30%', trend: 'up', percentage: '+30%' },
        { label: '处罚金额', value: '156亿', trend: 'up', percentage: '+200%' },
        { label: '企业投诉', value: '25%', trend: 'down', percentage: '-15%' }
      ],
      tags: ['监管', '合规', '数据安全', '反垄断'],
      featured: false
    },
    {
      id: '4',
      title: 'Z世代消费行为深度研究报告',
      industry: '消费品',
      category: 'consumer',
      publishDate: '2024-11-05',
      author: '赵敏研究员',
      readTime: '18分钟',
      summary: '深入分析Z世代消费者的价值观、购买行为、品牌偏好，为企业的产品设计和营销策略提供指导。',
      keyFindings: [
        'Z世代更注重品牌的社会责任和环保理念',
        '社交媒体购买决策占比达65%，传统广告影响力下降',
        '个性化定制需求强烈，愿意为个性化服务溢价30%',
        '忠诚度降低，52%的用户会尝试新品牌'
      ],
      dataPoints: [
        { label: '购买力', value: '4.5万亿', trend: 'up', percentage: '+28%' },
        { label: '品牌忠诚度', value: '48%', trend: 'down', percentage: '-8%' },
        { label: '社媒影响', value: '65%', trend: 'up', percentage: '+15%' }
      ],
      tags: ['Z世代', '消费行为', '社交媒体', '品牌'],
      featured: false
    },
    {
      id: '5',
      title: '元宇宙产业发展现状与未来展望',
      industry: '元宇宙',
      category: 'technology',
      publishDate: '2024-11-02',
      author: '刘强技术专家',
      readTime: '20分钟',
      summary: '全面梳理元宇宙技术发展、产业应用、投资状况，展望未来3-5年的发展路径和商业机会。',
      keyFindings: [
        'VR/AR设备出货量增长150%，用户体验显著改善',
        '数字资产市场规模突破3000亿美元',
        '企业元宇宙应用案例增长300%，培训、营销领域领先',
        '技术标准逐渐统一，跨平台互操作性提升'
      ],
      dataPoints: [
        { label: '设备出货', value: '150%', trend: 'up', percentage: '+150%' },
        { label: '市场规模', value: '3000亿', trend: 'up', percentage: '+200%' },
        { label: '企业应用', value: '300%', trend: 'up', percentage: '+300%' }
      ],
      tags: ['元宇宙', 'VR/AR', '数字资产', '虚拟现实'],
      featured: true
    }
  ];

  const categories = [
    { id: 'all', name: '全部', icon: <BarChart3 className="h-4 w-4" /> },
    { id: 'technology', name: '技术趋势', icon: <Zap className="h-4 w-4" /> },
    { id: 'market', name: '市场分析', icon: <TrendingUp className="h-4 w-4" /> },
    { id: 'regulation', name: '政策监管', icon: <Shield className="h-4 w-4" /> },
    { id: 'consumer', name: '消费者洞察', icon: <Globe className="h-4 w-4" /> }
  ];

  const filteredReports = trendReports.filter(report => {
    const matchesCategory = selectedCategory === 'all' || report.category === selectedCategory;
    const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
    } else {
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    }
  });

  const renderTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      default:
        return <BarChart3 className="h-4 w-4 text-gray-600" />;
    }
  };

  const renderReportCard = (report: TrendReport) => (
    <div
      key={report.id}
      onClick={() => setSelectedReport(report)}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 cursor-pointer hover:shadow-xl transition-all duration-200 card-hover"
    >
      {report.featured && (
        <div className="inline-flex items-center space-x-1 bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium mb-3">
          <Rocket className="h-3 w-3" />
          <span>精选报告</span>
        </div>
      )}

      <h4 className="text-lg font-bold text-gray-900 mb-2">{report.title}</h4>
      
      <div className="flex items-center text-sm text-gray-600 mb-3">
        <span className="font-medium">{report.industry}</span>
        <span className="mx-2">•</span>
        <span>{report.publishDate}</span>
        <span className="mx-2">•</span>
        <span>{report.readTime}</span>
      </div>

      <p className="text-gray-700 text-sm mb-4 leading-relaxed line-clamp-3">
        {report.summary}
      </p>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {report.dataPoints.slice(0, 3).map((point, index) => (
          <div key={index} className="text-center">
            <div className="flex items-center justify-center mb-1">
              {renderTrendIcon(point.trend)}
            </div>
            <div className="text-lg font-bold text-gray-900">{point.value}</div>
            <div className="text-xs text-gray-600">{point.label}</div>
            <div className={`text-xs font-medium ${
              point.trend === 'up' ? 'text-green-600' : 
              point.trend === 'down' ? 'text-red-600' : 'text-gray-600'
            }`}>
              {point.percentage}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1 mb-4">
        {report.tags.slice(0, 3).map((tag, index) => (
          <span key={index} className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded text-xs">
            {tag}
          </span>
        ))}
        {report.tags.length > 3 && (
          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
            +{report.tags.length - 3}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center text-indigo-600 text-sm">
          <Eye className="h-4 w-4 mr-1" />
          阅读报告
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-1 hover:bg-gray-100 rounded transition-colors">
            <Share2 className="h-4 w-4 text-gray-500" />
          </button>
          <button className="p-1 hover:bg-gray-100 rounded transition-colors">
            <Download className="h-4 w-4 text-gray-500" />
          </button>
        </div>
      </div>
    </div>
  );

  const renderReportDetail = () => {
    if (!selectedReport) return null;

    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedReport.title}</h3>
            <div className="flex items-center text-sm text-gray-600 space-x-4">
              <span>{selectedReport.industry}</span>
              <span>{selectedReport.publishDate}</span>
              <span>{selectedReport.author}</span>
              <span>{selectedReport.readTime}</span>
            </div>
          </div>
          <button
            onClick={() => setSelectedReport(null)}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            返回列表
          </button>
        </div>

        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed mb-6">
            {selectedReport.summary}
          </p>

          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-6 mb-6">
            <h5 className="font-bold text-gray-900 mb-4">关键数据洞察</h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {selectedReport.dataPoints.map((point, index) => (
                <div key={index} className="text-center bg-white rounded-lg p-4">
                  <div className="flex items-center justify-center mb-2">
                    {renderTrendIcon(point.trend)}
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{point.value}</div>
                  <div className="text-sm text-gray-600 mb-2">{point.label}</div>
                  <div className={`text-lg font-semibold ${
                    point.trend === 'up' ? 'text-green-600' : 
                    point.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {point.percentage}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h5 className="font-bold text-gray-900 mb-4">核心发现</h5>
            <ul className="space-y-3">
              {selectedReport.keyFindings.map((finding, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">{finding}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h5 className="font-bold text-gray-900 mb-4">相关标签</h5>
            <div className="flex flex-wrap gap-2">
              {selectedReport.tags.map((tag, index) => (
                <span key={index} className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex space-x-4 pt-6 border-t border-gray-200">
            <button className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors">
              <Download className="h-5 w-5" />
              <span>下载完整报告</span>
            </button>
            <button className="flex items-center justify-center px-6 py-3 border-2 border-indigo-600 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors">
              <Share2 className="h-5 w-5 mr-2" />
              <span>分享报告</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {!selectedReport ? (
        <>
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-900">行业趋势报告</h3>
            <TrendingUp className="h-5 w-5 text-indigo-500" />
          </div>

          {/* 筛选和搜索 */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="搜索报告标题、行业或关键词..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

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
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'date' | 'popularity')}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="date">按日期排序</option>
                <option value="popularity">按推荐排序</option>
              </select>
            </div>
          </div>

          {/* 报告列表 */}
          <div className="grid gap-6">
            {filteredReports.map(renderReportCard)}
          </div>

          {filteredReports.length === 0 && (
            <div className="text-center py-12">
              <BarChart3 className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">没有找到相关报告</p>
              <p className="text-sm text-gray-400 mt-1">尝试调整筛选条件或搜索关键词</p>
            </div>
          )}
        </>
      ) : (
        renderReportDetail()
      )}
    </div>
  );
};

export default IndustryTrends;